import { createTreeEnding } from './tree.js?v=12';

const pictures = {
  cover: ['cover.webp', '雪夜的路灯下，两人裹着围巾，站在一辆薄荷绿单车旁。'],
  windReady: ['wind-ready.webp', '女生把脸缩进围巾，风吹动垂在身侧的围巾。'],
  wind: ['wind-gust.webp', '风掀开女生的齐刘海，她挑着眉看向身旁的男生。'],
  kiss: ['kiss.webp', '男生低下头，轻轻亲了一下女生的额头。'],
  fall: ['fall.webp', '单车倒在雪地上，女生坐在一小团雪里。'],
  home: ['home.webp', '男生骑车载着女生，向雪夜里亮着灯的房子驶去。'],
  lean: ['lean.webp', '女生踮起脚，朝男生凑近。'],
  empty: ['empty-road.webp', '路灯照着空荡荡的雪地。'],
  reply: ['kiss-reply.webp', '女生踮起脚亲了男生一下，他惊讶地睁大了眼。'],
  pedal: ['pedal.webp', '女生踩着单车往前冲，奶油色围巾在身后飞扬。'],
  scooter: ['scooter.webp', '两个人挤到一辆薄荷绿小电驴上。'],
  doorstep: ['doorstep.webp', '两人并肩走向暖黄色的家门，单车停在雪地里的木栅栏旁。'],
  wheelie: ['wheelie.webp', '单车前轮猛地翘起来，两个人吓了一跳。'],
  basket: ['basket.webp', '女生坐进单车前面的藤编车篮。'],
  spill: ['spill.webp', '前车篮掉进雪地，女生坐在旁边。'],
  ticket: ['ticket.webp', '小电驴旁，一名交警递给两人一张罚单。'],
};

