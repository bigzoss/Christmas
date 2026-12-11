const pictures = {
  cover: ['cover.webp', null, '雪夜的路灯下，两人裹着围巾，站在一辆薄荷绿单车旁。'],
  windReady: ['wind-ready.webp', null, '女生把脸缩进围巾，风吹动垂在身侧的围巾。'],
  wind: ['wind-gust.webp', null, '风掀开女生的齐刘海，她挑着眉看向身旁的男生。'],
  kiss: ['story.webp', 1, '男生低下头，轻轻亲了一下女生的额头。'],
  fall: ['story.webp', 2, '单车倒在雪地上，女生坐在一小团雪里。'],
  home: ['story.webp', 3, '男生骑车载着女生，向雪夜里亮着灯的房子驶去。'],
  lean: ['lean.webp', null, '女生踮起脚，朝男生凑近。'],
  empty: ['empty-road.webp', null, '路灯照着空荡荡的雪地。'],
  reply: ['kiss-reply.webp', null, '女生踮起脚亲了男生一下，他惊讶地睁大了眼。'],
  pedal: ['pedal.webp', null, '女生踩着单车往前冲，奶油色围巾在身后飞扬。'],
  scooter: ['scooter.webp', null, '两个人挤到一辆薄荷绿小电驴上。'],
  doorstep: ['doorstep.webp', null, '两人并肩走向暖黄色的家门，单车停在雪地里的木栅栏旁。'],
  postcard: ['christmas-tree.webp', null, '两人回到屋里，站在挂着金色星星和红色挂饰的圣诞树旁。'],
  wheelie: ['bonus.webp', 0, '单车前轮猛地翘起来，两个人吓了一跳。'],
  basket: ['bonus.webp', 1, '女生坐进单车前面的藤编车篮。'],
  spill: ['bonus.webp', 2, '前车篮掉进雪地，女生坐在旁边。'],
  ticket: ['ticket.webp', null, '小电驴旁，一名交警递给两人一张罚单。']
};

const greeting = '我记得那晚风有多大，也记得你把我载回了家。';
const blessingLines = ['以后风再大，', '也有人骑慢一点，载你回家。'];

