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
  wheelie: ['bonus.webp', 0, '单车前轮猛地翘起来，两个人吓了一跳。'],
  basket: ['bonus.webp', 1, '女生坐进单车前面的藤编车篮。'],
  spill: ['bonus.webp', 2, '前车篮掉进雪地，女生坐在旁边。'],
  ticket: ['ticket.webp', null, '小电驴旁，一名交警递给两人一张罚单。']
};

const scenes = {
  cover: {
    title: '两个小土豆，<br><em>蹬回家了</em>', copy: '<p>那天的风很大。<br>大到吹乱了她的刘海，<br>也吹来了一个吻。</p>',
    pic: 'cover', caption: '平安夜限定故事', chapter: 'cover', label: 'December 24th', actions: [['翻开小土豆的故事', 'wind']]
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
    pic: 'doorstep', caption: '家门口', chapter: 'home', label: '第四幕', actions: [['点亮窗灯', 'tree']]
  },
  tree: { chapter: 'home' },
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
const dedication = document.querySelector('#dedication');
const treeEnding = createTreeEnding(ringTreeBell);
const panelVideo = document.querySelector('#panel-video');
const chapters = [...document.querySelectorAll('.chapters button')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 'cover';
let sequence = 0;
let playing = false;
let cancelVideo;
const panelClips = {wind: 'wind', kiss: 'kiss', pedal: 'fall'};
const motionClips = {gust: 'wind', reply: 'kiss', fall: 'fall'};
const upcomingPictures = {
  cover: ['windReady'], wind: ['wind'], gust: ['kiss'], kiss: ['reply', 'lean'],
  reply: ['pedal'], pedal: ['fall', 'empty'], home: ['doorstep'],
  spill: ['scooter'], scooter: ['ticket']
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

function show(next, {keyboard = false, keepControl = false, finish = false} = {}) {
  if (!Object.hasOwn(scenes, next)) return;
  const previous = scenes[current];
  const scene = scenes[next];
  const sameChapter = previous.chapter === scene.chapter;
  ++sequence;
  playing = false;
  stopClip();
  current = next;
  document.body.dataset.scene = next;
  document.querySelector('.chapters').style.setProperty('--step', chapters.findIndex(b => b.dataset.to === scene.chapter));
  const atTree = next === 'tree';
  document.body.classList.toggle('at-tree', atTree);
  if (atTree) {
    if (location.hash !== '#tree') history.replaceState(null, '', '#tree');
    treeEnding.enter(keyboard);
    window.scrollTo(0, 0);
    return;
  }
  if (location.hash === '#tree') history.replaceState(null, '', location.pathname + location.search);
  treeEnding.leave();
  dedication.hidden = next !== 'doorstep';
  if (next === 'doorstep') treeEnding.preload();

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
  warmPictures(next);
  if (Object.hasOwn(panelClips, next) && !reducedMotion.matches) cueClip(panelClips[next]);
  if (!finish) requestAnimationFrame(() => stage.classList.add('turn'));
  actions.replaceChildren(...scene.actions.map(([label, to], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = index === 0 ? 'button primary' : 'button secondary';
    button.textContent = label;
    button.dataset.to = to;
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

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-to]');
  if (!button) return;
  const next = button.dataset.to;
  const options = {keyboard: event.detail === 0, keepControl: actions.contains(button)};
  if (options.keepControl && Object.hasOwn(effects, next)) play(next, options);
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
const songPlayer = document.querySelector('#song-player');
const musicError = document.querySelector('#music-error');
songPlayer.volume = .38;
let audio;
let volume;

function ringTreeBell() {
  if (songPlayer.paused || audio?.state !== 'running') return;
  const now = audio.currentTime;
  for (const [frequency, strength] of [[1318.51, .42], [2637.02, .12], [3949, .04]]) {
    const tone = audio.createOscillator();
    const envelope = audio.createGain();
    tone.frequency.value = frequency;
    envelope.gain.setValueAtTime(.0001, now);
    envelope.gain.exponentialRampToValueAtTime(strength, now + .012);
    envelope.gain.exponentialRampToValueAtTime(.0001, now + 1.25);
    tone.connect(envelope).connect(volume);
    tone.start(now);
    tone.stop(now + 1.26);
  }
}

function updateMusic() {
  const playing = !songPlayer.paused && !songPlayer.error;
  sound.setAttribute('aria-pressed', String(playing));
  sound.querySelector('span').textContent = playing ? '暂停音乐' : '播放音乐';
  if (volume) volume.gain.setTargetAtTime(playing ? .12 : 0, audio.currentTime, .04);
}
songPlayer.addEventListener('playing', updateMusic);
songPlayer.addEventListener('pause', updateMusic);
songPlayer.addEventListener('error', () => {
  musicError.hidden = false;
  updateMusic();
});

function startMusic() {
  musicError.hidden = true;
  if (songPlayer.error) songPlayer.load();
  songPlayer.play().catch(error => {
    if (error.name !== 'AbortError') {
      musicError.hidden = false;
      updateMusic();
    }
  });
  // Unlock the optional tree bell in the same user gesture.
  try {
    if (!audio) {
      audio = new AudioContext();
      volume = audio.createGain();
      volume.connect(audio.destination);
    }
    audio.resume().catch(() => {});
  } catch {}
}

let musicChosen = false;
sound.addEventListener('click', () => {
  musicChosen = true;
  if (songPlayer.paused || songPlayer.error) startMusic();
  else songPlayer.pause();
});
document.addEventListener('click', event => {
  if (musicChosen || !event.target.closest('[data-to]:not([data-to="cover"]), #light-tree')) return;
  musicChosen = true;
  startMusic();
}, true);

function openLinkedTree() {
  if (location.hash === '#tree' && current !== 'tree') show('tree');
  else if (!location.hash && current === 'tree') show('cover');
}
window.addEventListener('hashchange', openLinkedTree);
openLinkedTree();
