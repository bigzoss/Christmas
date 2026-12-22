import { createTreeParticles } from './tree-particles.js?v=10';
import { createGestureController } from './gesture.js?v=10';

const BLESSINGS = [
  ['愿你这个冬天，手是暖的，心里也是。', '下次风再大，后座也给你留着。'],
  ['愿这个冬天，有人陪你看雪，替你挡风。', '要是明年还没学会骑车，我的后座，还给你留着。'],
  ['雪落了一整夜，刚好够我们一起踩出脚印。', '新的一年，也请多指教呀，小土豆。'],
  ['路灯很亮，围巾很软，回家的路刚刚好。', '只要你在后座，再远的风都是顺风。'],
  ['把这整片星光和麋鹿雪橇都送给你。', '愿往后每个平安夜，身边还是同一个人。'],
];

const MEMORIES = [
  { src: 'assets/cover.webp', label: '雪夜路灯' },
  { src: 'assets/wind-gust.webp', label: '刘海起飞' },
  { src: 'assets/kiss.webp', label: '吧唧一口' },
  { src: 'assets/kiss-reply.webp', label: '这回换她' },
  { src: 'assets/pedal.webp', label: '雪地单车' },
  { src: 'assets/fall.webp', label: '哎哟' },
  { src: 'assets/home.webp', label: '走，回家' },
  { src: 'assets/doorstep.webp', label: '到门口啦' },
];

