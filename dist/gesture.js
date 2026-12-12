// Webcam hand gesture recognition (MediaPipe HandLandmarker with local motion fallback).

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const POSE_LABELS = {
  fist: '✊ 握拳',
  victory: '✌️ 比耶',
  palm: '🖐️ 张开五指',
};

function dist2D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Classify 21-point MediaPipe hand landmarks into raw hand poses and normalized palm coordinates.
 * Pure function so it can be unit tested directly in Node.
 */
export function classifyHandLandmarks(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) {
    return { pose: null, x: 0, y: 0 };
  }

  const wrist = landmarks[0];
  const palmPoints = [landmarks[0], landmarks[5], landmarks[9], landmarks[13], landmarks[17]];
  const palmX = palmPoints.reduce((s, p) => s + p.x, 0) / palmPoints.length;
  const palmY = palmPoints.reduce((s, p) => s + p.y, 0) / palmPoints.length;
  const palmSize = Math.max(0.001, dist2D(landmarks[9], wrist));

  const indexExt = dist2D(landmarks[8], wrist) > dist2D(landmarks[6], wrist) * 1.12;
  const middleExt = dist2D(landmarks[12], wrist) > dist2D(landmarks[10], wrist) * 1.12;
  const ringExt = dist2D(landmarks[16], wrist) > dist2D(landmarks[14], wrist) * 1.12;
  const pinkyExt = dist2D(landmarks[20], wrist) > dist2D(landmarks[18], wrist) * 1.12;
  const thumbExt =
    dist2D(landmarks[4], landmarks[17]) > dist2D(landmarks[3], landmarks[17]) * 1.06 &&
    dist2D(landmarks[4], landmarks[5]) > palmSize * 0.45;

  const extendedCount = [thumbExt, indexExt, middleExt, ringExt, pinkyExt].filter(Boolean).length;

  let pose = null;
  if (indexExt && middleExt && ringExt && pinkyExt) {
    pose = 'palm';
  } else if (extendedCount <= 1 && !indexExt && !middleExt) {
    pose = 'fist';
  } else if (indexExt && middleExt && !ringExt && !pinkyExt) {
    pose = 'victory';
  }

  const x = Math.max(-1, Math.min(1, (1 - palmX) * 2 - 1));
  const y = Math.max(-1, Math.min(1, palmY * 2 - 1));
  return { pose, x, y };
}

function withTimeout(promise, ms = 5500) {
  let timer = 0;
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('timeout')), ms);
    }),
  ]);
}

