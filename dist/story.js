const pictures = {
  cover: ['cover.webp', null, '雪夜的路灯下，两人裹着围巾，站在一辆薄荷绿单车旁。'],
  wind: ['story.webp', 0, '风掀开女生的齐刘海，她挑着眉看向身旁的男生。'],
  kiss: ['story.webp', 1, '男生低下头，轻轻亲了一下女生的额头。'],
  fall: ['story.webp', 2, '单车倒在雪地上，女生坐在一小团雪里。'],
  home: ['story.webp', 3, '男生骑车载着女生，向雪夜里亮着灯的房子驶去。'],
  reply: ['extra.webp', 0, '女生踮起脚亲了男生一下，他惊讶地睁大了眼。'],
  pedal: ['extra.webp', 1, '女生踩着单车往前冲，奶油色围巾在身后飞扬。'],
  scooter: ['extra.webp', 2, '两个人挤到一辆薄荷绿小电驴上。'],
  postcard: ['extra.webp', 3, '两人并肩走向暖黄色的家门，单车停在雪地里的木栅栏旁。'],
  wheelie: ['bonus.webp', 0, '单车前轮猛地翘起来，两个人吓了一跳。'],
  basket: ['bonus.webp', 1, '女生坐进单车前面的藤编车篮。'],
  spill: ['bonus.webp', 2, '前车篮掉进雪地，女生坐在旁边。'],
  ticket: ['bonus.webp', 3, '小电驴旁，一名交警递给两人一张罚单。']
};

const greeting = '我记得那晚风有多大，也记得你把我载回了家。';
const scenes = {
  cover: {
    title: '两个小土豆，<br><em>蹬回家了</em>', copy: '<p>月黑风高。<br>两个小土豆冻得直哆嗦。</p>',
    pic: 'cover', caption: '12 月 24 日 · 雪夜', chapter: 'cover', label: '封面', actions: [['翻开漫画', 'wind']]
  },
  wind: {
    title: '风还能<em>再大点？</em>', copy: '<p>她缩进围巾里。他刚想伸手替她拨一拨刘海，风先到了。</p>',
    pic: 'cover', caption: '路灯下 · 风来了', chapter: 'wind', label: '第一幕', actions: [['风再大点', 'gust']]
  },
  gust: {
    title: '刘海，<br><em>起飞。</em>', copy: '<p>呼——刘海全掀起来了。</p><p class="line">男生：「这下不用扒拉了。」</p>',
    pic: 'wind', caption: '路灯下 · 一阵横风', chapter: 'wind', label: '第一幕', actions: [['看他干嘛', 'kiss']]
  },
  kiss: {
    title: '吧唧<em>一口。</em>', copy: '<p>男生凑过去，在她额头上亲了一口。亲完又缩回围巾里。</p><p class="line">女生：「咋那么墨迹。」</p>',
    pic: 'kiss', caption: '路灯下 · 风停半拍', chapter: 'kiss', label: '第二幕', actions: [['亲回去', 'reply']]
  },
  reply: {
    title: '她来<em>示范。</em>', copy: '<p>她垫脚亲了他一下。等他反应过来，她已经跨上了单车。</p>',
    pic: 'reply', caption: '路灯下 · 吧唧第二声', chapter: 'kiss', label: '第二幕', actions: [['追上去看看', 'pedal']]
  },
  pedal: {
    title: '她蹬得<em>可快了。</em>', copy: '<p>围巾往后一甩，车轮压过薄薄的一层雪。</p><p>等等，上次骑车是什么时候？</p>',
    pic: 'pedal', caption: '雪路上 · 刚上车', chapter: 'pedal', label: '第三幕', actions: [['再蹬一下', 'fall']]
  },
  fall: {
    title: '哎哟。', copy: '<p>车往前滑了半格，她就坐进了雪里。</p><p class="line">女生：「坏了，我两三年没骑了。」</p>',
    pic: 'fall', caption: '雪路上 · 临时换骑手', chapter: 'pedal', label: '第三幕',
    actions: [['你载我', 'home'], ['要不扫个小电驴', 'wheelie']]
  },
  home: {
    title: '走，<br><em>回家。</em>', copy: '<p>男生扶起车，一下就骑稳了。她坐在后座，把冻僵的手揣进了他的外套口袋。</p>',
    pic: 'home', caption: '回家的路 · 窗里有光', chapter: 'home', label: '第四幕', actions: [['收下圣诞明信片', 'postcard']]
  },
  postcard: {
    title: '给一起<br><em>回家的人。</em>', copy: '<p>' + greeting + '</p><p class="line">圣诞快乐。</p>',
    pic: 'postcard', caption: '12 月 24 日 · 圣诞明信片', chapter: 'home', label: '完',
    actions: [['保存明信片', 'download'], ['从头再看', 'cover']]
  },
  wheelie: {
    title: '怎么还<em>翘起来了？</em>', copy: '<p>话还没说完，她先扶着单车试了一下。后轮没动，前轮倒是起来了。</p>',
    pic: 'wheelie', caption: '番外 · 双脚离地', chapter: 'pedal', label: '番外 1 / 5', actions: [['试试前车篮', 'basket']]
  },
  basket: {
    title: '篮子里<em>坐得下。</em>', copy: '<p>她坐进前车篮，拿围巾垫了垫。</p><p class="line">男生：「你别动，我看看这篮子牢不牢。」</p>',
    pic: 'basket', caption: '番外 · 找个位置', chapter: 'pedal', label: '番外 2 / 5', actions: [['它晃了一下', 'spill']]
  },
  spill: {
    title: '篮子<em>不太牢。</em>', copy: '<p>篮子落地。她也落地。一前一后，挨得挺近。</p><p class="line">女生：「要不咱们扫个小电驴挤一挤？」</p>',
    pic: 'spill', caption: '番外 · 人篮分离', chapter: 'pedal', label: '番外 3 / 5', actions: [['扫一辆', 'scooter']]
  },
  scooter: {
    title: '挤一挤，<br><em>能坐。</em>', copy: '<p>一个车座，两个小土豆。他们刚拐过街角，有人招手叫他们停下。</p>',
    pic: 'scooter', caption: '番外 · 下一个街角', chapter: 'pedal', label: '番外 4 / 5', actions: [['看看是谁', 'ticket']]
  },
  ticket: {
    title: '<em>五十块。</em>', copy: '<p>双人骑小电驴，被交警逮了个正着。</p><p class="line">女生：「我就说你墨迹。」<br>男生：「第一次你这么说的时候，咱也没花钱啊。」</p>',
    pic: 'ticket', caption: '番外 · 平安夜特别收据', chapter: 'pedal', label: '番外 5 / 5', actions: [['还是骑单车回家', 'home'], ['重看番外', 'wheelie']]
  }
};