const scenes = {
  cover: {
    title: '两个小土豆，<br><em>蹬回家了</em>',
    copy: '<p>路灯底下，两个人冻得直跺脚。<br>她往他身边挪了半步，他也挪了半步。</p>',
    pic: 'cover',
    caption: '平安夜限定故事',
    chapter: 'cover',
    label: 'December 24th',
    branch: '主线',
    step: 1,
    total: 9,
    prev: null,
    actions: [['翻开漫画', 'wind']],
    preload: ['windReady'],
  },
  wind: {
    title: '风<em>来了。</em>',
    copy: '<p>她的刘海垂到了眼睛上。他把手从兜里抽出来，刚要替她拨一拨……</p>',
    pic: 'windReady',
    caption: '路灯下',
    chapter: 'wind',
    label: '第一幕',
    branch: '主线',
    step: 2,
    total: 9,
    prev: 'cover',
    actions: [['风再大点', 'gust']],
    clip: 'wind',
    preload: ['wind'],
  },
  gust: {
    title: '刘海<em>起飞。</em>',
    copy: '<p>她的脸一下子全露出来了。他那两根手指，还悬在半空。</p>',
    pic: 'wind',
    caption: '路灯下',
    chapter: 'wind',
    label: '第一幕',
    branch: '主线',
    step: 3,
    total: 9,
    prev: 'wind',
    actions: [['看他干嘛', 'kiss']],
    dialogue: '这下不用扒拉了。',
    preload: ['kiss'],
  },
  kiss: {
    title: '吧唧<em>一口。</em>',
    copy: '<p>他低头亲了亲她的额头，亲完就把鼻尖缩回围巾里。</p>' + speech('她', '咋那么墨迹。'),
    pic: 'kiss',
    caption: '路灯下',
    chapter: 'kiss',
    label: '第二幕',
    branch: '主线',
    step: 4,
    total: 9,
    prev: 'gust',
    actions: [['亲回去', 'reply']],
    clip: 'kiss',
    preload: ['reply'],
    fallbackPreload: ['lean'],
  },
  reply: {
    title: '这回，<em>换她。</em>',
    copy: '<p>她踮起脚，也亲了他一下。等他想起该说点什么，她已经跨上了单车。</p>',
    pic: 'reply',
    caption: '路灯下',
    chapter: 'kiss',
    label: '第二幕',
    branch: '主线',
    step: 5,
    total: 9,
    prev: 'kiss',
    actions: [['追上去看看', 'pedal']],
    impact: '吧唧！',
    preload: ['pedal'],
  },
  pedal: {
    title: '我先<em>走啦！</em>',
    copy: '<p>围巾往后一甩，雪地里多了一道歪歪扭扭的车辙。</p>',
    pic: 'pedal',
    caption: '雪路上',
    chapter: 'pedal',
    label: '第三幕',
    branch: '主线',
    step: 6,
    total: 9,
    prev: 'reply',
    actions: [['再蹬一下', 'fall']],
    clip: 'fall',
    preload: ['fall'],
    fallbackPreload: ['empty'],
  },
  fall: {
    title: '<em>哎哟。</em>',
    copy: '<p>他追上来的时候，车轮还在转。她坐在雪里，想起一件事。</p>' + speech('她', '坏了，我两三年没骑了。'),
    pic: 'fall',
    caption: '雪路上',
    chapter: 'pedal',
    label: '第三幕',
    branch: '主线',
    step: 7,
    total: 9,
    prev: 'pedal',
    actions: [['你载我。', 'home'], ['我还能骑！', 'wheelie']],
    impact: '噗！',
    preload: ['home', 'wheelie'],
  },
  home: {
    title: '走，<em>回家。</em>',
    copy: speech('他', '上来，这回我骑。') + '<p>她坐上后座，把手揣进他的外套口袋。他等她坐稳，才轻轻蹬了第一下。</p>',
    pic: 'home',
    caption: '回家的路上',
    chapter: 'home',
    label: '第四幕',
    branch: '主线',
    step: 8,
    total: 9,
    prev: 'fall',
    actions: [['骑到门口', 'doorstep']],
    preload: ['doorstep'],
  },
  doorstep: {
    title: '到<em>门口啦。</em>',
    copy: '<p>他把车靠在栅栏边。她跺了跺脚，又替他拍掉肩上最后一点雪。</p>',
    pic: 'doorstep',
    caption: '家门口',
    chapter: 'home',
    label: '第四幕',
    branch: '主线',
    step: 9,
    total: 9,
    prev: 'home',
    actions: [['点亮窗灯', 'tree']],
    showWindowButton: true,
    preloadTree: true,
  },
  tree: { chapter: 'home' },
  wheelie: {
    title: '前轮<em>先走了。</em>',
    copy: '<p>那个「骑」字还没落地，前轮已经翘上了天。两个人赶紧伸脚撑住。</p>',
    pic: 'wheelie',
    caption: '雪路上',
    chapter: 'pedal',
    label: '番外 1 / 5',
    branch: '番外',
    step: 1,
    total: 5,
    prev: 'fall',
    actions: [['试试前车篮', 'basket']],
    preload: ['basket'],
  },
  basket: {
    title: '先<em>坐一下。</em>',
    copy: '<p>她把围巾往前车篮里一垫，坐了进去。</p>' + speech('他', '你先别动，我看看这篮子牢不牢。'),
    pic: 'basket',
    caption: '前车篮里',
    chapter: 'pedal',
    label: '番外 2 / 5',
    branch: '番外',
    step: 2,
    total: 5,
    prev: 'wheelie',
    actions: [['扶一下车篮', 'spill']],
    preload: ['spill'],
  },
  spill: {
    title: '<em>咣当。</em>',
    copy: '<p>篮子先落地。她慢了半拍，正好坐在它旁边。</p>' + speech('她', '要不咱们扫个小电驴挤一挤？'),
    pic: 'spill',
    caption: '车篮旁边',
    chapter: 'pedal',
    label: '番外 3 / 5',
    branch: '番外',
    step: 3,
    total: 5,
    prev: 'basket',
    actions: [['扫一辆', 'scooter']],
    preload: ['scooter'],
  },
  scooter: {
    title: '挤一挤，<em>能坐。</em>',
    copy: '<p>一个车座，两个小土豆。刚拐过街角，就有人朝他们招了招手。</p>',
    pic: 'scooter',
    caption: '街角',
    chapter: 'pedal',
    label: '番外 4 / 5',
    branch: '番外',
    step: 4,
    total: 5,
    prev: 'spill',
    actions: [['看看是谁', 'ticket']],
    preload: ['ticket'],
  },
  ticket: {
    title: '<em>五十块。</em>',
    copy: '<p>交警递过罚单。他把纸折了两折，揣进兜里。</p>' + speech('她', '咱俩的圣诞礼物？') + speech('他', '嗯。一人二十五。'),
    pic: 'ticket',
    caption: '街角',
    chapter: 'pedal',
    label: '番外 5 / 5',
    branch: '番外',
    step: 5,
    total: 5,
    prev: 'scooter',
    actions: [['还是骑单车回家', 'home'], ['重看番外', 'wheelie']],
    motion: 'ticket',
    showFare: true,
    preload: ['home'],
  },
};