export function createTreeEnding({ onStar, onReplay, ensureAudio }) {
  const ending = document.querySelector('#tree-ending');
  const button = document.querySelector('#light-tree');
  const art = document.querySelector('#winter-fir');
  const canvas = document.querySelector('#tree-strand');
  const particles = document.querySelector('#tree-particles');
  const still = document.querySelector('#tree-still');
  const ctx = canvas.getContext('2d');
  const treeSky = document.querySelector('#tree-sky');
  const invitation = document.querySelector('#tree-invitation');
  const inviteText = invitation?.querySelector('.invite-text');
  const inviteSub = invitation?.querySelector('.invite-sub');
  const hint = document.querySelector('#tree-hint');
  const controls = document.querySelector('#tree-controls');
  const modeTreeBtn = document.querySelector('#mode-tree');
  const modeSleighBtn = document.querySelector('#mode-sleigh');
  const modeGalleryBtn = document.querySelector('#mode-gallery');
  const toggleGestureBtn = document.querySelector('#toggle-gesture');
  const gestureHud = document.querySelector('#gesture-hud');
  const gestureVideo = document.querySelector('#gesture-video');
  const gestureOverlay = document.querySelector('#gesture-overlay');
  const gestureBadge = document.querySelector('#gesture-badge');
  const loopSleigh = document.querySelector('#loop-sleigh');
  const loopTree = document.querySelector('#loop-tree');
  const loopGallery = document.querySelector('#loop-gallery');
  const gestureNextTip = document.querySelector('#gesture-next-tip');
  const shuffleBlessingBtn = document.querySelector('#shuffle-blessing');
  const replayBtn = document.querySelector('#replay-comic');
  const treeStatus = document.querySelector('#tree-status');
  const salute = document.querySelector('#winter-salute');
  const lines = document.querySelector('#winter-lines');
  const signature = document.querySelector('#winter-signature');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const params = new URLSearchParams(location.search);
  const toName = (params.get('to') || '').trim().slice(0, 20);
  const fromName = (params.get('from') || '').trim().slice(0, 20);

  let frame = 0;
  let waitingFrame = 0;
  let letterTimer = 0;
  let loadFallbackTimer = 0;
  let particleCtrl = null;
  let threePromise = null;
  let gestureCtrl = null;
  let gestureBusy = false;
  let rendererUnavailable = false;
  let requestedWhileLoading = false;
  let starLitFired = false;

  // 3D animation & closed-loop sequence state
  let animTime = 0;
  let lastNow = 0;
  let sequenceMode = 'none'; // 'none' | 'intro' | 'sleigh-to-tree' | 'dive-to-tree'
  let sequenceElapsed = 0;
  let sequenceStartSpread = 0;
  let sequenceStartSleighMix = 0;
  let currentMode = 'tree'; // 'tree' | 'sleigh' | 'gallery'
  let buildProgress = 0;
  let spreadProgress = 0;
  let targetSpread = 0;
  let sleighMix = 0;
  let targetSleighMix = 0;
  let sleighProgress = 0;
  let sleighDive = 0;
  let orbitX = 0;
  let orbitY = 0;
  let targetOrbitX = 0;
  let targetOrbitY = 0;
  let starFlare = 0;

  let dragging = false;
  let dragDistance = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let suppressNextClick = false;

  const wire = [];
  const bulbs = [];
  let distance = 0;
  for (let i = 0; i <= 600; i++) {
    const t = i / 600;
    const angle = t * Math.PI * 9 - 0.48;
    const radius = 333 * Math.pow(1 - t, 0.89);
    const depth = Math.cos(angle);
    const point = {
      x: 498 + Math.sin(angle) * radius,
      y: 824 - 715 * t + depth * (30 - 25 * t) + 3 * Math.sin(angle * 3) * (1 - t),
      front: depth > -0.12,
      t,
    };
    const last = wire[i - 1];
    if (last) distance += Math.hypot(point.x - last.x, point.y - last.y);
    if (!i || (distance >= 36 && point.front)) {
      bulbs.push(point);
      distance = 0;
    }
    wire.push(point);
  }

  const lamp = document.createElement('canvas');
  lamp.width = lamp.height = 100;
  const brush = lamp.getContext('2d');
  if (brush) {
    const glow = brush.createRadialGradient(50, 50, 0, 50, 50, 50);
    for (const [stop, color] of [
      [0, '#fffde4'],
      [0.065, '#fff9d4'],
      [0.11, '#ffca64'],
      [0.25, '#ffb54e70'],
      [0.58, '#ffa23f26'],
      [1, '#ffa23f00'],
    ]) {
      glow.addColorStop(stop, color);
    }
    brush.fillStyle = glow;
    brush.fillRect(0, 0, 100, 100);
  }

  function strokeWire(until, color, width) {
    ctx.beginPath();
    let penDown = false;
    for (const point of wire) {
      if (point.t > until) break;
      if (point.front) {
        if (penDown) ctx.lineTo(point.x, point.y);
        else ctx.moveTo(point.x, point.y);
      }
      penDown = point.front;
    }
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function populateTreeSky() {
    if (!treeSky || treeSky.childElementCount > 0) return;
    let seed = 20261225;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const frag = document.createDocumentFragment();

    for (let i = 0; i < 44; i++) {
      const star = document.createElement('span');
      star.className = 'sky-star';
      const sz = (1.2 + rand() * 2.2).toFixed(1) + 'px';
      star.style.width = sz;
      star.style.height = sz;
      star.style.left = (2 + rand() * 96).toFixed(1) + '%';
      star.style.top = (2 + rand() * 76).toFixed(1) + '%';
      star.style.background = rand() < 0.5 ? '#ffe3a6' : rand() < 0.8 ? '#ffd084' : '#eef2ff';
      if (rand() > 0.7) star.style.boxShadow = '0 0 6px #ffe8bd99';
      star.style.setProperty('--base-op', (0.18 + rand() * 0.32).toFixed(2));
      star.style.setProperty('--dur', (2.6 + rand() * 3.8).toFixed(2) + 's');
      star.style.setProperty('--delay', (-rand() * 5).toFixed(2) + 's');
      frag.append(star);
    }

    for (let i = 0; i < 10; i++) {
      const bokeh = document.createElement('span');
      bokeh.className = 'sky-bokeh';
      const sz = (22 + rand() * 24).toFixed(0) + 'px';
      const left = i % 2 === 0 ? 4 + rand() * 24 : 72 + rand() * 22;
      const top = 8 + rand() * 68;
      bokeh.style.width = sz;
      bokeh.style.height = sz;
      bokeh.style.left = left.toFixed(1) + '%';
      bokeh.style.top = top.toFixed(1) + '%';
      bokeh.style.setProperty('--bokeh-op', (0.20 + rand() * 0.24).toFixed(2));
      bokeh.style.setProperty('--dur', (4.5 + rand() * 4.0).toFixed(2) + 's');
      bokeh.style.setProperty('--delay', (-rand() * 6).toFixed(2) + 's');
      frag.append(bokeh);
    }

    for (let i = 0; i < 16; i++) {
      const flake = document.createElement('span');
      flake.className = 'sky-snow';
      const sz = (2.0 + rand() * 2.8).toFixed(1) + 'px';
      flake.style.width = sz;
      flake.style.height = sz;
      flake.style.left = (rand() * 98).toFixed(1) + '%';
      flake.style.setProperty('--snow-op', (0.24 + rand() * 0.38).toFixed(2));
      flake.style.setProperty('--drift', (-24 + rand() * 48).toFixed(0) + 'px');
      flake.style.setProperty('--dur', (10 + rand() * 9).toFixed(1) + 's');
      flake.style.setProperty('--delay', (-rand() * 14).toFixed(1) + 's');
      frag.append(flake);
    }

    for (let i = 0; i < 2; i++) {
      const meteor = document.createElement('span');
      meteor.className = 'sky-meteor';
      meteor.style.left = (12 + i * 44) + '%';
      meteor.style.top = (10 + i * 8) + '%';
      meteor.style.setProperty('--dur', (7.5 + i * 3.5) + 's');
      meteor.style.setProperty('--delay', (1.2 + i * 4.2) + 's');
      frag.append(meteor);
    }

    treeSky.append(frag);
  }
  populateTreeSky();

  function setInvitationText(main, sub) {
    if (inviteText) inviteText.textContent = main;
    else if (invitation) invitation.textContent = main;
    if (inviteSub) inviteSub.textContent = sub;
  }

  function paint(progress, firstPulse = 1) {
    if (!ctx) return;
    ctx.clearRect(0, 0, 1000, 1000);
    strokeWire(1, '#b19a642b', 1.4);
    strokeWire(progress, '#edb76eaa', 1.7);
    for (const bulb of bulbs) {
      if (bulb.t > progress) break;
      const baseSize = (bulb.t === 0 ? 102 : 68) * (1 - 0.28 * bulb.t);
      const size = bulb.t === 0 ? baseSize * firstPulse : baseSize;
      ctx.drawImage(lamp, bulb.x - size / 2, bulb.y - size / 2, size, size);
      if (bulb.t === 0 && progress === 0) {
        ctx.drawImage(lamp, bulb.x - size * 0.65, bulb.y - size * 0.65, size * 1.3, size * 1.3);
      }
    }
  }

  replayBtn?.addEventListener('click', () => onReplay?.());

  function updateLoopHud() {
    loopSleigh?.classList.toggle('is-current', currentMode === 'sleigh');
    loopTree?.classList.toggle('is-current', currentMode === 'tree');
    loopGallery?.classList.toggle('is-current', currentMode === 'gallery');
    if (gestureNextTip) {
      if (currentMode === 'gallery') {
        gestureNextTip.textContent = '✊ 握拳 → 雪橇筑树闭环';
      } else if (currentMode === 'sleigh') {
        gestureNextTip.textContent = '✊ 握拳 → 化树 · 🖐️ 张手 → 星海';
      } else {
        gestureNextTip.textContent = '🖐️ 张手 → 展开回忆星海';
      }
    }
  }

  function updateModeUi() {
    const buttons = [
      [modeTreeBtn, 'tree'],
      [modeSleighBtn, 'sleigh'],
      [modeGalleryBtn, 'gallery'],
    ];
    for (const [btn, mode] of buttons) {
      if (!btn) continue;
      const isActive = currentMode === mode;
      btn.classList.toggle('active-pill', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
    if (ending.dataset.phase === 'lit' && !rendererUnavailable && !reduced.matches) {
      const aria = currentMode === 'gallery'
        ? '聚回星光圣诞树'
        : currentMode === 'sleigh'
          ? '切换回星光圣诞树'
          : '展开回忆星海';
      button.setAttribute('aria-label', aria);
    }
    updateLoopHud();
  }

  function setMode(nextMode, { fromGesture = false } = {}) {
    if (ending.dataset.phase !== 'lit' || rendererUnavailable || reduced.matches) return;
    if (!['tree', 'sleigh', 'gallery'].includes(nextMode)) return;
    sequenceMode = 'none';
    buildProgress = 1;
    sleighDive = 0;
    sleighProgress = 0;
    currentMode = nextMode;
    targetSpread = nextMode === 'gallery' ? 1 : 0;
    targetSleighMix = nextMode === 'sleigh' ? 1 : 0;
    if (!fromGesture) gestureCtrl?.resetPose?.();
    if (!starLitFired) revealLetter();
    updateModeUi();
  }

  function startSleighToTreeLoop({ fromGesture = false } = {}) {
    if (ending.dataset.phase !== 'lit' || rendererUnavailable || reduced.matches) return;
    sequenceMode = 'sleigh-to-tree';
    sequenceElapsed = 0;
    sequenceStartSpread = spreadProgress;
    sequenceStartSleighMix = sleighMix;
    currentMode = 'sleigh';
    targetSpread = 0;
    targetSleighMix = 1;
    if (!fromGesture) gestureCtrl?.resetPose?.();
    if (!starLitFired) revealLetter();
    updateModeUi();
  }

  function startDiveToTree({ fromGesture = false } = {}) {
    if (ending.dataset.phase !== 'lit' || rendererUnavailable || reduced.matches) return;
    sequenceMode = 'dive-to-tree';
    sequenceElapsed = 0;
    currentMode = 'tree';
    targetSpread = 0;
    targetSleighMix = 0;
    sleighDive = 0;
    if (!fromGesture) gestureCtrl?.resetPose?.();
    if (!starLitFired) revealLetter();
    updateModeUi();
  }

  function handleHandPose(pose) {
    if (ending.dataset.phase !== 'lit' || rendererUnavailable || reduced.matches) return;
    if (pose === 'palm') {
      if (currentMode !== 'gallery' || sequenceMode !== 'none') {
        setMode('gallery', { fromGesture: true });
      }
      if (treeStatus) treeStatus.textContent = '🖐️ 张开五指 · 展开回忆星海（✊ 握拳可雪橇筑树）';
    } else if (pose === 'fist') {
      if (currentMode === 'gallery') {
        startSleighToTreeLoop({ fromGesture: true });
        if (treeStatus) treeStatus.textContent = '✊ 握拳收拢 · 召唤麋鹿雪橇重筑星光圣诞树…';
      } else if (currentMode === 'sleigh' && sequenceMode === 'none') {
        startDiveToTree({ fromGesture: true });
        if (treeStatus) treeStatus.textContent = '✊ 握拳 · 雪橇星光汇入，点亮圣诞树…';
      } else if (sequenceMode === 'none') {
        if (treeStatus) treeStatus.textContent = '✊ 已在星光圣诞树 · 🖐️ 张开五指可展开回忆星海';
      }
    } else if (pose === 'victory') {
      if (currentMode !== 'sleigh' || sequenceMode !== 'none') {
        setMode('sleigh', { fromGesture: true });
      }
      if (treeStatus) treeStatus.textContent = '✌️ 召唤圣诞老人与麋鹿雪橇（✊ 握拳化树 · 🖐️ 张手星海）';
    }
  }

  modeTreeBtn?.addEventListener('click', () => {
    if (currentMode === 'sleigh' && sequenceMode === 'none') {
      startDiveToTree();
    } else {
      setMode('tree');
    }
  });
  modeSleighBtn?.addEventListener('click', () => setMode('sleigh'));
  modeGalleryBtn?.addEventListener('click', () => setMode('gallery'));

  let blessingIndex = 0;

  shuffleBlessingBtn?.addEventListener('click', () => {
    blessingIndex = (blessingIndex + 1) % BLESSINGS.length;
    const [line1, line2] = BLESSINGS[blessingIndex];
    const paragraphs = lines.querySelectorAll('p:not(#winter-signature)');
    if (paragraphs[0]) paragraphs[0].textContent = line1;
    if (paragraphs[1]) paragraphs[1].textContent = line2;
    lines.classList.remove('blessing-refresh');
    requestAnimationFrame(() => lines.classList.add('blessing-refresh'));
    onStar?.();
  });

  function updateGestureBtn(active) {
    if (!toggleGestureBtn) return;
    const label = toggleGestureBtn.querySelector('.pill-label');
    const text = active ? '关闭手势控制' : '开启手势控制';
    if (label) label.textContent = text;
    else toggleGestureBtn.textContent = text;
    toggleGestureBtn.setAttribute('aria-pressed', String(active));
    toggleGestureBtn.classList.toggle('active-pill', active);
  }

  function stopGesture() {
    gestureCtrl?.stop?.();
    updateGestureBtn(false);
  }

  toggleGestureBtn?.addEventListener('click', async () => {
    if (gestureBusy) return;
    if (gestureCtrl?.isActive()) {
      stopGesture();
      if (treeStatus) treeStatus.textContent = '已关闭手势控制';
      return;
    }
    gestureBusy = true;
    try {
      if (!gestureCtrl) {
        gestureCtrl = createGestureController({
          hud: gestureHud,
          video: gestureVideo,
          overlay: gestureOverlay,
          labelEl: gestureBadge,
          onPose: handleHandPose,
          onHandMove(nx, ny) {
            targetOrbitX = nx * 1.15;
            targetOrbitY = -ny * 0.55;
          },
          onStatus(msg) {
            if (treeStatus) treeStatus.textContent = msg;
          },
        });
      }
      updateLoopHud();
      const started = await gestureCtrl.start();
      updateGestureBtn(started);
    } catch (error) {
      console.error('手势控制启动异常：', error);
      updateGestureBtn(false);
      if (treeStatus) treeStatus.textContent = '手势启动异常，请检查摄像头权限后重试，或使用下方按钮交互';
    } finally {
      gestureBusy = false;
    }
  });

  function loadThreeLibrary() {
    if (window.TreeThree) return Promise.resolve();
    if (threePromise) return threePromise;
    threePromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/three-tree.min.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    }).catch((err) => {
      threePromise = null;
      throw err;
    });
    return threePromise;
  }

  function preload() {
    if (!art.hasAttribute('src')) art.src = 'assets/winter-fir.webp?v=9';
    if (reduced.matches || rendererUnavailable) {
      if (!still.hasAttribute('src')) still.src = 'assets/particle-fir.webp';
      return;
    }
    loadThreeLibrary().catch(() => {
      rendererUnavailable = true;
      if (ending.dataset.phase === 'lit') showStill();
    });
  }

  function revealLetter() {
    if (!starLitFired) {
      starLitFired = true;
      onStar?.();
    }
    salute.textContent = '圣诞快乐呀，' + (toName || '小土豆') + '。';
    signature.textContent = '—— ' + (fromName || '另一只小土豆');
    if (reduced.matches) {
      lines.hidden = false;
    } else {
      clearTimeout(letterTimer);
      letterTimer = setTimeout(() => {
        lines.hidden = false;
      }, 360);
    }
    if (controls) controls.hidden = false;
    const has3D = !rendererUnavailable && !reduced.matches;
    if (modeTreeBtn) modeTreeBtn.hidden = !has3D;
    if (modeSleighBtn) modeSleighBtn.hidden = !has3D;
    if (modeGalleryBtn) modeGalleryBtn.hidden = !has3D;
    if (toggleGestureBtn) toggleGestureBtn.hidden = !has3D;
    if (hint) hint.hidden = !has3D;
    updateModeUi();
  }

  function showStill() {
    if (ending.hidden || ending.dataset.phase !== 'lit') return;
    cancelAnimationFrame(frame);
    clearTimeout(loadFallbackTimer);
    stopGesture();
    if (!still.hasAttribute('src')) still.src = 'assets/particle-fir.webp';
    button.setAttribute('aria-disabled', 'true');
    button.setAttribute('aria-label', '已点亮的圣诞树');
    button.classList.remove('interactive-3d');
    particles.hidden = true;
    still.hidden = !still.naturalWidth;
    ending.classList.toggle('particle-tree', !still.hidden);
    revealLetter();
  }

  still.addEventListener('load', () => {
    if ((reduced.matches || rendererUnavailable) && ending.dataset.phase === 'lit') {
      showStill();
    }
  });

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function startParticles() {
    clearTimeout(loadFallbackTimer);
    try {
      if (!particleCtrl) {
        particleCtrl = createTreeParticles(particles, { memories: MEMORIES });
      }
      if (!particleCtrl) return rendererFailed();
    } catch (error) {
      console.warn('粒子渲染初始化失败，使用静态粒子树。', error);
      return rendererFailed();
    }

    ending.classList.add('particle-tree');
    particles.hidden = false;
    still.hidden = true;
    button.classList.add('interactive-3d');
    button.setAttribute('aria-disabled', 'false');

    sequenceMode = 'intro';
    sequenceElapsed = 0;
    currentMode = 'sleigh';
    buildProgress = 0;
    spreadProgress = 0;
    targetSpread = 0;
    sleighMix = 1;
    targetSleighMix = 1;
    sleighProgress = -0.85;
    sleighDive = 0;
    orbitX = 0;
    orbitY = 0;
    targetOrbitX = 0;
    targetOrbitY = 0;
    animTime = 0;
    lastNow = performance.now();
    if (treeStatus) treeStatus.textContent = '圣诞老人正乘着麋鹿雪橇赶来…';

    function animate(now) {
      if (ending.hidden || ending.dataset.phase !== 'lit') return;
      if (reduced.matches) return showStill();
      if (document.hidden) {
        lastNow = now;
        frame = requestAnimationFrame(animate);
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      animTime += dt;
      starFlare = Math.max(0, starFlare - dt * 1.45);

      if (sequenceMode === 'intro') {
        sequenceElapsed += dt;
        if (sequenceElapsed < 3.2) {
          const p = sequenceElapsed / 3.2;
          sleighMix = 1;
          sleighProgress = -0.85 + 1.27 * (p * (2 - p));
          sleighDive = 0;
          buildProgress = 0;
        } else if (sequenceElapsed < 4.0) {
          const d = (sequenceElapsed - 3.2) / 0.8;
          sleighDive = smoothstep(0, 1, d);
          sleighMix = 1 - smoothstep(0.25, 1, d);
          buildProgress = smoothstep(0.35, 1, d) * 0.25;
          if (currentMode !== 'tree') {
            currentMode = 'tree';
            targetSleighMix = 0;
            updateModeUi();
          }
        } else if (sequenceElapsed < 5.6) {
          const b = (sequenceElapsed - 4.0) / 1.6;
          sleighDive = 1;
          sleighMix = 0;
          buildProgress = 0.25 + 0.75 * smoothstep(0, 1, b);
          if (buildProgress >= 0.94 && !starLitFired) {
            if (treeStatus?.textContent === '圣诞老人正乘着麋鹿雪橇赶来…') {
              treeStatus.textContent = '';
            }
            revealLetter();
          }
        } else {
          sequenceMode = 'none';
          sleighDive = 0;
          sleighProgress = 0;
          sleighMix = 0;
          buildProgress = 1;
          currentMode = 'tree';
          targetSleighMix = 0;
          if (treeStatus?.textContent === '圣诞老人正乘着麋鹿雪橇赶来…') {
            treeStatus.textContent = '';
          }
          revealLetter();
        }
      } else if (sequenceMode === 'sleigh-to-tree') {
        sequenceElapsed += dt;
        if (sequenceElapsed < 0.65) {
          const t = smoothstep(0, 0.65, sequenceElapsed);
          spreadProgress = sequenceStartSpread * (1 - t);
          sleighMix = sequenceStartSleighMix + (1 - sequenceStartSleighMix) * t;
          sleighProgress = -0.65;
          sleighDive = 0;
          buildProgress = 0;
        } else if (sequenceElapsed < 3.0) {
          const p = (sequenceElapsed - 0.65) / 2.35;
          spreadProgress = 0;
          sleighMix = 1;
          sleighProgress = -0.65 + 1.07 * (p * (2 - p));
          sleighDive = 0;
          buildProgress = 0;
        } else if (sequenceElapsed < 3.8) {
          const d = (sequenceElapsed - 3.0) / 0.8;
          sleighDive = smoothstep(0, 1, d);
          sleighMix = 1 - smoothstep(0.25, 1, d);
          buildProgress = smoothstep(0.35, 1, d) * 0.25;
          if (currentMode !== 'tree') {
            currentMode = 'tree';
            targetSleighMix = 0;
            updateModeUi();
          }
        } else if (sequenceElapsed < 5.2) {
          const b = (sequenceElapsed - 3.8) / 1.4;
          sleighDive = 1;
          sleighMix = 0;
          buildProgress = 0.25 + 0.75 * smoothstep(0, 1, b);
        } else {
          sequenceMode = 'none';
          sleighDive = 0;
          sleighProgress = 0;
          sleighMix = 0;
          buildProgress = 1;
          currentMode = 'tree';
          targetSleighMix = 0;
          targetSpread = 0;
          onStar?.();
          gestureCtrl?.resetPose?.();
          updateModeUi();
          if (treeStatus) treeStatus.textContent = '🎄 星光圣诞树已聚拢 · 🖐️ 张手可再展星海';
        }
      } else if (sequenceMode === 'dive-to-tree') {
        sequenceElapsed += dt;
        if (sequenceElapsed < 0.8) {
          const d = sequenceElapsed / 0.8;
          sleighDive = smoothstep(0, 1, d);
          sleighMix = 1 - smoothstep(0.25, 1, d);
          buildProgress = smoothstep(0.35, 1, d) * 0.25;
        } else if (sequenceElapsed < 2.1) {
          const b = (sequenceElapsed - 0.8) / 1.3;
          sleighDive = 1;
          sleighMix = 0;
          buildProgress = 0.25 + 0.75 * smoothstep(0, 1, b);
        } else {
          sequenceMode = 'none';
          sleighDive = 0;
          sleighProgress = 0;
          sleighMix = 0;
          buildProgress = 1;
          currentMode = 'tree';
          targetSleighMix = 0;
          targetSpread = 0;
          onStar?.();
          gestureCtrl?.resetPose?.();
          updateModeUi();
          if (treeStatus) treeStatus.textContent = '🎄 星光圣诞树已点亮 · 🖐️ 张手可展回忆星海';
        }
      } else {
        const ease = 1 - Math.exp(-dt * 3.8);
        spreadProgress += (targetSpread - spreadProgress) * ease;
        sleighMix += (targetSleighMix - sleighMix) * ease;
        sleighDive += (0 - sleighDive) * ease;
        sleighProgress = currentMode === 'sleigh' ? 0.06 * Math.sin(animTime * 0.7) : 0;
      }

      const orbitEase = 1 - Math.exp(-dt * 8.0);
      orbitX += (targetOrbitX - orbitX) * orbitEase;
      orbitY += (targetOrbitY - orbitY) * orbitEase;

      particleCtrl.draw(animTime, {
        build: buildProgress,
        spread: spreadProgress,
        sleighMix,
        sleighProgress,
        sleighDive,
        orbitX,
        orbitY,
        starFlare,
      });
      frame = requestAnimationFrame(animate);
    }

    particleCtrl.draw(0, {
      build: 0,
      spread: 0,
      sleighMix: 1,
      sleighProgress: -0.85,
      sleighDive: 0,
      orbitX: 0,
      orbitY: 0,
    });
    frame = requestAnimationFrame(animate);
  }

  function rendererFailed() {
    rendererUnavailable = true;
    showStill();
  }

  particles.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    rendererUnavailable = true;
    showStill();
  });

  particles.addEventListener('webglcontextrestored', () => {
    rendererUnavailable = false;
    particleCtrl?.dispose?.();
    particleCtrl = null;
    if (!ending.hidden && ending.dataset.phase === 'lit' && !reduced.matches) {
      startParticles();
    }
  });

  button.addEventListener('pointerdown', (event) => {
    if (ending.dataset.phase !== 'lit' || rendererUnavailable || reduced.matches) return;
    dragging = true;
    dragDistance = 0;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    button.classList.add('dragging');
    button.setPointerCapture?.(event.pointerId);
  });

  button.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    dragDistance += Math.hypot(dx, dy);
    targetOrbitX = Math.max(-1.35, Math.min(1.35, targetOrbitX - dx * 0.0065));
    targetOrbitY = Math.max(-0.85, Math.min(0.85, targetOrbitY + dy * 0.0045));
  });

  function stopDragging(event) {
    if (!dragging) return;
    dragging = false;
    button.classList.remove('dragging');
    button.releasePointerCapture?.(event.pointerId);
    if (dragDistance > 8) {
      suppressNextClick = true;
      setTimeout(() => {
        suppressNextClick = false;
      }, 60);
    }
  }
  button.addEventListener('pointerup', stopDragging);
  button.addEventListener('pointercancel', stopDragging);

  function triggerStarFlare() {
    starFlare = 1;
    onStar?.();
    if (treeStatus && currentMode === 'tree' && sequenceMode === 'none') {
      treeStatus.textContent = '✨ 树顶星芒闪烁，许个平安夜心愿吧';
    }
  }

  document.addEventListener('keydown', (event) => {
    if (ending.hidden || ending.dataset.phase !== 'lit' || rendererUnavailable || reduced.matches) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (event.key === '*') {
      event.preventDefault();
      triggerStarFlare();
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      targetOrbitX = Math.max(-1.35, targetOrbitX - 0.35);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      targetOrbitX = Math.min(1.35, targetOrbitX + 0.35);
    }
  });

  reduced.addEventListener?.('change', () => {
    if (ending.hidden) return;
    if (ending.dataset.phase === 'lit') {
      if (reduced.matches) showStill();
      else if (!rendererUnavailable) startParticles();
    } else if (ending.dataset.phase === 'waiting') {
      cancelAnimationFrame(waitingFrame);
      if (reduced.matches) paint(0, 1);
      else waitingFrame = requestAnimationFrame(paintWaiting);
    }
  });

  function crown() {
    paint(1);
    ending.dataset.phase = 'lit';
    invitation.hidden = true;
    if (reduced.matches || rendererUnavailable) {
      showStill();
      return;
    }
    if (window.TreeThree) {
      startParticles();
      return;
    }
    if (treeStatus) treeStatus.textContent = '星光正在汇聚…';
    loadFallbackTimer = setTimeout(() => {
      if (!window.TreeThree) {
        if (treeStatus) treeStatus.textContent = '';
        rendererFailed();
      }
    }, 4500);
    loadThreeLibrary()
      .then(() => {
        if (!ending.hidden && ending.dataset.phase === 'lit' && !reduced.matches) {
          if (treeStatus) treeStatus.textContent = '';
          startParticles();
        }
      })
      .catch(() => {
        if (treeStatus) treeStatus.textContent = '';
        rendererFailed();
      });
  }

  function light() {
    cancelAnimationFrame(waitingFrame);
    ensureAudio?.();
    ending.dataset.phase = 'lighting';
    button.setAttribute('aria-disabled', 'true');
    const start = performance.now();
    function advance(now) {
      if (ending.hidden) return;
      const progress = Math.min(1, (now - start) / 900);
      if (reduced.matches || progress >= 1) {
        crown();
      } else {
        paint(progress);
        frame = requestAnimationFrame(advance);
      }
    }
    advance(start);
  }

  function paintWaiting(now) {
    if (ending.hidden || ending.dataset.phase !== 'waiting' || reduced.matches) return;
    const pulse = 1.0 + 0.16 * Math.sin(now * 0.0032);
    paint(0, pulse);
    waitingFrame = requestAnimationFrame(paintWaiting);
  }

  function ready() {
    if (ending.hidden || ending.dataset.phase !== 'loading') return;
    ending.dataset.phase = 'waiting';
    paint(0, 1);
    cancelAnimationFrame(waitingFrame);
    if (!reduced.matches) waitingFrame = requestAnimationFrame(paintWaiting);
    if (requestedWhileLoading) light();
  }

  function showImageError() {
    if (ending.hidden) return;
    cancelAnimationFrame(waitingFrame);
    ending.dataset.phase = 'error';
    requestedWhileLoading = false;
    setInvitationText('树还没展开，轻点再试一次。', '点击重新加载');
    button.setAttribute('aria-label', '重新加载圣诞树');
  }
  art.addEventListener('load', ready);
  art.addEventListener('error', showImageError);

  function enter(focus = false) {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(waitingFrame);
    clearTimeout(letterTimer);
    clearTimeout(loadFallbackTimer);
    stopGesture();
    preload();
    ending.hidden = false;
    ending.dataset.phase = 'loading';
    ending.classList.remove('particle-tree');
    particles.hidden = false;
    still.hidden = true;
    requestedWhileLoading = false;
    starLitFired = false;
    sequenceMode = 'none';
    currentMode = 'tree';
    targetSpread = 0;
    spreadProgress = 0;
    sleighMix = 0;
    targetSleighMix = 0;
    starFlare = 0;
    salute.textContent = '';
    lines.hidden = true;
    invitation.hidden = false;
    setInvitationText('最后这盏灯，留给你来开。', '轻点圣诞树 · 点亮平安夜星光');
    if (controls) controls.hidden = true;
    if (hint) hint.hidden = true;
    if (treeStatus) treeStatus.textContent = '';
    button.classList.remove('interactive-3d', 'dragging');
    button.setAttribute('aria-disabled', 'false');
    button.setAttribute('aria-label', '点亮圣诞树');
    if (art.complete && art.naturalWidth) ready();
    else if (art.complete) showImageError();
    if (focus) button.focus({ preventScroll: true });
  }

  function leave() {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(waitingFrame);
    clearTimeout(letterTimer);
    clearTimeout(loadFallbackTimer);
    stopGesture();
    ending.hidden = true;
    requestedWhileLoading = false;
  }

  button.addEventListener('click', (event) => {
    if (suppressNextClick) return;
    if (ending.dataset.phase === 'waiting') {
      light();
    } else if (ending.dataset.phase === 'lit') {
      if (currentMode === 'tree' && sequenceMode === 'none' && event.detail !== 0) {
        const rect = button.getBoundingClientRect();
        if (event.clientY < rect.top + rect.height * 0.22 && Math.abs(event.clientX - rect.left - rect.width / 2) < rect.width * 0.16) {
          triggerStarFlare();
          return;
        }
      }
      if (currentMode === 'gallery') startSleighToTreeLoop();
      else if (currentMode === 'sleigh' && sequenceMode === 'none') startDiveToTree();
      else setMode('gallery');
    } else if (ending.dataset.phase === 'loading') {
      requestedWhileLoading = true;
    } else if (ending.dataset.phase === 'error') {
      art.removeAttribute('src');
      enter();
      if (ending.dataset.phase === 'waiting') light();
      else requestedWhileLoading = true;
    }
  });

  return { enter, leave, preload };
}