const scenes = {
  cover: {
    title: '两个小土豆，<br><em>蹬回家了</em>', copy: '<p>路灯底下，两个人冻得直跺脚。<br>她往他身边挪了半步，他也挪了半步。</p>',
    pic: 'cover', caption: '平安夜', chapter: 'cover', label: '圣诞互动漫画', actions: [['翻开漫画', 'wind']]
  },
  wind: {
    title: '风<em>来了。</em>', copy: '<p>她的刘海垂到了眼睛上。他把手从兜里抽出来，刚要替她拨一拨……</p>',
    pic: 'windReady', caption: '路灯下', chapter: 'wind', label: '第一幕', actions: [['风再大点', 'gust']]
  },
  gust: {
    title: '刘海<em>起飞。</em>', copy: '<p>她的脸一下子全露出来了。他那两根手指，还悬在半空。</p>',
    pic: 'wind', caption: '路灯下', chapter: 'wind', label: '第一幕', actions: [['看他干嘛', 'kiss']]
  },
  kiss: {
    title: '吧唧<em>一口。</em>', copy: '<p>他低头亲了亲她的额头，亲完就把鼻尖缩回围巾里。</p>' + speech('她', '咋那么墨迹。'),
    pic: 'kiss', caption: '路灯下', chapter: 'kiss', label: '第二幕', actions: [['亲回去', 'reply']]
  },
  reply: {
    title: '这回，<em>换她。</em>', copy: '<p>她踮起脚，也亲了他一下。等他想起该说点什么，她已经跨上了单车。</p>',
    pic: 'reply', caption: '路灯下', chapter: 'kiss', label: '第二幕', actions: [['追上去看看', 'pedal']]
  },
  pedal: {
    title: '我先<em>走啦！</em>', copy: '<p>围巾往后一甩，雪地里多了一道歪歪扭扭的车辙。</p>',
    pic: 'pedal', caption: '雪路上', chapter: 'pedal', label: '第三幕', actions: [['再蹬一下', 'fall']]
  },
  fall: {
    title: '<em>哎哟。</em>', copy: '<p>他追上来的时候，车轮还在转。她坐在雪里，想起一件事。</p>' + speech('她', '坏了，我两三年没骑了。'),
    pic: 'fall', caption: '雪路上', chapter: 'pedal', label: '第三幕', actions: [['你载我。', 'home'], ['我还能骑！', 'wheelie']]
  },
  home: {
    title: '走，<em>回家。</em>', copy: speech('他', '上来，这回我骑。') + '<p>她坐上后座，把手揣进他的外套口袋。他等她坐稳，才轻轻蹬了第一下。</p>',
    pic: 'home', caption: '回家的路上', chapter: 'home', label: '第四幕', actions: [['骑到门口', 'doorstep']]
  },
  doorstep: {
    title: '到<em>门口啦。</em>', copy: '<p>他把车靠在栅栏边。她跺了跺脚，又替他拍掉肩上最后一点雪。</p>',
    pic: 'doorstep', caption: '家门口', chapter: 'home', label: '第四幕', actions: [['点亮窗灯', 'postcard']]
  },
  postcard: {
    title: '到家了，<em>你来开灯。</em>', copy: '<p id="greeting-to" class="signature" hidden></p><p id="tree-letter" class="blessing" role="status"></p><p id="greeting-from" class="signature" hidden></p>',
    pic: 'postcard', caption: '圣诞树旁', chapter: 'home', label: '尾声',
    actions: [['拆开树下的礼物', 'gift'], ['从头再看', 'cover']]
  },
  wheelie: {
    title: '前轮<em>先走了。</em>', copy: '<p>那个「骑」字还没落地，前轮已经翘上了天。两个人赶紧伸脚撑住。</p>',
    pic: 'wheelie', caption: '雪路上', chapter: 'pedal', label: '番外 1 / 5', actions: [['试试前车篮', 'basket']]
  },
  basket: {
    title: '往前<em>坐坐。</em>', copy: '<p>她把围巾往前车篮里一垫，坐了进去。</p>' + speech('他', '你先别动，我看看这篮子牢不牢。'),
    pic: 'basket', caption: '前车篮里', chapter: 'pedal', label: '番外 2 / 5', actions: [['扶一下车篮', 'spill']]
  },
  spill: {
    title: '<em>咣当。</em>', copy: '<p>篮子先落地。她慢了半拍，正好坐在它旁边。</p>' + speech('她', '要不咱们扫个小电驴挤一挤？'),
    pic: 'spill', caption: '车篮旁边', chapter: 'pedal', label: '番外 3 / 5', actions: [['扫一辆', 'scooter']]
  },
  scooter: {
    title: '挤一挤，<em>能坐。</em>', copy: '<p>一个车座，两个小土豆。刚拐过街角，就有人朝他们招了招手。</p>',
    pic: 'scooter', caption: '街角', chapter: 'pedal', label: '番外 4 / 5', actions: [['看看是谁', 'ticket']]
  },
  ticket: {
    title: '<em>五十块。</em>', copy: '<p>交警递过罚单。他把纸折了两折，揣进兜里。</p>' + speech('她', '咱俩的圣诞礼物？') + speech('他', '嗯。一人二十五。'),
    pic: 'ticket', caption: '街角', chapter: 'pedal', label: '番外 5 / 5', actions: [['还是骑单车回家', 'home'], ['重看番外', 'wheelie']]
  }
};