function speech(speaker, words) {
  const roleClass = speaker === '她' ? 'speaker-her' : 'speaker-him';
  return `<p class="line"><span class="speaker ${roleClass}">${speaker}</span><q>${words}</q></p>`;
}

const title = document.querySelector('#title');
const copy = document.querySelector('#story-copy');
const actions = document.querySelector('#actions');
const status = document.querySelector('#status');
const stage = document.querySelector('#stage');
const art = document.querySelector('#art');
const fare = document.querySelector('#fare');
const windowButton = document.querySelector('#window-button');
const coverArt = document.querySelector('#cover-art');
const impact = document.querySelector('#impact');
const dialogue = document.querySelector('#dialogue');
const branchHint = document.querySelector('#branch-hint');
const progressFill = document.querySelector('#progress-fill');
const sceneProgress = document.querySelector('#scene-progress');
const stageCue = document.querySelector('#stage-cue');
const stageSparkles = document.querySelector('#stage-sparkles');
const fontSizeBtn = document.querySelector('#font-size-button');
const sfxBtn = document.querySelector('#sfx-button');
const spread = document.querySelector('.spread');
const chaptersNav = document.querySelector('.chapters');
const readingTip = document.querySelector('.reading-tip');
const footerEl = document.querySelector('footer');
const panelVideo = document.querySelector('#panel-video');
const chapters = [...document.querySelectorAll('.chapters button')];
const snow = document.querySelector('.snow');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let current = 'cover';
let sequence = 0;
let playing = false;
let cancelVideo;
let suppressStageClickUntil = 0;
const motionClips = { gust: 'wind', reply: 'kiss', fall: 'fall' };
const warmedUrls = new Set();

// Persist visited scenes & reading preferences
const visitedScenes = new Set(['cover']);
try {
  const saved = JSON.parse(sessionStorage.getItem('potato_visited') || '[]');
  if (Array.isArray(saved)) {
    for (const s of saved) if (Object.hasOwn(scenes, s)) visitedScenes.add(s);
  }
} catch {}

let sfxEnabled = true;
try {
  if (localStorage.getItem('potato_sfx') === 'off') sfxEnabled = false;
  if (localStorage.getItem('potato_text_size') === 'large') {
    document.documentElement.dataset.textSize = 'large';
  }
} catch {}

function updateFontSizeUi() {
  if (!fontSizeBtn) return;
  const isLarge = document.documentElement.dataset.textSize === 'large';
  fontSizeBtn.setAttribute('aria-pressed', String(isLarge));
  fontSizeBtn.textContent = isLarge ? '标准字' : '大字';
}
updateFontSizeUi();

