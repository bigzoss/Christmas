// Starlight tiered Christmas tree, Santa sleigh + leaping reindeer, shooting stars, and floating comic memory gallery.
export function createTreeParticles(canvas, { memories = [] } = {}) {
  const T = window.TreeThree;
  if (!T) return null;

  const PARTICLE_COUNT = 22000;
  const MOBILE_COUNT = 13500;

  function drawReindeer(fillCtx, edgeCtx, ox, oy, scale, tilt) {
    function traceBody(ctx, strokeOnly) {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(tilt);
      ctx.scale(scale, scale);

      if (!strokeOnly) {
        // Torso & chest
        ctx.beginPath();
        ctx.moveTo(-34, 4);
        ctx.bezierCurveTo(-26, -15, 10, -17, 26, -8);
        ctx.bezierCurveTo(34, -2, 34, 10, 22, 14);
        ctx.bezierCurveTo(2, 19, -22, 17, -34, 4);
        ctx.closePath();
        ctx.fill();

        // Upturned tail
        ctx.beginPath();
        ctx.moveTo(-32, 0);
        ctx.quadraticCurveTo(-44, -8, -40, -14);
        ctx.quadraticCurveTo(-32, -8, -28, -2);
        ctx.closePath();
        ctx.fill();

        // Upright neck & head
        ctx.beginPath();
        ctx.moveTo(14, -10);
        ctx.quadraticCurveTo(23, -34, 28, -42);
        ctx.lineTo(44, -39);
        ctx.quadraticCurveTo(49, -36, 46, -32);
        ctx.lineTo(35, -28);
        ctx.quadraticCurveTo(31, -12, 26, -2);
        ctx.closePath();
        ctx.fill();

        // Ear
        ctx.beginPath();
        ctx.moveTo(25, -42);
        ctx.lineTo(19, -50);
        ctx.lineTo(29, -45);
        ctx.closePath();
        ctx.fill();
      } else {
        // Torso & neck outline
        ctx.beginPath();
        ctx.moveTo(-34, 4);
        ctx.bezierCurveTo(-26, -15, 10, -17, 24, -9);
        ctx.quadraticCurveTo(28, -28, 28, -42);
        ctx.lineTo(44, -39);
        ctx.quadraticCurveTo(49, -36, 45, -31);
        ctx.lineTo(35, -28);
        ctx.quadraticCurveTo(32, -10, 26, 8);
        ctx.bezierCurveTo(10, 18, -20, 18, -34, 4);
        ctx.stroke();

        // Tail
        ctx.beginPath();
        ctx.moveTo(-32, 0);
        ctx.quadraticCurveTo(-43, -8, -39, -14);
        ctx.stroke();

        // Ear
        ctx.beginPath();
        ctx.moveTo(26, -42);
        ctx.lineTo(19, -51);
        ctx.lineTo(29, -45);
        ctx.stroke();

        // Branched antlers (two sweeping beams with clear tines)
        ctx.lineWidth = 2.4;
        // Back antler
        ctx.beginPath();
        ctx.moveTo(27, -43);
        ctx.bezierCurveTo(22, -62, 12, -74, 4, -84);
        ctx.moveTo(19, -57);
        ctx.lineTo(26, -68);
        ctx.moveTo(14, -68);
        ctx.lineTo(21, -78);
        ctx.moveTo(10, -76);
        ctx.lineTo(2, -74);
        ctx.stroke();

        // Front antler
        ctx.beginPath();
        ctx.moveTo(31, -43);
        ctx.bezierCurveTo(33, -63, 27, -77, 19, -89);
        ctx.moveTo(31, -57);
        ctx.lineTo(41, -66);
        ctx.moveTo(28, -70);
        ctx.lineTo(37, -79);
        ctx.moveTo(23, -80);
        ctx.lineTo(13, -82);
        ctx.stroke();
      }

      // 4 dynamic leaping legs (drawn on both fill and crisp edge)
      const legs = [
        // Front reaching legs
        [20, 8, 37, 20, 50, 12],
        [15, 11, 29, 27, 43, 25],
        // Hind stretched legs
        [-22, 11, -39, 23, -55, 29],
        [-27, 8, -46, 17, -61, 20],
      ];
      ctx.lineWidth = strokeOnly ? 2.8 : 4.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const [x0, y0, x1, y1, x2, y2] of legs) {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      ctx.restore();
    }

    fillCtx.fillStyle = '#ffffff';
    fillCtx.strokeStyle = '#ffffff';
    traceBody(fillCtx, false);

    edgeCtx.strokeStyle = '#ffffff';
    edgeCtx.lineWidth = 2.6;
    edgeCtx.lineCap = 'round';
    edgeCtx.lineJoin = 'round';
    traceBody(edgeCtx, true);
  }

  function buildSleighAttributes(count, rand) {
    const W = 640;
    const H = 260;

    const fillCanvas = document.createElement('canvas');
    fillCanvas.width = W;
    fillCanvas.height = H;
    const fCtx = fillCanvas.getContext('2d');

    const edgeCanvas = document.createElement('canvas');
    edgeCanvas.width = W;
    edgeCanvas.height = H;
    const eCtx = edgeCanvas.getContext('2d');

    // 1. Gift sack behind Santa (x: 132..184, y: 98..158)
    fCtx.fillStyle = '#ffffff';
    fCtx.beginPath();
    fCtx.moveTo(136, 156);
    fCtx.bezierCurveTo(126, 134, 132, 108, 150, 104);
    fCtx.lineTo(146, 96);
    fCtx.lineTo(164, 98);
    fCtx.lineTo(168, 106);
    fCtx.bezierCurveTo(186, 114, 188, 142, 180, 158);
    fCtx.closePath();
    fCtx.fill();

    eCtx.strokeStyle = '#ffffff';
    eCtx.lineWidth = 2.6;
    eCtx.lineCap = 'round';
    eCtx.lineJoin = 'round';
    eCtx.beginPath();
    eCtx.moveTo(136, 156);
    eCtx.bezierCurveTo(126, 134, 132, 108, 150, 104);
    eCtx.lineTo(146, 96);
    eCtx.lineTo(164, 98);
    eCtx.lineTo(168, 106);
    eCtx.bezierCurveTo(186, 114, 188, 142, 180, 158);
    eCtx.stroke();
    // Small gift box corner peeking out of sack
    eCtx.strokeRect(138, 100, 18, 16);

    // 2. Santa Claus (x: 184..258, y: 66..158)
    fCtx.beginPath();
    // Seated coat torso
    fCtx.moveTo(182, 156);
    fCtx.bezierCurveTo(182, 126, 194, 106, 212, 104);
    fCtx.bezierCurveTo(232, 104, 240, 126, 238, 156);
    fCtx.closePath();
    fCtx.fill();
    // Head
    fCtx.beginPath();
    fCtx.arc(214, 90, 14, 0, Math.PI * 2);
    fCtx.fill();
    // Curved Santa hat + pom-pom
    fCtx.beginPath();
    fCtx.moveTo(200, 86);
    fCtx.bezierCurveTo(192, 68, 180, 68, 172, 72);
    fCtx.bezierCurveTo(185, 76, 206, 72, 224, 82);
    fCtx.closePath();
    fCtx.fill();
    fCtx.beginPath();
    fCtx.arc(172, 72, 6, 0, Math.PI * 2);
    fCtx.fill();
    // Raised arm gripping reins
    fCtx.lineWidth = 9;
    fCtx.lineCap = 'round';
    fCtx.strokeStyle = '#ffffff';
    fCtx.beginPath();
    fCtx.moveTo(222, 118);
    fCtx.quadraticCurveTo(240, 120, 256, 114);
    fCtx.stroke();

    // Santa outline + fluffy beard
    eCtx.beginPath();
    eCtx.moveTo(184, 154);
    eCtx.bezierCurveTo(184, 126, 195, 108, 210, 104);
    eCtx.moveTo(228, 106);
    eCtx.bezierCurveTo(236, 120, 238, 138, 236, 154);
    eCtx.stroke();
    // Hat + pom-pom + head + beard
    eCtx.beginPath();
    eCtx.moveTo(200, 86);
    eCtx.bezierCurveTo(192, 68, 180, 68, 172, 72);
    eCtx.bezierCurveTo(186, 76, 206, 72, 226, 84);
    eCtx.stroke();
    eCtx.beginPath();
    eCtx.arc(172, 72, 6, 0, Math.PI * 2);
    eCtx.stroke();
    // Fluffy forward beard & nose
    eCtx.beginPath();
    eCtx.arc(214, 90, 14, -0.4, Math.PI * 1.15);
    eCtx.moveTo(224, 94);
    eCtx.quadraticCurveTo(235, 104, 224, 116);
    eCtx.quadraticCurveTo(212, 120, 206, 106);
    eCtx.stroke();
    // Raised arm & mitten
    eCtx.beginPath();
    eCtx.moveTo(222, 118);
    eCtx.quadraticCurveTo(240, 120, 256, 114);
    eCtx.stroke();
    eCtx.beginPath();
    eCtx.arc(256, 114, 4.5, 0, Math.PI * 2);
    eCtx.stroke();

    // 3. Ornate curved sleigh body (x: 120..286, y: 132..190)
    fCtx.beginPath();
    fCtx.moveTo(120, 138);
    fCtx.bezierCurveTo(116, 172, 138, 190, 178, 190);
    fCtx.lineTo(256, 190);
    fCtx.bezierCurveTo(280, 190, 290, 166, 284, 136);
    fCtx.bezierCurveTo(268, 142, 254, 152, 236, 154);
    fCtx.lineTo(176, 154);
    fCtx.bezierCurveTo(154, 154, 136, 142, 120, 138);
    fCtx.closePath();
    fCtx.fill();

    eCtx.lineWidth = 2.8;
    eCtx.beginPath();
    eCtx.moveTo(120, 138);
    eCtx.bezierCurveTo(114, 172, 138, 190, 178, 190);
    eCtx.lineTo(256, 190);
    eCtx.bezierCurveTo(280, 190, 290, 166, 284, 136);
    eCtx.bezierCurveTo(268, 142, 254, 152, 236, 154);
    eCtx.lineTo(176, 154);
    eCtx.bezierCurveTo(154, 154, 136, 142, 120, 138);
    eCtx.closePath();
    eCtx.stroke();
    // Ornamental trim wave along sleigh side
    eCtx.lineWidth = 2.0;
    eCtx.beginPath();
    eCtx.moveTo(136, 168);
    eCtx.bezierCurveTo(172, 180, 230, 180, 272, 162);
    eCtx.stroke();

    // 4. Swept sleigh ski runner & front spiral scroll (x: 112..298, y: 170..216)
    eCtx.lineWidth = 3.0;
    eCtx.beginPath();
    eCtx.moveTo(114, 212);
    eCtx.lineTo(262, 212);
    eCtx.bezierCurveTo(294, 212, 306, 192, 294, 184);
    eCtx.bezierCurveTo(286, 178, 278, 186, 284, 192);
    eCtx.stroke();
    // Angled runner struts
    eCtx.beginPath();
    eCtx.moveTo(154, 190);
    eCtx.lineTo(142, 212);
    eCtx.moveTo(240, 190);
    eCtx.lineTo(252, 212);
    eCtx.stroke();

    // 5. Two leaping antlered reindeer
    drawReindeer(fCtx, eCtx, 382, 148, 0.96, -0.06);
    drawReindeer(fCtx, eCtx, 528, 128, 1.0, -0.10);

    // 6. Glowing reins (edgeCanvas only)
    eCtx.lineWidth = 2.2;
    eCtx.beginPath();
    eCtx.moveTo(256, 114);
    eCtx.quadraticCurveTo(324, 132, 395, 108);
    eCtx.quadraticCurveTo(468, 120, 544, 90);
    eCtx.stroke();
    eCtx.beginPath();
    eCtx.moveTo(256, 114);
    eCtx.quadraticCurveTo(320, 142, 388, 128);
    eCtx.quadraticCurveTo(466, 132, 532, 108);
    eCtx.stroke();

    const edgeImg = eCtx.getImageData(0, 0, W, H).data;
    const fillImg = fCtx.getImageData(0, 0, W, H).data;
    const edgePixels = [];
    const fillPixels = [];

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = (y * W + x) * 4 + 3;
        if (edgeImg[idx] > 70) edgePixels.push(x, y);
        else if (fillImg[idx] > 70) fillPixels.push(x, y);
      }
    }

    const sleighData = new Float32Array(count * 4);
    const edgeCount = edgePixels.length / 2;
    const fillCount = fillPixels.length / 2;

    for (let i = 0; i < count; i++) {
      const kind = i % 10;
      const o = i * 4;
      if (kind >= 7) {
        sleighData[o] = 0;
        sleighData[o + 1] = 0;
        sleighData[o + 2] = 0;
        sleighData[o + 3] = 0;
        continue;
      }

      const pick = rand();
      if (pick < 0.64 && edgeCount > 0) {
        const p = Math.floor(rand() * edgeCount) * 2;
        const px = edgePixels[p] + (rand() - 0.5) * 1.1;
        const py = edgePixels[p + 1] + (rand() - 0.5) * 1.1;
        sleighData[o] = ((px / W) - 0.5) * 6.5;
        sleighData[o + 1] = (0.5 - (py / H)) * 2.65 + 0.32;
        sleighData[o + 2] = (rand() - 0.5) * 0.22;
        sleighData[o + 3] = 1.0;
      } else if (pick < 0.86 && fillCount > 0) {
        const p = Math.floor(rand() * fillCount) * 2;
        const px = fillPixels[p] + (rand() - 0.5) * 1.4;
        const py = fillPixels[p + 1] + (rand() - 0.5) * 1.4;
        sleighData[o] = ((px / W) - 0.5) * 6.5;
        sleighData[o + 1] = (0.5 - (py / H)) * 2.65 + 0.32;
        sleighData[o + 2] = (rand() - 0.5) * 0.26;
        sleighData[o + 3] = 0.55;
      } else {
        // Twin sparkling stardust ski trails behind the sleigh
        const u = rand();
        const trailRow = rand() < 0.5 ? -0.58 : -0.34;
        const sx = -1.65 - u * 3.55;
        const sy = trailRow + Math.sin(u * 6.0) * 0.14 + (rand() - 0.5) * 0.14 * (0.4 + u);
        sleighData[o] = sx;
        sleighData[o + 1] = sy;
        sleighData[o + 2] = (rand() - 0.5) * 0.28;
        sleighData[o + 3] = 0.22;
      }
    }
    return sleighData;
  }

  function starfield() {
    let state = 278119;
    const rand = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
    const data = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT * 4);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Interleave buckets so mobile drawRange retains every visual layer evenly.
      const kind = i % 10;
      const band = Math.floor(i / 10);
      const u = (band * 0.61803398875) % 1;
      const d = i * 3;
      data[d] = kind;
      data[d + 1] = u;
      data[d + 2] = rand();

      const s = i * 4;
      seeds[s] = rand();
      seeds[s + 1] = rand();
      seeds[s + 2] = rand();
      seeds[s + 3] = rand();
    }
    const sleighData = buildSleighAttributes(PARTICLE_COUNT, rand);

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(data, 3));
    geometry.setAttribute('seed', new T.Float32BufferAttribute(seeds, 4));
    geometry.setAttribute('sleigh', new T.Float32BufferAttribute(sleighData, 4));
    return geometry;
  }

  const vertex = `
    attribute vec4 seed;
    attribute vec4 sleigh;
    uniform float time, build, spread, sleighMix, sleighProgress, sleighDive, density, widthScale, pixels;
    varying vec3 tint;
    varying float shine, flare;
    const float tau = 6.2831853;

    void main() {
      float kind = position.x, u = position.y, k = position.z;
      float phase = tau * seed.z + time * (0.55 + seed.y * 0.9);
      float pulse = pow(0.5 + 0.5 * cos(phase * 2.1), 4.0);
      float h = 1.0 - sqrt(1.0 - u);
      float theta = tau * seed.x + 0.14 * time;
      vec3 pt = vec3(0.0);
      float size = 3.0;
      flare = 0.0;
      shine = 0.0;

      if (kind < 5.0) {
        // Tiered starlight pine boughs (11 horizontal layered tiers).
        float tierPhase = fract(h * 11.0);
        float tierFlare = 0.68 + 0.42 * pow(1.0 - tierPhase, 1.35);
        float rim = pow(1.0 - tierPhase, 3.2);
        float baseR = pow(1.0 - h, 0.88) * 1.98 * tierFlare * (0.84 + 0.24 * seed.y);
        float yTree = -2.18 + 4.78 * h;

        float reveal = max(smoothstep(h - 0.06, h + 0.04, build), sleighMix);
        float wave = exp(-pow((build - h) * 13.0, 2.0)) * smoothstep(0.0, 0.08, build) * (1.0 - smoothstep(0.95, 1.0, build));
        float formSpin = (1.0 - reveal) * 1.8;
        float r = baseR * (1.0 - 0.22 * (1.0 - reveal)) + wave * 0.14;
        vec3 treePt = vec3(cos(theta + formSpin) * r, yTree + 0.025 * sin(phase + theta * 2.0), sin(theta + formSpin) * r);

        // Swirling midnight nebula dispersion during bloom.
        float t = smoothstep(seed.w * 0.16, 0.66 + 0.34 * k, spread);
        float a = theta + t * (1.35 + seed.y) + time * (0.06 + k * 0.12);
        float lat = 2.0 * fract(seed.z + seed.x * 13.12) - 1.0;
        float radius = pow(seed.y, 0.62) * sqrt(max(0.0, 1.0 - lat * lat));
        float drift = 1.0 + 0.09 * sin(phase + k * 9.0);
        vec3 nebula = vec3(4.95 * widthScale * radius * cos(a), lat * 2.85 + 0.15, 2.65 * radius * sin(a));
        nebula.y += 0.15 * sin(time + theta * 3.0);

        pt = mix(treePt, nebula * drift, t);
        pt.xz *= 1.0 + 0.16 * sin(t * 3.14159);

        vec3 starWhite = vec3(0.95, 0.98, 1.0);
        vec3 iceBlue = vec3(0.56, 0.78, 1.0);
        vec3 champagne = vec3(1.0, 0.86, 0.65);
        vec3 roseLilac = vec3(0.92, 0.74, 0.98);

        vec3 treeCol = mix(iceBlue, starWhite, smoothstep(0.2, 0.85, rim + seed.w * 0.45));
        if (seed.x > 0.78) treeCol = mix(treeCol, champagne, 0.85);
        else if (seed.x < 0.08) treeCol = mix(treeCol, roseLilac, 0.7);
        treeCol += vec3(0.22, 0.26, 0.34) * wave;

        vec3 nebulaCol = mix(iceBlue, starWhite, smoothstep(0.08, 0.82, k));
        nebulaCol = mix(nebulaCol, champagne, smoothstep(0.76, 0.96, seed.w));
        nebulaCol = mix(nebulaCol, roseLilac, smoothstep(0.92, 0.99, seed.z));
        tint = mix(treeCol, nebulaCol, t);

        flare = step(0.968, k);
        size = 2.4 + 4.8 * pow(seed.w, 2.6) + 2.2 * pulse + rim * 2.0 + wave * 4.5 + flare * 9.5;
        shine = (0.28 + 0.42 * k + 0.28 * rim + 0.42 * pulse + 0.65 * wave) * reveal * mix(0.92, 0.82, t);
      } else if (kind < 7.0) {
        // Dual helical starlight ribbons wrapping the silhouette.
        float ribbonIndex = kind - 5.0;
        float turn = h * tau * 6.5 + time * 0.26 + ribbonIndex * 3.1415926;
        float reveal = max(smoothstep(h - 0.05, h + 0.04, build), sleighMix);
        float wave = exp(-pow((build - h) * 14.0, 2.0)) * (1.0 - smoothstep(0.95, 1.0, build));
        float jitter = ribbonIndex < 0.5 ? 0.035 : 0.085;
        float r = (2.06 * pow(1.0 - h, 0.88) + 0.04) * (1.0 + spread * 0.85) + (seed.x - 0.5) * jitter;
        float yRibbon = -2.14 + 4.78 * h + (seed.y - 0.5) * jitter;
        vec3 ribbonPt = vec3(cos(turn) * r, yRibbon, sin(turn) * r);
        vec3 arcPt = vec3(
          cos(turn * 0.72 + time * 0.08) * (r * widthScale * 1.15),
          yRibbon * 0.92 + 0.25 * sin(turn + time * 0.5),
          sin(turn * 0.72 + time * 0.08) * r * 0.85
        );
        pt = mix(ribbonPt, arcPt, spread);
        tint = mix(vec3(0.76, 0.90, 1.0), vec3(1.0, 0.91, 0.72), ribbonIndex * 0.55 + k * 0.45);
        flare = step(0.94, k);
        size = (ribbonIndex < 0.5 ? 4.2 : 3.2 + 4.2 * seed.w) + flare * 8.5 + wave * 3.5;
        shine = (0.58 + 0.45 * pulse + 0.55 * wave) * reveal * mix(1.0, 0.62, spread);
      } else if (kind < 8.0) {
        // Concentric luminous floor ripple rings beneath the tree.
        float ringR = 0.45 + pow(u, 0.75) * 2.55;
        float ripple = pow(0.5 + 0.5 * sin(ringR * 11.0 - time * 1.25), 3.0);
        float angle = tau * seed.x + time * 0.06;
        float expandR = ringR * (1.0 + spread * 0.55) * mix(1.0, widthScale, spread);
        pt = vec3(cos(angle) * expandR, -2.28 + 0.04 * sin(ringR * 6.0 - time * 1.5), sin(angle) * expandR * 0.85);
        float floorReveal = smoothstep(0.0, 0.28, build);
        tint = mix(vec3(0.62, 0.83, 1.0), vec3(1.0, 0.90, 0.70), seed.y * 0.65);
        size = 2.6 + 3.6 * ripple + 2.0 * seed.w;
        shine = (0.12 + 0.56 * ripple) * (1.0 - 0.52 * u) * floorReveal * (1.0 - 0.58 * spread) * (1.0 - sleighMix);
      } else if (kind < 9.0) {
        // Ambient midnight sky starfield (always visible).
        float sx = (seed.x - 0.5) * 16.5 * max(0.75, widthScale);
        float sy = (seed.y - 0.45) * 9.5;
        float sz = -3.0 - k * 9.0;
        pt = vec3(sx, sy, sz);
        tint = mix(vec3(0.68, 0.84, 1.0), vec3(1.0, 0.95, 0.88), seed.w);
        flare = step(0.95, seed.z);
        size = 1.8 + 3.2 * pow(seed.w, 2.0) + pulse * 1.8 + flare * 6.0;
        shine = 0.22 + 0.48 * pulse;
      } else {
        // Periodic diagonal shooting stars across the upper dark sky.
        float meteorId = floor(k * 5.0);
        float tailPos = u;
        float cycle = mod(time + meteorId * 1.13, 5.5);
        float meteorOn = step(cycle, 0.95);
        float prog = clamp(cycle / 0.95, 0.0, 1.0);
        float startX = (fract(meteorId * 0.37) * 5.2 - 1.4) * max(0.8, widthScale);
        float startY = 2.2 + fract(meteorId * 0.61) * 1.4;
        float headX = startX - prog * 4.4 * max(0.8, widthScale);
        float headY = startY - prog * 2.1;
        float streakLen = 1.45;
        float px = headX + tailPos * streakLen * 0.90 + (seed.x - 0.5) * 0.03 * tailPos;
        float py = headY + tailPos * streakLen * 0.43 + (seed.y - 0.5) * 0.03 * tailPos;
        float pz = -4.2 - meteorId * 0.6;
        pt = vec3(px, py, pz);
        float headFade = (1.0 - tailPos) * (1.0 - tailPos);
        float env = sin(prog * 3.14159);
        tint = mix(vec3(0.64, 0.86, 1.0), vec3(1.0, 0.95, 0.82), headFade);
        flare = step(tailPos, 0.06);
        size = (2.0 + 5.8 * headFade) + flare * 8.0;
        shine = meteorOn * env * (0.14 + 0.92 * headFade);
      }

      // Morph tree/ribbon layers into Santa Claus + Sleigh + Leaping Reindeer when sleighMix > 0.
      if (kind < 7.0 && sleighMix > 0.001) {
        float sMix = smoothstep(seed.w * 0.14, 0.72 + 0.28 * k, sleighMix);
        float hScale = max(0.56, widthScale * 0.96);
        float role = sleigh.w;
        vec3 sPt = sleigh.xyz;

        if (role < 0.35) {
          // Animated sparkling stardust trail behind the sleigh runners
          float flow = fract(seed.z - time * 0.55);
          sPt.x = -1.60 - flow * 3.6;
          sPt.y += 0.09 * sin(flow * 8.0 + time * 4.0);
        } else {
          // Galloping reindeer leap & gentle sleigh suspension bob
          float deerZone = smoothstep(0.05, 0.65, sPt.x);
          sPt.y += 0.07 * sin(time * 1.8) + deerZone * 0.08 * sin(time * 6.5 - sPt.x * 2.1);
        }

        sPt.x *= hScale;
        sPt.y *= max(0.74, hScale);
        // Intro fly-by horizontal glide + curved arc + dive toward tree base
        sPt.x += sleighProgress * 3.8 * hScale;
        sPt.y += 0.35 * cos(sleighProgress * 1.5);
        vec3 diveTarget = vec3(0.0, -2.05, 0.0);
        sPt = mix(sPt, diveTarget + (sPt - diveTarget) * 0.22, sleighDive);

        // Gentle swirl offset during morph transition
        float morphSwirl = (1.0 - sMix) * sMix * 2.2;
        vec3 blended = mix(pt, sPt, sMix);
        blended.xz += vec2(cos(theta), sin(theta)) * morphSwirl * 0.45;
        pt = blended;

        // Sleigh color palette: brilliant white contours, icy blue body, warm champagne trim & trails, crimson/gold Santa accents
        vec3 sWhite = vec3(0.97, 0.99, 1.0);
        vec3 sBlue = vec3(0.68, 0.86, 1.0);
        vec3 sGold = vec3(1.0, 0.86, 0.56);
        vec3 sWarm = vec3(1.0, 0.68, 0.58);

        vec3 sCol = role > 0.8 ? sWhite : role > 0.4 ? sBlue : mix(sBlue, sGold, seed.y);
        // Warm gold on sleigh & reins region, crimson-gold sparkle on Santa coat & lead reindeer nose
        if (sleigh.x < -0.1 && sleigh.y < 0.08 && role > 0.75) {
          sCol = mix(sCol, sGold, 0.68);
        }
        if (sleigh.x > -1.45 && sleigh.x < -0.55 && sleigh.y > 0.25 && sleigh.y < 1.15) {
          sCol = mix(sCol, sWarm, 0.35);
        }
        if (sleigh.x > 2.38 && sleigh.y > 0.45 && sleigh.y < 0.72) {
          sCol = vec3(1.0, 0.48, 0.42);
        }

        tint = mix(tint, sCol, sMix);
        float trailAlpha = role < 0.35 ? (0.45 + 0.55 * pulse) * (1.0 - clamp((-sleigh.x - 1.65) / 3.6, 0.0, 0.85)) : 1.0;
        float sSize = (role > 0.8 ? 3.5 + 2.8 * seed.w : role > 0.4 ? 2.6 + 2.4 * seed.w : 2.1 + 3.4 * seed.w) + flare * 7.5;
        float sShine = (role > 0.8 ? 0.86 : role > 0.4 ? 0.42 : 0.62) * (0.72 + 0.35 * pulse) * trailAlpha;
        size = mix(size, sSize, sMix);
        shine = mix(shine, sShine, sMix);
      }

      vec4 view = modelViewMatrix * vec4(pt, 1.0);
      float depth = clamp(11.0 / max(1.0, -view.z), 0.55, 1.65);
      gl_Position = projectionMatrix * view;
      gl_PointSize = clamp(size * pixels * depth, 1.2, 42.0);
      shine *= density * (0.28 + 0.72 * smoothstep(0.55, 1.15, depth));
    }
  `;

  const fragment = `
    varying vec3 tint;
    varying float shine, flare;
    void main() {
      if (shine <= 0.002) discard;
      vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
      float d = length(p);
      if (d > 1.0) discard;
      float glow = exp(-d * d * 5.2) * 0.42;
      float bead = 1.0 - smoothstep(0.10, 0.42, d);
      float rays = exp(-min(p.x, p.y) * 24.0) * (1.0 - d) * flare;
      gl_FragColor = vec4(tint, min(1.0, shine * (glow + bead + rays)));
      #include <colorspace_fragment>
    }
  `;

  function glowTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.15, '#fff4dae6');
    grad.addColorStop(0.42, '#a7d0ff48');
    grad.addColorStop(1, '#ffffff00');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  }

  function starFlareTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const cx = 128;
    const cy = 128;

    const core = g.createRadialGradient(cx, cy, 0, cx, cy, 96);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.14, '#fff7dce8');
    core.addColorStop(0.38, '#ffe0a366');
    core.addColorStop(1, '#ffffff00');
    g.fillStyle = core;
    g.fillRect(0, 0, 256, 256);

    function drawSpike(angle, len, width, alpha) {
      g.save();
      g.translate(cx, cy);
      g.rotate(angle);
      const lg = g.createLinearGradient(-len, 0, len, 0);
      lg.addColorStop(0, 'rgba(255,255,255,0)');
      lg.addColorStop(0.5, `rgba(255,250,235,${alpha})`);
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg;
      g.beginPath();
      g.moveTo(-len, 0);
      g.lineTo(0, -width);
      g.lineTo(len, 0);
      g.lineTo(0, width);
      g.closePath();
      g.fill();
      g.restore();
    }

    drawSpike(0, 118, 7.5, 0.96);
    drawSpike(Math.PI / 2, 118, 7.5, 0.96);
    drawSpike(Math.PI / 4, 68, 4.2, 0.65);
    drawSpike(-Math.PI / 4, 68, 4.2, 0.65);

    const tex = new T.CanvasTexture(c);
    tex.colorSpace = 'srgb';
    return tex;
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function createMemoryCardTexture(src, label) {
    const c = document.createElement('canvas');
    c.width = 320;
    c.height = 250;
    const ctx = c.getContext('2d');
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = 'srgb';

    function paintCard(img) {
      ctx.clearRect(0, 0, 320, 250);
      ctx.save();
      roundedRectPath(ctx, 4, 4, 312, 242, 16);
      ctx.fillStyle = 'rgba(24, 23, 36, 0.92)';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(255, 226, 178, 0.9)';
      ctx.stroke();

      const fx = 12, fy = 12, fw = 296, fh = 196;
      ctx.save();
      roundedRectPath(ctx, fx, fy, fw, fh, 10);
      ctx.clip();
      if (img && img.naturalWidth) {
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const frameAspect = fw / fh;
        let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
        if (imgAspect > frameAspect) {
          sw = img.naturalHeight * frameAspect;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / frameAspect;
          sy = (img.naturalHeight - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, fx, fy, fw, fh);
      } else {
        const bg = ctx.createLinearGradient(0, fy, 0, fy + fh);
        bg.addColorStop(0, '#182b4d');
        bg.addColorStop(1, '#0e182e');
        ctx.fillStyle = bg;
        ctx.fillRect(fx, fy, fw, fh);
      }
      ctx.restore();

      ctx.fillStyle = '#f8ebd4';
      ctx.font = '600 18px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label || '', 160, 227);
      ctx.restore();
      tex.needsUpdate = true;
    }

    paintCard(null);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => paintCard(img);
    img.src = src;

    return tex;
  }

  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return null;

  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new T.Scene();
  const group = new T.Group();
  scene.add(group);

  const uniforms = {
    time: { value: 0 },
    build: { value: 0 },
    spread: { value: 0 },
    sleighMix: { value: 0 },
    sleighProgress: { value: 0 },
    sleighDive: { value: 0 },
    density: { value: 1 },
    widthScale: { value: 1 },
    pixels: { value: 1 },
  };

  const starGeo = starfield();
  const starMat = new T.ShaderMaterial({
    uniforms,
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    toneMapped: false,
  });
  const snow = new T.Points(starGeo, starMat);
  snow.frustumCulled = false;
  snow.renderOrder = 1;
  group.add(snow);

  const glowTex = glowTexture();
  const flareTex = starFlareTexture();

  const haloMat = new T.SpriteMaterial({
    map: glowTex,
    color: '#ffd99e',
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    opacity: 0,
  });
  const halo = new T.Sprite(haloMat);
  halo.position.set(0, 2.72, 0);
  halo.renderOrder = 2;

  const apexMat = new T.SpriteMaterial({
    map: flareTex,
    color: '#fffdf5',
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    toneMapped: false,
    opacity: 0,
  });
  const apex = new T.Sprite(apexMat);
  apex.position.copy(halo.position);
  apex.renderOrder = 3;
  group.add(halo, apex);

  const cardGeometry = new T.PlaneGeometry(1.18, 0.92);
  const cardSpecs = [
    { x: -1.95, y: 1.46, z: 0.75, roll: -0.07 },
    { x: 0.02, y: 2.02, z: -0.35, roll: 0.03 },
    { x: 1.95, y: 1.44, z: 0.65, roll: 0.06 },
    { x: -2.28, y: 0.02, z: -0.25, roll: 0.05 },
    { x: 2.28, y: 0.00, z: -0.15, roll: -0.05 },
    { x: -1.96, y: -1.16, z: 0.85, roll: -0.04 },
    { x: 0.0, y: -1.86, z: 1.15, roll: 0.02 },
    { x: 1.96, y: -1.14, z: 0.78, roll: 0.05 },
  ];

  const cards = memories.slice(0, cardSpecs.length).map((item, idx) => {
    const tex = createMemoryCardTexture(item.src, item.label);
    const mat = new T.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
      side: 2,
    });
    const mesh = new T.Mesh(cardGeometry, mat);
    mesh.visible = false;
    mesh.renderOrder = 4;
    group.add(mesh);
    return { mesh, mat, tex, spec: cardSpecs[idx], index: idx };
  });

  const camera = new T.PerspectiveCamera(37.2, 1, 0.1, 90);

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function draw(
    time,
    {
      build = 1,
      spread = 0,
      sleighMix = 0,
      sleighProgress = 0,
      sleighDive = 0,
      orbitX = 0,
      orbitY = 0,
      starFlare = 0,
    } = {}
  ) {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    const compact = canvas.clientWidth < 540;
    const widthScale = Math.min(1, camera.aspect * 0.66);

    const baseAngle = 0.24 * (1.0 - sleighMix) + 0.07 * Math.sin(time * 0.24) + orbitX;
    const camY = T.MathUtils.clamp(1.65 - 0.55 * sleighMix + orbitY * 1.4, -0.4, 3.6);
    camera.position.set(Math.sin(baseAngle) * 11.34, camY, Math.cos(baseAngle) * 11.34);
    camera.lookAt(0, 0.1, 0);

    uniforms.time.value = time;
    uniforms.build.value = build;
    uniforms.spread.value = spread;
    uniforms.sleighMix.value = sleighMix;
    uniforms.sleighProgress.value = sleighProgress;
    uniforms.sleighDive.value = sleighDive;
    uniforms.widthScale.value = widthScale;
    uniforms.density.value = compact ? 1.28 : 1.0;
    uniforms.pixels.value = (height / 640) * (compact ? 1.12 : 1.0);
    starGeo.setDrawRange(0, compact ? MOBILE_COUNT : PARTICLE_COUNT);

    const starShow = smoothstep(0.84, 1.0, build) * (1.0 - 0.72 * spread) * (1.0 - sleighMix);
    const twinkle = 1.0 + 0.14 * Math.sin(time * 3.1) + 0.06 * Math.cos(time * 5.7);
    const flareBoost = 1.0 + starFlare * 0.9;
    haloMat.opacity = Math.min(1.0, starShow * (0.78 + starFlare * 0.22));
    apexMat.opacity = Math.min(1.0, starShow * 0.98);
    halo.scale.setScalar(1.65 * twinkle * flareBoost * (0.4 + 0.6 * starShow));
    apex.scale.setScalar(1.38 * twinkle * (1.0 + starFlare * 1.05) * (0.4 + 0.6 * starShow));
    apexMat.rotation = time * 0.22 + starFlare * 1.2;
    halo.visible = starShow > 0.01;
    apex.visible = starShow > 0.01;

    const cardScaleFactor = compact ? 0.76 : 1.0;
    const effectiveSpread = spread * (1.0 - sleighMix);
    for (const card of cards) {
      const stagger = card.index * 0.045;
      const t = smoothstep(stagger, 0.65 + stagger, effectiveSpread);
      if (t <= 0.01) {
        card.mesh.visible = false;
        continue;
      }
      card.mesh.visible = true;
      const { x, y, z, roll } = card.spec;
      const bob = Math.sin(time * 0.95 + card.index * 1.3) * 0.065;
      const swirl = (1.0 - t) * 1.25;
      const tx = x * widthScale * t;
      const ty = y * t + bob;
      const tz = z * t;
      card.mesh.position.set(
        tx * Math.cos(swirl) - tz * Math.sin(swirl),
        ty,
        tx * Math.sin(swirl) + tz * Math.cos(swirl)
      );
      card.mesh.quaternion.copy(camera.quaternion);
      card.mesh.rotateZ(roll + Math.sin(time * 0.6 + card.index) * 0.025);
      card.mesh.scale.setScalar((0.18 + 0.82 * t) * cardScaleFactor);
      card.mat.opacity = t * 0.96;
    }

    renderer.render(scene, camera);
  }

  function dispose() {
    starGeo.dispose();
    starMat.dispose();
    glowTex.dispose();
    flareTex.dispose();
    haloMat.dispose();
    apexMat.dispose();
    cardGeometry.dispose();
    for (const card of cards) {
      card.tex.dispose();
      card.mat.dispose();
    }
    renderer.dispose();
  }

  return { draw, dispose };
}