function speech(speaker, words) {
  return '<p class="line"><span class="speaker">' + speaker + '</span><q>' + words + '</q></p>';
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
const giftFields = document.querySelector('#gift-fields');
const treeUnlit = document.querySelector('#tree-unlit');
const treeLights = document.querySelector('#tree-lights');
const treeStar = document.querySelector('#tree-star');
const treeWish = document.querySelector('#tree-wish');
const treeHint = document.querySelector('#tree-hint');
const treeGift = document.querySelector('#tree-gift');
const panelVideo = document.querySelector('#panel-video');
const recipient = document.querySelector('#recipient');
const sender = document.querySelector('#sender');
const chapters = [...document.querySelectorAll('.chapters button')];
const cardPreview = document.querySelector('#card-preview');
const cardImage = document.querySelector('#card-image');
const cardDownload = document.querySelector('#card-download');
let cardUrl;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 'cover';
let sequence = 0;
let playing = false;
let postcardArt;
let cancelVideo;
let treeReveal;
const panelClips = {wind: 'wind', kiss: 'kiss', pedal: 'fall', doorstep: 'tree'};
const motionClips = {gust: 'wind', reply: 'kiss', fall: 'fall'};
const upcomingPictures = {
  cover: ['windReady'], wind: ['wind'], gust: ['kiss'], kiss: ['reply', 'lean'],
  reply: ['pedal'], pedal: ['fall', 'empty'], home: ['doorstep'],
  doorstep: ['postcard'], spill: ['scooter'], scooter: ['ticket']
};

function warmPictures(scene) {
  for (const name of upcomingPictures[scene] || []) {
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = 'assets/' + pictures[name][0];
  }
}

function setPicture(name) {
  const [file, tile, alt] = pictures[name];
  art.alt = alt;
  art.classList.toggle('sheet', tile !== null);
  stage.dataset.col = tile === null ? '' : tile % 2;
  stage.dataset.row = tile === null ? '' : Math.floor(tile / 2);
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

function playClip(name, onProgress) {
  stopClip();
  cueClip(name);
  if (name === 'wind' && panelVideo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
    return Promise.resolve(false);
  }
  if (panelVideo.readyState) panelVideo.currentTime = 0;
  panelVideo.hidden = false;

  return new Promise((resolve) => {
    const listeners = new AbortController();
    const options = {once: true, signal: listeners.signal};
    let timer = setTimeout(() => finish(false), name === 'wind' ? 120 : 350);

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
    if (onProgress) {
      panelVideo.addEventListener('timeupdate', () => onProgress(panelVideo.currentTime), {signal: listeners.signal});
    }
    panelVideo.play().catch(cancelVideo);
  });
}

function setTreeLights(lit) {
  stage.dataset.treeLit = String(lit);
  treeLights.setAttribute('aria-pressed', String(lit));
  treeStar.hidden = !lit;
  if (!lit) setTreeWish(false);
  if (current === 'postcard') {
    treeHint.textContent = lit ? '点星星再收一句祝福，点红礼盒拆明信片。' : '点树身开灯，也可以先拆红礼盒。';
  }
}

function revealTreeLetter() {
  const letter = document.querySelector('#tree-letter');
  if (!letter || letter.textContent) return;
  title.innerHTML = '<em>圣诞快乐。</em>';
  for (const words of blessingLines) {
    const line = document.createElement('span');
    line.textContent = words;
    letter.append(line);
  }
  syncNames();
}

function setTreeWish(open) {
  treeStar.setAttribute('aria-expanded', String(open));
  treeWish.hidden = !open;
}

async function toggleTree() {
  if (treeLights.getAttribute('aria-busy') === 'true') return;
  if (stage.dataset.treeLit === 'true') {
    setTreeLights(false);
    return;
  }
  if (reducedMotion.matches) {
    setTreeLights(true);
    revealTreeLetter();
    return;
  }
  treeLights.setAttribute('aria-busy', 'true');
  const token = sequence;
  const completed = await playClip('tree', (seconds) => {
    if (seconds >= 1 && token === sequence) revealTreeLetter();
  });
  if (token !== sequence) return;
  if (!completed && treeUnlit.animate) {
    treeReveal = treeUnlit.animate(
      [{clipPath: 'inset(0)'}, {clipPath: 'inset(0 0 100% 0)'}],
      {duration: 820, easing: 'ease-in-out', fill: 'forwards'}
    );
    await treeReveal.finished.catch(() => {});
  }
  if (token !== sequence) return;
  setTreeLights(true);
  revealTreeLetter();
  treeReveal?.cancel();
  treeReveal = undefined;
  stopClip();
  treeLights.removeAttribute('aria-busy');
}

function openGift(keyboard) {
  if (current !== 'postcard') return;
  giftFields.hidden = false;
  treeGift.setAttribute('aria-expanded', 'true');
  const giftAction = actions.querySelector('[data-to="gift"]');
  if (giftAction) {
    delete giftAction.dataset.to;
    giftAction.textContent = '保存明信片';
    giftAction.removeAttribute('aria-expanded');
    giftAction.removeAttribute('aria-controls');
    giftAction.addEventListener('click', () => save(giftAction));
  }
  loadPostcardArt().catch(() => {});
  if (keyboard) recipient.focus();
  else giftFields.scrollIntoView({block: 'nearest'});
}

treeLights.addEventListener('click', toggleTree);
treeStar.addEventListener('click', () => setTreeWish(treeWish.hidden));
treeGift.addEventListener('click', (event) => openGift(event.detail === 0));

function setImpact(text = '') {
  impact.textContent = text;
  impact.hidden = !text;
}

function setDialogue(text = '') {
  dialogue.textContent = text;
  dialogue.hidden = !text;
}

function syncNames() {
  if (current !== 'postcard') return;
  const revealed = Boolean(document.querySelector('#tree-letter').textContent);
  for (const [id, prefix, value] of [
    ['#greeting-to', '给 ', recipient.value.trim()],
    ['#greeting-from', '—— ', sender.value.trim()]
  ]) {
    const line = document.querySelector(id);
    line.textContent = value ? prefix + value : '';
    line.hidden = !revealed || !value;
  }
}

function loadPostcardArt() {
  if (postcardArt) return postcardArt;
  postcardArt = new Promise((resolve, reject) => {
    const source = document.createElement('script');
    source.src = 'assets/postcard-art.js';
    source.addEventListener('error', reject, {once: true});
    source.addEventListener('load', () => {
      const image = new Image();
      image.addEventListener('load', () => resolve(image), {once: true});
      image.addEventListener('error', reject, {once: true});
      image.src = window.postcardArtwork;
    }, {once: true});
    document.head.append(source);
  }).catch((error) => {
    postcardArt = undefined;
    throw error;
  });
  return postcardArt;
}

function previewPostcard(image) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1334;
  const ctx = canvas.getContext('2d');
  const to = recipient.value.trim();
  const from = sender.value.trim();
  ctx.fillStyle = '#f7f0e4';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#b19d82';
  ctx.lineWidth = 2;
  ctx.strokeRect(29, 29, 1142, 1276);
  ctx.drawImage(image, 61, 61, 1078, 718);
  ctx.textBaseline = 'middle';
  function write(text, x, y, align, font, color) {
    ctx.textAlign = align;
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, 1000);
  }
  const sans = '"Microsoft YaHei", "PingFang SC", sans-serif';
  write('圣诞快乐', 90, 863, 'left', 'bold 65px ' + sans, '#84291f');
  write('Merry Christmas', 1110, 874, 'right', 'italic 38px Georgia, serif', '#6f6252');
  ctx.fillStyle = '#c9b99d';
  ctx.fillRect(90, 918, 1020, 2);
  if (to) write('给 ' + to, 90, 965, 'left', '36px ' + sans, '#6f6252');
  write(greeting, 90, to ? 1028 : 999, 'left', '43px ' + sans, '#25302c');
  blessingLines.forEach((line, index) => write(line, 90, 1097 + index * 59, 'left', 'bold 48px ' + sans, '#84291f'));
  write(from ? '—— ' + from : '两个小土豆', 1110, 1224, 'right', '38px ' + sans, '#25302c');
  write('12 月 24 日 · 平安夜', 1110, 1270, 'right', '30px ' + sans, '#6f6252');
  const data = canvas.toDataURL('image/png').split(',')[1];
  const bytes = Uint8Array.from(atob(data), (character) => character.charCodeAt(0));
  if (cardUrl) URL.revokeObjectURL(cardUrl);
  cardUrl = URL.createObjectURL(new Blob([bytes], {type: 'image/png'}));
  cardImage.src = cardUrl;
  cardDownload.href = cardUrl;
  cardPreview.showModal();
}