fontSizeBtn?.addEventListener('click', () => {
  const nextLarge = document.documentElement.dataset.textSize !== 'large';
  document.documentElement.dataset.textSize = nextLarge ? 'large' : '';
  try { localStorage.setItem('potato_text_size', nextLarge ? 'large' : 'normal'); } catch {}
  updateFontSizeUi();
});

const sound = document.querySelector('#sound-button');
const songPlayer = document.querySelector('#song-player');
const musicError = document.querySelector('#music-error');
let audio;
let volume;

function ensureAudio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  try {
    if (!audio) {
      audio = new Ctx();
      volume = audio.createGain();
      volume.gain.value = 0.14;
      volume.connect(audio.destination);
    }
    if (audio.state === 'suspended') {
      audio.resume().catch(() => {});
    }
    return audio;
  } catch {
    return null;
  }
}

function playUiChime(kind = 'turn') {
  if (!sfxEnabled) return;
  const ctx = ensureAudio();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const notes = kind === 'sparkle' ? [1046.5, 1318.5] : [783.99, 987.77];
  notes.forEach((freq, idx) => {
    const t0 = now + idx * 0.045;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(0.11, t0 + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
    osc.connect(env).connect(volume);
    osc.start(t0);
    osc.stop(t0 + 0.25);
  });
}

function updateSfxUi() {
  if (!sfxBtn) return;
  sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
}
updateSfxUi();

sfxBtn?.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  try { localStorage.setItem('potato_sfx', sfxEnabled ? 'on' : 'off'); } catch {}
  updateSfxUi();
  if (sfxEnabled) playUiChime('sparkle');
});

function ringTreeBell() {
  if (!sfxEnabled) return;
  const ctx = ensureAudio();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  for (const [frequency, strength] of [[1318.51, 0.42], [2637.02, 0.12], [3949, 0.04]]) {
    const tone = ctx.createOscillator();
    const envelope = ctx.createGain();
    tone.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(strength, now + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
    tone.connect(envelope).connect(volume);
    tone.start(now);
    tone.stop(now + 1.26);
  }
}

const treeEnding = createTreeEnding({
  onStar: ringTreeBell,
  onReplay: () => show('cover', { historyMode: 'push' }),
  ensureAudio,
});

function preloadPictureList(names) {
  for (const name of names || []) {
    if (!pictures[name]) continue;
    const url = 'assets/' + pictures[name][0];
    if (warmedUrls.has(url)) continue;
    warmedUrls.add(url);
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = url;
  }
}

function warmPictures(sceneKey) {
  const scene = scenes[sceneKey];
  if (!scene) return;
  preloadPictureList(scene.preload);
  if (reducedMotion.matches && scene.fallbackPreload) {
    preloadPictureList(scene.fallbackPreload);
  }
}

function setPicture(name) {
  const [file, alt] = pictures[name];
  art.alt = alt;
  const url = new URL('assets/' + file, document.baseURI).href;
  if (art.src !== url) art.src = url;
}

function cueClip(name) {
  const url = new URL('assets/clip-' + name + '.mp4', document.baseURI).href;
  if (panelVideo.src !== url) {
    panelVideo.preload = 'auto';
    panelVideo.src = url;
  }
}

function stopClip() {
  cancelVideo?.();
  panelVideo.pause();
  panelVideo.hidden = true;
  stage.dataset.clip = '';
}

function playClip(name) {
  stopClip();
  cueClip(name);
  if (name === 'wind' && panelVideo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
    return Promise.resolve(false);
  }
  if (panelVideo.readyState) panelVideo.currentTime = 0;
  panelVideo.hidden = false;

  return new Promise((resolve) => {
    const listeners = new AbortController();
    const options = { once: true, signal: listeners.signal };
    let timer = setTimeout(() => finish(false), name === 'wind' ? 140 : 380);

    function finish(completed) {
      if (listeners.signal.aborted) return;
      clearTimeout(timer);
      listeners.abort();
      cancelVideo = undefined;
      if (!completed) stopClip();
      resolve(completed);
    }

    cancelVideo = () => finish(false);
    panelVideo.addEventListener('playing', () => {
      stage.dataset.clip = name;
      clearTimeout(timer);
      timer = setTimeout(() => finish(false), 2700);
    }, options);
    panelVideo.addEventListener('ended', () => finish(true), options);
    panelVideo.addEventListener('error', () => finish(false), options);
    panelVideo.play().catch(cancelVideo);
  });
}

function setImpact(text = '') {
  impact.textContent = text;
  impact.hidden = !text;
}

function setDialogue(text = '') {
  dialogue.textContent = text;
  dialogue.hidden = !text;
}

function recordVisited(sceneKey) {
  visitedScenes.add(sceneKey);
  try {
    sessionStorage.setItem('potato_visited', JSON.stringify([...visitedScenes]));
  } catch {}
}

function updateBranchHint(sceneKey) {
  if (!branchHint) return;
  if (sceneKey !== 'doorstep') {
    branchHint.hidden = true;
    return;
  }
  branchHint.hidden = false;
  if (visitedScenes.has('ticket')) {
    branchHint.innerHTML = '<span>✨ 已解锁全部 15 幕主线与番外故事！</span>';
  } else {
    branchHint.innerHTML =
      '<span>还有 5 幕搞笑番外（前车篮 &amp; 小电驴罚单）没看过喔！</span>' +
      '<button type="button" data-to="wheelie">去看看番外 ›</button>';
  }
}

function spawnSparkles(clientX, clientY) {
  if (!stageSparkles || reducedMotion.matches) return;
  const rect = stage.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement('span');
    dot.className = 'sparkle-dot';
    const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.45;
    const dist = 16 + Math.random() * 28;
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    dot.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    dot.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
    stageSparkles.append(dot);
    setTimeout(() => dot.remove(), 600);
  }
}