async function loadMediaPipeLandmarker() {
  const sources = [
    {
      module: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs',
      wasm: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm',
    },
    {
      module: 'https://unpkg.com/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs',
      wasm: 'https://unpkg.com/@mediapipe/tasks-vision@0.10.18/wasm',
    },
  ];
  const modelUrl =
    'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

  let lastErr;
  for (const src of sources) {
    try {
      return await withTimeout((async () => {
        const vision = await import(src.module);
        const { FilesetResolver, HandLandmarker } = vision;
        const fileset = await FilesetResolver.forVisionTasks(src.wasm);
        try {
          return await HandLandmarker.createFromOptions(fileset, {
            baseOptions: { modelAssetPath: modelUrl, delegate: 'GPU' },
            runningMode: 'VIDEO',
            numHands: 1,
          });
        } catch {
          return await HandLandmarker.createFromOptions(fileset, {
            baseOptions: { modelAssetPath: modelUrl, delegate: 'CPU' },
            runningMode: 'VIDEO',
            numHands: 1,
          });
        }
      })(), 5500);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('MediaPipe unavailable');
}

export function createGestureController({ hud, video, overlay, labelEl, onPose, onHandMove, onStatus }) {
  const ctx = overlay?.getContext('2d');
  let stream = null;
  let landmarker = null;
  let rafId = 0;
  let activeMode = false;
  let fallbackMode = false;
  let lastVideoTime = -1;

  // Stability debouncing & EMA smoothing
  let candidatePose = null;
  let candidateFrames = 0;
  let emittedPose = null;
  let missingFrames = 0;
  let smoothX = 0;
  let smoothY = 0;
  let hasSmooth = false;

  // Local motion/skin fallback analyzer
  const sampleW = 96;
  const sampleH = 72;
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = sampleW;
  sampleCanvas.height = sampleH;
  const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  let prevLuma = null;
  let prevCx = 0;
  let swipeCooldown = 0;

  function resetPose() {
    candidatePose = null;
    candidateFrames = 0;
    emittedPose = null;
  }

  function emitSmoothMove(nx, ny) {
    if (!hasSmooth) {
      smoothX = nx;
      smoothY = ny;
      hasSmooth = true;
    } else {
      const alpha = 0.35;
      smoothX += (nx - smoothX) * alpha;
      smoothY += (ny - smoothY) * alpha;
    }
    onHandMove?.(smoothX, smoothY);
  }

  function drawSkeleton(landmarks) {
    if (!ctx || !overlay) return;
    const w = overlay.width;
    const h = overlay.height;
    ctx.clearRect(0, 0, w, h);
    if (!landmarks) return;

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = 'rgba(155, 224, 255, 0.9)';
    ctx.beginPath();
    for (const [a, b] of HAND_CONNECTIONS) {
      const pa = landmarks[a];
      const pb = landmarks[b];
      ctx.moveTo(pa.x * w, pa.y * h);
      ctx.lineTo(pb.x * w, pb.y * h);
    }
    ctx.stroke();

    for (let i = 0; i < landmarks.length; i++) {
      const p = landmarks[i];
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, i % 4 === 0 ? 4.2 : 2.8, 0, Math.PI * 2);
      ctx.fillStyle = i % 4 === 0 ? '#ffe0a3' : '#ffffff';
      ctx.fill();
    }
  }

  function pushPoseSample(pose) {
    if (!pose) {
      candidatePose = null;
      candidateFrames = 0;
      return;
    }
    if (pose === candidatePose) {
      candidateFrames++;
    } else {
      candidatePose = pose;
      candidateFrames = 1;
    }
    if (candidateFrames >= 5 && pose !== emittedPose) {
      emittedPose = pose;
      if (labelEl) labelEl.textContent = POSE_LABELS[pose] || '';
      onPose?.(pose);
    }
  }

  function runFallbackFrame(now) {
    if (!sampleCtx || !ctx || !overlay) return;
    sampleCtx.drawImage(video, 0, 0, sampleW, sampleH);
    const frame = sampleCtx.getImageData(0, 0, sampleW, sampleH).data;
    const currLuma = new Uint8Array(sampleW * sampleH);

    let sumX = 0;
    let sumY = 0;
    let sumX2 = 0;
    let sumY2 = 0;
    let count = 0;

    for (let y = 0; y < sampleH; y++) {
      for (let x = 0; x < sampleW; x++) {
        const idx = (y * sampleW + x) * 4;
        const r = frame[idx];
        const g = frame[idx + 1];
        const b = frame[idx + 2];
        const luma = (r * 77 + g * 150 + b * 29) >> 8;
        const pIdx = y * sampleW + x;
        currLuma[pIdx] = luma;

        const diff = prevLuma ? Math.abs(luma - prevLuma[pIdx]) : 0;
        const skinLike = r > 85 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 12;
        if (diff > 22 || (skinLike && diff > 8)) {
          sumX += x;
          sumY += y;
          sumX2 += x * x;
          sumY2 += y * y;
          count++;
        }
      }
    }
    prevLuma = currLuma;

    ctx.clearRect(0, 0, overlay.width, overlay.height);
    if (count > 35) {
      missingFrames = 0;
      const cx = sumX / count;
      const cy = sumY / count;
      const spreadX = Math.sqrt(Math.max(0, sumX2 / count - cx * cx));
      const spreadY = Math.sqrt(Math.max(0, sumY2 / count - cy * cy));
      const radius = Math.hypot(spreadX, spreadY);

      const nx = Math.max(-1, Math.min(1, (1 - cx / sampleW) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, (cy / sampleH) * 2 - 1));
      emitSmoothMove(nx, ny);

      ctx.beginPath();
      ctx.arc((cx / sampleW) * overlay.width, (cy / sampleH) * overlay.height, Math.max(14, radius * 2.6), 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 224, 163, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      const vx = Math.abs(cx - prevCx);
      prevCx = cx;

      if (vx > 9 && now > swipeCooldown) {
        swipeCooldown = now + 1800;
        emittedPose = 'victory';
        if (labelEl) labelEl.textContent = '👋 挥手召唤雪橇';
        onPose?.('victory');
      } else if (now > swipeCooldown) {
        if (radius > 21) pushPoseSample('palm');
        else if (radius < 14) pushPoseSample('fist');
      }
    } else {
      missingFrames++;
      if (missingFrames >= 10) resetPose();
      if (labelEl && !emittedPose) {
        labelEl.textContent = '请将手移入镜头';
      }
    }
  }

  function loop(now) {
    if (!activeMode) return;
    if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {
      lastVideoTime = video.currentTime;
      if (!fallbackMode && landmarker) {
        const res = landmarker.detectForVideo(video, now);
        const lm = res?.landmarks?.[0];
        if (lm) {
          missingFrames = 0;
          drawSkeleton(lm);
          const { pose, x, y } = classifyHandLandmarks(lm);
          emitSmoothMove(x, y);
          pushPoseSample(pose);
          if (labelEl && !pose && !emittedPose) {
            labelEl.textContent = '移动手掌旋转视角';
          }
        } else {
          drawSkeleton(null);
          missingFrames++;
          if (missingFrames >= 10) resetPose();
          else {
            candidatePose = null;
            candidateFrames = 0;
          }
          if (labelEl && !emittedPose) {
            labelEl.textContent = '请伸出单手对准镜头';
          }
        }
      } else if (fallbackMode) {
        runFallbackFrame(now);
      }
    }
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    activeMode = false;
    cancelAnimationFrame(rafId);
    rafId = 0;
    if (stream) {
      for (const track of stream.getTracks()) track.stop();
      stream = null;
    }
    if (video) video.srcObject = null;
    if (ctx && overlay) ctx.clearRect(0, 0, overlay.width, overlay.height);
    if (hud) hud.hidden = true;
    resetPose();
    missingFrames = 0;
    hasSmooth = false;
    prevLuma = null;
  }

  window.addEventListener('pagehide', stop);

  async function start() {
    if (activeMode) return true;
    if (!navigator.mediaDevices?.getUserMedia) {
      onStatus?.('当前浏览器不支持摄像头访问，请使用下方按钮交互');
      return false;
    }

    onStatus?.('正在请求摄像头并加载手势识别…');
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 240 } },
        audio: false,
      });
    } catch {
      onStatus?.('未检测到可用摄像头或未授权访问，可继续用鼠标/触摸操作');
      return false;
    }

    try {
      video.srcObject = stream;
      await video.play();
    } catch {
      stop();
      onStatus?.('摄像头画面启动失败，可继续用鼠标/触摸操作');
      return false;
    }

    if (hud) hud.hidden = false;
    if (labelEl) labelEl.textContent = '初始化识别模型…';
    activeMode = true;
    fallbackMode = false;

    try {
      if (!landmarker) {
        landmarker = await loadMediaPipeLandmarker();
      }
      if (!activeMode) return false;
      if (labelEl) labelEl.textContent = '🖐️星海 · ✊雪橇筑树';
      onStatus?.('手势闭环已开启：🖐️ 张手星海 · ✊ 握拳雪橇筑树 · ✌️ 召唤雪橇');
    } catch {
      if (!activeMode) return false;
      fallbackMode = true;
      if (labelEl) labelEl.textContent = '离线手势追踪已就绪';
      onStatus?.('已启用离线手势闭环（张手星海 · 握拳筑树 · 挥手召雪橇）');
    }

    rafId = requestAnimationFrame(loop);
    return true;
  }

  return {
    start,
    stop,
    resetPose,
    isActive: () => activeMode,
  };
}