async function save(button) {
  button.disabled = true;
  status.textContent = '';
  try {
    const image = await loadPostcardArt();
    if (current !== 'postcard') return;
    previewPostcard(image);
  } catch {
    if (current === 'postcard') status.textContent = '明信片生成失败，请再试一次。';
  } finally {
    button.disabled = false;
  }
}

function show(next, {keyboard = false, keepControl = false, finish = false} = {}) {
  if (!Object.hasOwn(scenes, next)) return;
  const previous = scenes[current];
  const scene = scenes[next];
  const sameChapter = previous.chapter === scene.chapter;
  ++sequence;
  playing = false;
  stopClip();
  treeReveal?.cancel();
  treeReveal = undefined;
  current = next;

  title.innerHTML = scene.title;
  copy.innerHTML = scene.copy;
  status.textContent = '';
  document.querySelector('#kicker').textContent = scene.label;
  document.querySelector('#caption').textContent = scene.caption;
  stage.classList.remove('turn');
  stage.dataset.scene = next;
  stage.dataset.motion = next === 'ticket' ? 'ticket' : '';
  setPicture(scene.pic);
  setImpact(finish && next === 'reply' ? '吧唧！' : '');
  setDialogue(next === 'gust' ? '这下不用扒拉了。' : '');
  fare.hidden = next !== 'ticket';
  windowButton.hidden = next !== 'doorstep';
  coverArt.hidden = next !== 'cover';
  const atTree = next === 'postcard';
  for (const element of [treeUnlit, treeLights, treeHint, treeGift]) {
    element.hidden = !atTree;
  }
  giftFields.hidden = true;
  treeGift.setAttribute('aria-expanded', 'false');
  treeLights.removeAttribute('aria-busy');
  setTreeLights(false);
  syncNames();
  warmPictures(next);
  if (Object.hasOwn(panelClips, next) && !reducedMotion.matches) cueClip(panelClips[next]);
  if (next === 'doorstep') {
    if (!treeUnlit.hasAttribute('src')) treeUnlit.src = 'assets/christmas-tree-unlit.webp';
  }

  if (!finish) requestAnimationFrame(() => stage.classList.add('turn'));
  actions.replaceChildren(...scene.actions.map(([label, to], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = index === 0 ? 'button primary' : 'button secondary';
    button.textContent = label;
    button.dataset.to = to;
    if (to === 'gift') {
      button.setAttribute('aria-controls', 'gift-fields');
      button.setAttribute('aria-expanded', 'false');
    }
    return button;
  }));

  for (const button of chapters) {
    if (button.dataset.to === scene.chapter) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  }
  if (keyboard) {
    const target = keepControl ? actions.querySelector('button') : title;
    target.focus({preventScroll: true});
  }
  if (!sameChapter && !keepControl && stage.getBoundingClientRect().bottom < 90) {
    stage.scrollIntoView({block: 'nearest'});
  }
}