function syncHistory(next, mode) {
  if (mode === 'none') return;
  const targetUrl = next === 'tree'
    ? location.pathname + location.search + '#tree'
    : location.pathname + location.search;
  const state = { scene: next };
  if (mode === 'push') {
    if (history.state?.scene !== next) {
      history.pushState(state, '', targetUrl);
    }
  } else if (mode === 'replace') {
    history.replaceState(state, '', targetUrl);
  }
}

function show(next, { keyboard = false, keepControl = false, finish = false, historyMode = 'push' } = {}) {
  if (!Object.hasOwn(scenes, next)) return;
  const previous = scenes[current];
  const scene = scenes[next];
  const sameChapter = previous.chapter === scene.chapter;
  ++sequence;
  playing = false;
  if (!finish) stopClip();
  current = next;
  recordVisited(next);
  syncHistory(next, historyMode);

  const atTree = next === 'tree';
  document.body.dataset.scene = next;
  document.body.classList.toggle('at-tree', atTree);
  if (spread) spread.hidden = atTree;
  if (chaptersNav) chaptersNav.hidden = atTree;
  if (readingTip) readingTip.hidden = atTree;
  if (footerEl) footerEl.hidden = atTree;

  if (atTree) {
    stopClip();
    treeEnding.enter(keyboard);
    window.scrollTo(0, 0);
    return;
  }

  treeEnding.leave();
  if (scene.preloadTree) treeEnding.preload();
  updateBranchHint(next);

  title.innerHTML = scene.title;
  copy.innerHTML = scene.copy;
  if (!reducedMotion.matches) {
    copy.classList.remove('fade-in');
    requestAnimationFrame(() => copy.classList.add('fade-in'));
  }
  status.textContent = '';
  document.querySelector('#kicker').textContent = scene.label;
  document.querySelector('#caption').textContent = scene.caption;
  if (sceneProgress && scene.step) {
    sceneProgress.textContent = `${scene.branch} ${scene.step} / ${scene.total}`;
  }
  if (progressFill && scene.step) {
    progressFill.style.width = ((scene.step / scene.total) * 100).toFixed(1) + '%';
  }

  stage.classList.remove('turn');
  stage.dataset.scene = next;
  stage.dataset.motion = scene.motion || '';
  const canClickAdvance = scene.actions.length === 1 && next !== 'cover' && next !== 'doorstep';
  stage.classList.toggle('can-advance', canClickAdvance);
  if (stageCue) stageCue.hidden = !canClickAdvance;

  setPicture(scene.pic);
  setImpact(finish && scene.impact ? scene.impact : '');
  setDialogue(scene.dialogue || '');
  fare.hidden = !scene.showFare;
  windowButton.hidden = !scene.showWindowButton;
  coverArt.hidden = next !== 'cover';
  warmPictures(next);
  if (scene.clip && !reducedMotion.matches) cueClip(scene.clip);
  if (!finish) requestAnimationFrame(() => stage.classList.add('turn'));

  const buttons = scene.actions.map(([label, to], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = index === 0 ? 'button primary' : 'button secondary';
    button.textContent = label;
    button.dataset.to = to;
    return button;
  });
  if (scene.prev) {
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'button prev-btn';
    backBtn.textContent = '← 上一幕';
    backBtn.dataset.to = scene.prev;
    backBtn.dataset.nav = 'back';
    buttons.push(backBtn);
  }
  actions.replaceChildren(...buttons);

  const chapterIdx = chapters.findIndex((b) => b.dataset.to === scene.chapter);
  if (chapterIdx >= 0) chaptersNav?.style.setProperty('--step', String(chapterIdx));

  const visitedChapters = new Set([...visitedScenes].map((k) => scenes[k]?.chapter));
  for (const button of chapters) {
    const ch = button.dataset.to;
    if (ch === scene.chapter) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
    button.classList.toggle('visited', visitedChapters.has(ch));
  }
  if (keyboard) {
    const target = keepControl ? actions.querySelector('button') : title;
    target?.focus({ preventScroll: true });
  }
  if (!sameChapter && !keepControl && stage.getBoundingClientRect().bottom < 90) {
    stage.scrollIntoView({ block: 'nearest' });
  }
}

