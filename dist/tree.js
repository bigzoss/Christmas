function createTreeEnding(onStar) {
  const ending = document.querySelector('#tree-ending');
  const button = document.querySelector('#light-tree');
  const art = document.querySelector('#winter-fir');
  const canvas = document.querySelector('#tree-strand');
  const ctx = canvas.getContext('2d');
  const invitation = document.querySelector('#tree-invitation');
  const salute = document.querySelector('#winter-salute');
  const lines = document.querySelector('#winter-lines');
  const signature = document.querySelector('#winter-signature');
  const recipient = document.querySelector('#recipient');
  const sender = document.querySelector('#sender');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const names = new URLSearchParams(location.search);
  recipient.value = (names.get('to') || '').trim().slice(0, 20);
  sender.value = (names.get('from') || '').trim().slice(0, 20);
  let frame, letterTimer, drawParticles;
  let requestedWhileLoading = false;

  // Coordinates use a 1000-unit square registered to the painted tree.
  // Hide the back of each loop as the strand passes behind the branches.
  const wire = [];
  const bulbs = [];
  let distance = 0;
  for (let i = 0; i <= 600; i++) {
    const t = i / 600;
    const angle = t * Math.PI * 9 - .48;
    const radius = 333 * Math.pow(1 - t, .89);
    const depth = Math.cos(angle);
    const point = {
      x: 498 + Math.sin(angle) * radius,
      y: 824 - 715 * t + depth * (30 - 25 * t) + 3 * Math.sin(angle * 3) * (1 - t),
      front: depth > -.12, t
    };
    const last = wire[i - 1];
    if (last) distance += Math.hypot(point.x - last.x, point.y - last.y);
    if (!i || (distance >= 36 && point.front)) {
      bulbs.push(point);
      distance = 0;
    }
    wire.push(point);
  }

  // Stamp the same soft pool of amber onto the nearby needles for each bulb.
  const lamp = document.createElement('canvas');
  lamp.width = lamp.height = 100;
  const brush = lamp.getContext('2d');
  if (brush) {
    const glow = brush.createRadialGradient(50, 50, 0, 50, 50, 50);
    for (const [stop, color] of [[0, '#fffde4'], [.065, '#fff9d4'], [.11, '#ffca64'], [.25, '#ffb54e70'], [.58, '#ffa23f26'], [1, '#ffa23f00']]) {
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

  function paint(progress) {
    if (!ctx) return;
    ctx.clearRect(0, 0, 1000, 1000);

    strokeWire(1, '#b19a642b', 1.4);
    strokeWire(progress, '#edb76eaa', 1.7);
    ctx.globalAlpha = 1;

    for (const bulb of bulbs) {
      if (bulb.t > progress) break;
      const size = (bulb.t === 0 ? 97 : 68) * (1 - .28 * bulb.t);
      ctx.drawImage(lamp, bulb.x - size / 2, bulb.y - size / 2, size, size);
    }
  }

  function preload() {
    if (!art.hasAttribute('src')) art.src = 'assets/winter-fir.webp';
  }

  function enter(focus = false) {
    preload();
    ending.hidden = false;
    ending.dataset.phase = 'loading';
    ending.classList.remove('particle-tree');
    requestedWhileLoading = false;
    salute.textContent = '';
    lines.hidden = true;
    invitation.hidden = false;
    invitation.textContent = '最后这盏灯，留给你来开。';
    button.setAttribute('aria-disabled', 'false');
    button.setAttribute('aria-label', '点亮圣诞树');
    if (art.complete && art.naturalWidth) ready();
    else if (art.complete) showImageError();
    if (focus) button.focus({preventScroll: true});
  }

  function leave() {
    cancelAnimationFrame(frame);
    drag = null;
    clearTimeout(letterTimer);
    ending.hidden = true;
    requestedWhileLoading = false;
  }

  function ready() {
    if (ending.hidden || ending.dataset.phase !== 'loading') return;
    ending.dataset.phase = 'waiting';
    paint(0);
    if (requestedWhileLoading) light();
  }

  function showImageError() {
    if (ending.hidden) return;
    ending.dataset.phase = 'error';
    requestedWhileLoading = false;
    invitation.textContent = '树还没展开，轻点再试一次。';
    button.setAttribute('aria-label', '重新加载圣诞树');
  }
  art.addEventListener('load', ready);
  art.addEventListener('error', showImageError);

  function crown() {
    paint(1);
    ending.dataset.phase = 'lit';
    button.setAttribute('aria-label', '已点亮的圣诞树');
    invitation.hidden = true;
    onStar();
    salute.textContent = '圣诞快乐呀，' + (recipient.value.trim() || '小土豆') + '。';
    signature.textContent = '—— ' + (sender.value.trim() || '另一只小土豆');
    if (reduced.matches) lines.hidden = false;
    else letterTimer = setTimeout(() => { lines.hidden = false; }, 520);
    if (!ctx) return;
    try {
      drawParticles ??= createTreeParticles(art, bulbs, lamp);
    } catch {
      return;
    }
    if (!drawParticles) return;

    ending.classList.add('particle-tree');
    button.setAttribute('aria-disabled', 'false');
    button.setAttribute('aria-label', '粒子圣诞树，左右方向键旋转，回车散开，星号键点亮星星');
    invitation.hidden = false;
    invitation.textContent = reduced.matches ? '左右拖动，转一转圣诞树' : '拖动旋转 · 点树身散开 · 轻点树顶星';
    yaw = 0;
    startTime = performance.now();
    flareTime = startTime;
    scatterTime = -Infinity;
    render(startTime);
  }

  let yaw = 0, startTime, last = 0, scatterTime, flareTime, drag, moved;
  const active = () => !ending.hidden && ending.classList.contains('particle-tree');
  function render(now) {
    if (!active()) return;
    cancelAnimationFrame(frame);
    const motion = !reduced.matches;
    if (!motion || now - last >= (drag || now - scatterTime < 1600 ? 24 : 48)) {
      last = now;
      const elapsed = motion ? Math.max(0, now - startTime) / 1000 : 4;
      const scatter = motion ? Math.sin(Math.PI * Math.min(1, (now - scatterTime) / 1550)) : 0;
      ctx.clearRect(0, 0, 1000, 1000);
      drawParticles(ctx, elapsed, motion, yaw, scatter, motion ? (now - flareTime) / 1300 : 1);
    }
    if (motion) frame = requestAnimationFrame(render);
  }
  button.addEventListener('pointerdown', e => {
    moved = false;
    if (!active() || !e.isPrimary) return;
    drag = {id: e.pointerId, x: e.clientX, yaw};
    button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) moved = true;
    if (moved) {
      yaw = drag.yaw + dx * 5 / button.offsetWidth;
      render(performance.now());
    }
  });
  button.addEventListener('lostpointercapture', () => { drag = null; });
  function sparkle(star) {
    if (star) {
      flareTime = performance.now();
      onStar();
    } else scatterTime = performance.now();
    if (reduced.matches) yaw += .35;
    render(performance.now());
  }
  button.addEventListener('keydown', e => {
    if (!active()) return;
    if (e.key === '*') sparkle(true);
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      yaw += e.key === 'ArrowLeft' ? -.25 : .25;
      render(performance.now());
    }
  });
  reduced.addEventListener('change', () => render(performance.now()));

  function light() {
    ending.dataset.phase = 'lighting';
    button.setAttribute('aria-disabled', 'true');
    const start = performance.now();
    function advance(now) {
      const progress = Math.min(1, (now - start) / 2000);
      if (reduced.matches || progress >= 1) crown();
      else {
        paint(progress);
        frame = requestAnimationFrame(advance);
      }
    }
    advance(start);
  }

  button.addEventListener('click', e => {
    if (active()) {
      if (e.detail && moved) return;
      const rect = button.getBoundingClientRect();
      sparkle(e.detail && e.clientY < rect.top + rect.height * .18 && Math.abs(e.clientX - rect.left - rect.width / 2) < rect.width * .13);
      return;
    }
    if (ending.dataset.phase === 'waiting') light();
    else if (ending.dataset.phase === 'loading') requestedWhileLoading = true;
    else if (ending.dataset.phase === 'error') {
      art.removeAttribute('src');
      enter();
      if (ending.dataset.phase === 'waiting') light();
      else requestedWhileLoading = true;
    }
  });
  return {enter, leave, preload};
}