const effects = {
  gust: [
    [0, 'windReady', 'scarf'],
    [310, 'wind', 'bangs'],
    [450, 'wind', 'still', '', '这下不用扒拉了。'],
    [290]
  ],
  reply: [
    [0, 'lean', 'lean'],
    [320, 'reply', 'contact', '吧唧！'],
    [420]
  ],
  fall: [
    [0, 'pedal', 'tip'],
    [340, 'empty', 'silence'],
    [410, 'fall', 'snow', '噗！'],
    [410]
  ]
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
    show(next, {...options, finish: true});
    if (next === 'fall') setImpact('噗！');
    return;
  }
  for (const [delay, picture, phase, sound, speech] of effects[next]) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    if (token !== sequence) return;
    if (picture) {
      stage.dataset.motion = phase;
      setPicture(picture);
      setImpact(sound);
      setDialogue(speech);
    }
  }
  show(next, {...options, finish: true});
}

cardPreview.addEventListener('close', () => {
  actions.querySelector('button')?.focus({preventScroll: true});
});
giftFields.addEventListener('input', syncNames);
document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-to]');
  if (!button) return;
  const next = button.dataset.to;
  const options = {keyboard: event.detail === 0, keepControl: actions.contains(button)};
  if (next === 'gift') openGift(options.keyboard);
  else if (options.keepControl && Object.hasOwn(effects, next)) play(next, options);
  else show(next, options);
});

const snow = document.querySelector('.snow');
for (let n = 0; n < 20; n++) {
  const flake = document.createElement('i');
  flake.className = 'flake';
  flake.style.left = ((n * 59) % 100) + '%';
  flake.style.setProperty('--duration', (7 + (n % 7) * .66) + 's');
  flake.style.setProperty('--delay', -(n * 1.33 % 13) + 's');
  flake.style.setProperty('--size', (1.5 + n % 4 * .55) + 'px');
  snow.append(flake);
}

warmPictures('cover');

const sound = document.querySelector('#sound-button');
const motif = [72, 76, 79, null, 81, 79, 76, null, 74, 77, 81, null, 79, 76, 72, null];
let audio;
let volume;
let timer;
let note = 0;
let audioOn = false;

function playNote() {
  const midi = motif[note];
  note = (note + 1) % motif.length;
  if (midi === null || audio.state !== 'running') return;
  const when = audio.currentTime;
  const voice = audio.createOscillator();
  const envelope = audio.createGain();
  voice.type = 'sine';
  voice.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  envelope.gain.setValueAtTime(.0001, when);
  envelope.gain.exponentialRampToValueAtTime(.32, when + .025);
  envelope.gain.exponentialRampToValueAtTime(.0001, when + 1.1);
  voice.connect(envelope).connect(volume);
  voice.start(when);
  voice.stop(when + 1.12);
}

sound.addEventListener('click', async () => {
  if (audioOn) {
    clearInterval(timer);
    volume.gain.setTargetAtTime(0, audio.currentTime, .04);
    audioOn = false;
  } else {
    sound.disabled = true;
    try {
      if (!audio) {
        audio = new AudioContext();
        volume = audio.createGain();
        volume.connect(audio.destination);
      }
      await audio.resume();
      volume.gain.setTargetAtTime(.12, audio.currentTime, .04);
      note = 0;
      playNote();
      timer = setInterval(playNote, 465);
      audioOn = true;
    } catch {
      status.textContent = '当前浏览器无法播放音乐。';
    } finally {
      sound.disabled = false;
    }
  }
  sound.setAttribute('aria-pressed', String(audioOn));
  sound.querySelector('span').textContent = audioOn ? '关闭音乐' : '开启音乐';
});