const effects = {
  gust: [
    [0, 'windReady', 'scarf'],
    [310, 'wind', 'bangs'],
    [450, 'wind', 'still', '', '这下不用扒拉了。'],
    [290],
  ],
  reply: [
    [0, 'lean', 'lean'],
    [320, 'reply', 'contact', '吧唧！'],
    [420],
  ],
  fall: [
    [0, 'pedal', 'tip'],
    [340, 'empty', 'silence'],
    [410, 'fall', 'snow', '噗！'],
    [410],
  ],
};

async function play(next, options) {
  if (playing) return;
  if (reducedMotion.matches) {
    show(next, options);
    return;
  }
  playing = true;
  const token = ++sequence;
  if (next === 'gust') stage.dataset.motion = 'scarf';
  actions.querySelectorAll('button').forEach((button) => { button.disabled = true; });
  const completed = await playClip(motionClips[next]);
  if (token !== sequence) return;
  if (completed) {
    const scene = scenes[next];
    if (scene?.pic) setPicture(scene.pic);
    await Promise.race([
      art.decode?.().catch(() => {}) || Promise.resolve(),
      new Promise((resolve) => setTimeout(resolve, 150)),
    ]);
    if (token !== sequence) return;
    stopClip();
    show(next, { ...options, finish: true });
    return;
  }

  for (const [delay, picture, phase, soundText, speechText] of effects[next]) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    if (token !== sequence) return;
    if (picture) {
      stage.dataset.motion = phase;
      setPicture(picture);
      setImpact(soundText);
      setDialogue(speechText);
    }
  }
  show(next, { ...options, finish: true });
}