const title = document.querySelector('#title');
const copy = document.querySelector('#story-copy');
const actions = document.querySelector('#actions');
const status = document.querySelector('#status');
const stage = document.querySelector('#stage');
const art = document.querySelector('#art');
const fare = document.querySelector('#fare');
const windowButton = document.querySelector('#window-button');
const chapters = [...document.querySelectorAll('.chapters button')];
let current = 'cover';

function show(next) {
  if (next === current) return;
  const scene = scenes[next];
  if (!scene) return;
  current = next;
  const [file, tile, alt] = pictures[scene.pic];

  title.innerHTML = scene.title;
  copy.innerHTML = scene.copy;
  status.textContent = '';
  document.querySelector('#kicker').textContent = next === 'cover' ? '圣诞互动漫画' : scene.label.startsWith('番外') ? '搞笑番外' : scene.label;
  document.querySelector('#caption').textContent = scene.caption;
  document.querySelector('#count').textContent = scene.label;
  stage.classList.remove('turn');
  stage.dataset.scene = next;
  art.alt = alt;
  art.classList.toggle('sheet', tile !== null);
  stage.dataset.col = tile === null ? '' : tile % 2;
  stage.dataset.row = tile === null ? '' : Math.floor(tile / 2);
  if (!art.src.endsWith('/' + file)) art.src = 'assets/' + file;
  fare.hidden = next !== 'ticket';
  windowButton.hidden = next !== 'home';
  requestAnimationFrame(() => stage.classList.add('turn'));

  actions.replaceChildren(...scene.actions.map(([label, to], index) => {
    if (to === 'download') {
      const link = document.createElement('a');
      link.className = 'button primary';
      link.href = 'assets/postcard.png';
      link.download = '两个小土豆-圣诞明信片.png';
      link.textContent = label;
      return link;
    }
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
  title.focus({preventScroll: true});
  if (window.scrollY > 30) window.scrollTo(0, 0);
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-to]');
  if (!button) return;
  show(button.dataset.to);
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

for (const file of ['story.webp', 'extra.webp', 'bonus.webp']) {
  const image = new Image();
  image.src = 'assets/' + file;
}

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