function advanceTo(next, options) {
  const isBack = options.isBack;
  playUiChime('turn');
  if (!isBack && options.allowEffect && Object.hasOwn(effects, next)) {
    play(next, options);
  } else {
    show(next, options);
  }
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-to]');
  if (!button) return;
  const next = button.dataset.to;
  if (button.id === 'cover-button' && current === 'cover') return;
  const isBack = button.dataset.nav === 'back';
  advanceTo(next, {
    keyboard: event.detail === 0,
    keepControl: actions.contains(button),
    allowEffect: actions.contains(button) || button.id === 'cover-art',
    isBack,
    historyMode: 'push',
  });
});

// Interactive stage click: sparkle burst + advance on single-path scenes (or pulse choices)
stage.addEventListener('click', (event) => {
  if (performance.now() < suppressStageClickUntil) return;
  if (event.target.closest('button') || playing || current === 'tree') return;
  spawnSparkles(event.clientX, event.clientY);
  playUiChime('sparkle');
  const scene = scenes[current];
  if (!scene) return;
  if (scene.actions.length === 1 && current !== 'cover' && current !== 'doorstep') {
    advanceTo(scene.actions[0][1], {
      keepControl: false,
      allowEffect: true,
      isBack: false,
      historyMode: 'push',
    });
  } else if (scene.actions.length > 1) {
    actions.classList.remove('nudge');
    requestAnimationFrame(() => actions.classList.add('nudge'));
  }
});

// Subtle pointer parallax on stage snow
stage.addEventListener('pointermove', (event) => {
  if (!snow || reducedMotion.matches || event.pointerType === 'touch') return;
  const rect = stage.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const nx = (event.clientX - rect.left) / rect.width - 0.5;
  const ny = (event.clientY - rect.top) / rect.height - 0.5;
  snow.style.setProperty('--px', (-nx * 16).toFixed(1) + 'px');
  snow.style.setProperty('--py', (-ny * 12).toFixed(1) + 'px');
});
stage.addEventListener('pointerleave', () => {
  if (!snow) return;
  snow.style.setProperty('--px', '0px');
  snow.style.setProperty('--py', '0px');
});

// Keyboard shortcuts (Left/Right arrows outside form inputs)
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (current === 'tree') return;
  if (event.key === 'ArrowRight') {
    const primary = actions.querySelector('button.primary[data-to]');
    if (!primary || playing) return;
    event.preventDefault();
    advanceTo(primary.dataset.to, {
      keyboard: true,
      keepControl: true,
      allowEffect: true,
      isBack: false,
      historyMode: 'push',
    });
  } else if (event.key === 'ArrowLeft') {
    if (current !== 'cover' && !playing) {
      event.preventDefault();
      history.back();
    }
  }
});

// Touch swipe navigation on comic stage
let touchStartX = 0;
let touchStartY = 0;
let touchTracking = false;

stage.addEventListener('touchstart', (event) => {
  if (event.touches.length !== 1 || playing || current === 'tree') {
    touchTracking = false;
    return;
  }
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
  touchTracking = true;
}, { passive: true });

stage.addEventListener('touchend', (event) => {
  if (!touchTracking || event.changedTouches.length !== 1) return;
  touchTracking = false;
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
  suppressStageClickUntil = performance.now() + 260;
  if (dx < 0) {
    const primary = actions.querySelector('button.primary[data-to]');
    if (!primary) return;
    advanceTo(primary.dataset.to, {
      keepControl: false,
      allowEffect: true,
      isBack: false,
      historyMode: 'push',
    });
  } else if (current !== 'cover') {
    history.back();
  }
}, { passive: true });

// Snowflakes inside stage
for (let n = 0; n < 20; n++) {
  const flake = document.createElement('i');
  flake.className = 'flake';
  flake.style.left = ((n * 59) % 100) + '%';
  flake.style.setProperty('--duration', (7 + (n % 7) * 0.66) + 's');
  flake.style.setProperty('--delay', -((n * 1.33) % 13) + 's');
  flake.style.setProperty('--size', (1.5 + (n % 4) * 0.55) + 'px');
  snow.append(flake);
}

warmPictures('cover');

const TARGET_MUSIC_VOLUME = 0.36;
const MUSIC_FADE_MS = 800;
let fadeFrame = 0;
let musicChosen = false;

function cancelMusicFade() {
  cancelAnimationFrame(fadeFrame);
  fadeFrame = 0;
}

function fadeInMusic() {
  if (!songPlayer) return;
  cancelMusicFade();
  if (reducedMotion.matches) {
    songPlayer.volume = TARGET_MUSIC_VOLUME;
    return;
  }
  const start = performance.now();
  const initial = Math.min(TARGET_MUSIC_VOLUME, songPlayer.volume || 0);
  function tick(now) {
    if (songPlayer.paused || songPlayer.error) {
      fadeFrame = 0;
      return;
    }
    const t = Math.max(0, Math.min(1, (now - start) / MUSIC_FADE_MS));
    const eased = 1 - Math.pow(1 - t, 3);
    songPlayer.volume = Math.max(0, Math.min(1, initial + (TARGET_MUSIC_VOLUME - initial) * eased));
    if (t < 1) fadeFrame = requestAnimationFrame(tick);
    else fadeFrame = 0;
  }
  fadeFrame = requestAnimationFrame(tick);
}

function updateMusic() {
  if (!sound || !songPlayer) return;
  const isPlaying = !songPlayer.paused && !songPlayer.error;
  sound.setAttribute('aria-pressed', String(isPlaying));
  sound.querySelector('span').textContent = isPlaying ? '暂停音乐' : '播放音乐';
}

function startMusic() {
  if (!songPlayer) return;
  if (musicError) musicError.hidden = true;
  if (songPlayer.error) songPlayer.load();
  songPlayer.volume = reducedMotion.matches ? TARGET_MUSIC_VOLUME : 0;
  songPlayer.play().catch((error) => {
    if (error.name !== 'AbortError') {
      if (musicError) musicError.hidden = false;
      updateMusic();
    }
  });
  ensureAudio();
}

songPlayer?.addEventListener('playing', () => {
  updateMusic();
  if (songPlayer.volume < TARGET_MUSIC_VOLUME - 0.01) {
    fadeInMusic();
  }
});
songPlayer?.addEventListener('pause', () => {
  cancelMusicFade();
  updateMusic();
});
songPlayer?.addEventListener('error', () => {
  cancelMusicFade();
  if (musicError) musicError.hidden = false;
  updateMusic();
});

sound?.addEventListener('click', () => {
  musicChosen = true;
  if (!songPlayer) return;
  if (songPlayer.paused || songPlayer.error) startMusic();
  else songPlayer.pause();
});

document.addEventListener('click', (event) => {
  if (musicChosen || !event.target.closest('[data-to]:not([data-to="cover"]), #light-tree')) return;
  musicChosen = true;
  startMusic();
}, true);

// History & deep-link routing
window.addEventListener('popstate', (event) => {
  const target = event.state?.scene || (location.hash === '#tree' ? 'tree' : 'cover');
  if (target !== current && Object.hasOwn(scenes, target)) {
    show(target, { historyMode: 'none' });
  }
});

function openLinkedTree() {
  if (location.hash === '#tree' && current !== 'tree') {
    show('tree', { historyMode: 'replace' });
  } else if (!location.hash && current === 'tree') {
    show('cover', { historyMode: 'replace' });
  }
}
window.addEventListener('hashchange', openLinkedTree);

if (location.hash === '#tree') {
  show('tree', { historyMode: 'replace' });
} else {
  history.replaceState({ scene: 'cover' }, '', location.pathname + location.search);
}
