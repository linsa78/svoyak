const CATEGORIES = [
  'Мемы',
  'Новогодний кинозал',
  'Угадай мелодию',
  'Новогодние традиции',
  'Логика'
];

const FINAL_CATEGORIES = [
  'Купюра',
  'По глазам',
  'По фото',
  'Рандомные вопросы'
];

const ROUND_VALUES = {
  1: [100, 200, 300, 400, 500],
  2: [500, 700, 1000, 1200, 1500]
};

const MAX_PLAYERS = 3;

// Обычные вопросы
const QUESTIONS = {
  // Где логика? — ассоциации с несколькими значениями одного слова
  '4_0': {
    q: 'Что общего у четырёх изображений?',
    a: 'Ключ',
    images: ['assets/logic/logic-100-1.jpg', 'assets/logic/logic-100-2.jpg', 'assets/logic/logic-100-3.jpg', 'assets/logic/logic-100-4.jpg']
  },
  '4_1': {
    q: 'Какое слово объединяет эти изображения?',
    a: 'Нить',
    images: ['assets/logic/logic-200-1.jpg', 'assets/logic/logic-200-2.jpg', 'assets/logic/logic-200-3.jpg', 'assets/logic/logic-200-4.jpg']
  },
  '4_2': {
    q: 'Какое понятие связывает все четыре изображения?',
    a: 'Корень',
    images: ['assets/logic/logic-300-1.jpg', 'assets/logic/logic-300-2.jpg', 'assets/logic/logic-300-3.jpg', 'assets/logic/logic-300-4.jpg']
  },
  '4_3': {
    q: 'Что общего у этих изображений?',
    a: 'Линия',
    images: ['assets/logic/logic-400-1.jpg', 'assets/logic/logic-400-2.jpg', 'assets/logic/logic-400-3.jpg', 'assets/logic/logic-400-4.jpg']
  },
  '4_4': {
    q: 'Какое слово зашифровано в этих четырёх изображениях?',
    a: 'Возрождение',
    images: ['assets/logic/logic-500-1.jpg', 'assets/logic/logic-500-2.jpg', 'assets/logic/logic-500-3.jpg', 'assets/logic/logic-500-4.jpg']
  },

  // Новогодний кинозал
  '1_0': {
    q: 'Мальчик остаётся один дома на Рождество и защищает дом от двух грабителей. Назовите фильм.',
    a: 'Один дома',
    image: 'assets/cinema/cinema-100.jpg'
  },
  '1_1': {
    q: 'Киборг из будущего прибывает в современный Лос-Анджелес, чтобы найти Сару Коннор. Назовите фильм.',
    a: 'Терминатор',
    image: 'assets/cinema/cinema-200.jpg'
  },
  '1_2': {
    q: 'В канун Нового года истории нескольких людей переплетаются в разных городах России. Назовите серию фильмов.',
    a: 'Ёлки',
    image: 'assets/cinema/cinema-300.jpg'
  },
  '1_3': {
    q: 'Зелёный отшельник пытается испортить жителям городка Рождество, но меняет своё отношение к празднику. Назовите фильм.',
    a: 'Гринч',
    image: 'assets/cinema/cinema-400.jpg'
  },
  '1_4': {
    q: 'Как называется фильм, в котором главным героем становится персонаж русской народной сказки — Колобок?',
    a: 'Колобок',
    image: 'assets/cinema/cinema-500.jpg'
  },

  // Новогодние традиции
  // Новогодние традиции
  '3_0': {
    q: 'В какой стране существует традиция съедать 12 виноградин под бой курантов, загадывая желание на каждый месяц?',
    a: 'Испания'
  },
  '3_1': {
    q: 'В какой стране на Новый год существует традиция разбивать старую посуду у дверей друзей и близких?',
    a: 'Дания'
  },
  '3_2': {
    q: 'В какой стране Новый год встречают в белой одежде, а люди перепрыгивают через семь волн, загадывая желания?',
    a: 'Бразилия'
  },
  '3_3': {
    q: 'В какой стране существует новогодний обычай оставлять двери и окна открытыми, чтобы символически проводить старый год?',
    a: 'Филиппины'
  },
  '3_4': {
    q: 'В какой стране на Новый год принято подавать чечевицу, символизирующую богатство и достаток?',
    a: 'Италия'
  }
};

// Категории и вопросы второго раунда
const ROUND2_CATEGORIES = [
  'Сладости',
  'Ближе к правде',
  'Шлакоблокунь',
  'Анаграммы',
  'Угадай мелодию'
];

const ROUND2_QUESTIONS = {
  // Ближе к правде — длинные истории; ответы и объяснения только в панели ведущего
  '1_0': {
    q: 'Обычно кажется, что мамонты исчезли задолго до появления первых крупных древних цивилизаций. Но на одном из арктических островов небольшая популяция шерстистых мамонтов продолжала существовать ещё долго после того, как в Египте построили знаменитые пирамиды. Получается, что люди эпохи пирамид жили в одно время с последними мамонтами. Правда или ложь?',
    a: 'ПРАВДА. На острове Врангеля мамонты вымерли примерно 4 тысячи лет назад — уже после строительства египетских пирамид.'
  },
  '1_1': {
    q: 'В конце XIX века в американской аптеке начали продавать новый напиток. Его можно было купить за пять центов за стакан, и поначалу он продавался именно как аптечный напиток. Спустя несколько лет в Париже начали строить башню, которая стала одним из самых узнаваемых сооружений в мире. Получается, что этот напиток появился раньше Эйфелевой башни. Правда или ложь?',
    a: 'ПРАВДА. Coca-Cola появилась в 1886 году, а строительство Эйфелевой башни началось в 1887 году.'
  },
  '1_2': {
    q: 'В Финляндии проводят необычное соревнование: участники бегут по полосе препятствий, неся на себе напарницу или напарника. На пути встречаются водные участки и другие препятствия, а победителя определяют по времени. Самое удивительное — приз связан с весом человека, которого пронесли через всю трассу: победитель получает столько пива, сколько весит его напарница или напарник. Правда или ложь?',
    a: 'ПРАВДА. Это чемпионат по переносу жён в финском городе Сонкаярви. Среди призов действительно есть пиво, количество которого соответствует весу переносимого партнёра.'
  },
  '1_3': {
    q: 'Один из старейших университетов Европы начал преподавать студентам ещё в XI веке. При этом в Центральной Америке в то время уже существовала могущественная цивилизация ацтеков с огромной столицей, храмами и развитой системой управления. Значит, университет появился позже ацтекской столицы и уже существовавшей империи. Правда или ложь?',
    a: 'ЛОЖЬ. Преподавание в Оксфорде велось уже примерно в 1096 году. Теночтитлан, столица ацтеков, был основан значительно позже — в 1325 году.'
  },
  '1_4': {
    q: 'В середине XIX века в США жил и работал президент Авраам Линкольн. В это же время в Европе уже существовало устройство, которое позволяло передавать изображения по проводам на расстояние. А в Японии ещё сохранялся сословный класс самураев. Поэтому иногда рассказывают историю, будто один японский самурай отправил Линкольну факс. Утверждается, что это не шутка, а реальное историческое событие. Правда или ложь?',
    a: 'ЛОЖЬ. Технология факсимильной передачи действительно появилась в XIX веке, а эпохи Линкольна и последних самураев частично пересекались. Но достоверных свидетельств о таком сообщении нет — это выдуманная история.'
  },
  // Сладости — фотографии и ответы для ведущего
  '0_0': { q: '', a: 'Коровка', image: 'assets/sweets/sweets-500.jpg' },
  '0_1': { q: '', a: 'Пчёлка', image: 'assets/sweets/sweets-700.jpg' },
  '0_2': { q: '', a: 'Барбариска', image: 'assets/sweets/sweets-1000.jpg' },
  '0_3': { q: '', a: 'Раковые шейки', image: 'assets/sweets/sweets-1200.jpg' },
  '0_4': { q: '', a: 'Скелетоны', image: 'assets/sweets/sweets-1500.jpg' },
  // Шлакоблокунь — изображения с закрытой нижней подписью
  '2_0': { q: 'Кто изображён на картинке?', a: 'Батутка', image: 'assets/shlakobokun/shlak-100.jpg' },
  '2_1': { q: 'Кто изображён на картинке?', a: 'Шакалоша', image: 'assets/shlakobokun/shlak-200.jpg' },
  '2_2': { q: 'Кто изображён на картинке?', a: 'Пробелка', image: 'assets/shlakobokun/shlak-300.jpg' },
  '2_3': { q: 'Кто изображён на картинке?', a: 'Нептунец', image: 'assets/shlakobokun/shlak-400.jpg' },
  '2_4': { q: 'Кто изображён на картинке?', a: 'Мангалкин', image: 'assets/shlakobokun/shlak-500.jpg' },
  // Угадай мелодию — названия открываются ведущему
  '4_0': { q: 'Угадай мелодию', a: 'Асфальт' },
  '4_1': { q: 'Угадай мелодию', a: 'Династия' },
  '4_2': { q: 'Угадай мелодию', a: 'Ты не верь слезам' },
  '4_3': { q: 'Угадай мелодию', a: 'Три белых коня' },
  '4_4': { q: 'Угадай мелодию', a: 'Навсегда' },
  // Анаграммы — буквы перемешаны, ответы открываются ведущему
  '3_0': { q: 'ФАКРАИ', a: 'АФРИКА' },
  '3_1': { q: 'ТРОКРСЕ', a: 'ОРКЕСТР' },
  '3_2': { q: 'ИРРАТАТХКУЕ', a: 'АРХИТЕКТУРА' },
  '3_3': { q: 'ПДЛТЬРЕОААПВЕ', a: 'ПРЕПОДАВАТЕЛЬ' },
  '3_4': { q: 'РЬНМПРИЕДПЕИЛАТ', a: 'ПРЕДПРИНИМАТЕЛЬ' }
};

function getCategories(round) {
  return Number(round) === 2 ? ROUND2_CATEGORIES : CATEGORIES;
}

// Материалы финала. Для первых двух категорий используются загруженные изображения.
const FINAL_CONTENT = {
  0: { type: 'image', q: '', a: 'Норвегия', images: ['assets/final/banknote-hidden.jpg'], originalImage: 'assets/final/banknote-original.jpg' }, // Купюра
  1: { type: 'image', q: '', a: 'Анджелина Джоли', images: ['assets/final/eyes-1-hidden.jpg'], originalImage: 'assets/final/eyes-1-original.jpg' }, // По глазам
  2: { type: 'image', q: '', a: 'Дракон', images: ['assets/final/rebus-1.jpg'] }, // По фото
  3: { type: 'text', q: 'Человек заходит в комнату, в которой нет окон и дверей. В комнате находятся стол, зеркало и небольшая лужа воды. Через некоторое время человек спокойно выходит из комнаты, хотя никто ему не помогал, стены не ломали, а единственный выход всё это время оставался закрытым. Как ему удалось выбраться?', a: 'Это была не настоящая комната, а изображение комнаты — человек зашёл в неё мысленно, через воображение.' }  // Рандомные вопросы
};

let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function playTone(freq, duration, type, volume) {
  try {
    const ctx = getAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.value = volume || 0.25;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}
function playCorrect() {
  playTone(523, 0.12, 'sine', 0.3);
  setTimeout(() => playTone(659, 0.12, 'sine', 0.3), 100);
  setTimeout(() => playTone(784, 0.25, 'sine', 0.35), 200);
}
function playWrong() {
  playTone(200, 0.15, 'sawtooth', 0.2);
  setTimeout(() => playTone(150, 0.3, 'sawtooth', 0.25), 120);
}
function playBuzz() {
  playTone(880, 0.08, 'square', 0.15);
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}
function getValues(round) {
  return ROUND_VALUES[round] || ROUND_VALUES[1];
}

const ROUND_MODIFIERS = {
  1: [
    { id: 'minus1000', title: '−1000 баллов', description: 'Игрок теряет 1000 баллов.' },
    { id: 'reverse', title: 'Смена знака', description: 'Все текущие баллы игрока меняют знак.' }
  ],
  2: [
    { id: 'plus1000', title: '+1000 баллов', description: 'Игрок получает 1000 баллов.' },
    { id: 'steal', title: 'Кража баллов', description: 'Выбери соперника и забери у него до 1000 баллов.' }
  ]
};

function createRoundBoard(round) {
  const values = getValues(round);
  const board = {};
  CATEGORIES.forEach((_, ci) => {
    values.forEach((val, vi) => {
      board[`${ci}_${vi}`] = { used: false, value: val };
    });
  });
  const available = Object.keys(board);
  const modifiers = [...(ROUND_MODIFIERS[round] || [])];
  if (Number(round) === 1 && board['0_2']) {
    board['0_2'].modifier = 'minus1000';
    const fixedIndex = modifiers.findIndex(item => item.id === 'minus1000');
    if (fixedIndex !== -1) modifiers.splice(fixedIndex, 1);
    available.splice(available.indexOf('0_2'), 1);
  }
  modifiers.forEach(modifier => {
    const index = Math.floor(Math.random() * available.length);
    const key = available.splice(index, 1)[0];
    board[key].modifier = modifier.id;
  });
  return board;
}
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&', '<': '<', '>': '>', '"': '"', "'": '&#39;'
  })[m]);
}

async function createGame() {
  const status = document.getElementById('status');
  status.textContent = 'Создаём...';
  status.style.color = '#f5d76e';
  try {
    if (typeof db === 'undefined' || !db) throw new Error('Firebase не загрузился');
    const room = generateRoomCode();
    const board = createRoundBoard(1);
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Таймаут')), 12000));
    const write = db.ref('rooms/' + room).set({
      created: Date.now(),
      board,
      players: {},
      state: {
        round: 1,
        phase: 'board',
        activeCell: null,
        buzzedBy: null,
        buzzLocked: false,
        lockedPlayers: [],
        finalCategory: null
      }
    });
    await Promise.race([write, timeout]);
    location.href = `host.html?room=${room}`;
  } catch (e) {
    console.error(e);
    status.style.color = '#e74c3c';
    status.textContent = 'Ошибка: ' + (e.message || '');
  }
}

async function joinGame() {
  const code = document.getElementById('room-code').value.trim().toUpperCase();
  const name = document.getElementById('player-name').value.trim();
  const status = document.getElementById('status');
  if (!code || !name) {
    status.textContent = 'Введи код и имя';
    status.style.color = '#e74c3c';
    return;
  }
  status.textContent = 'Подключаем...';
  status.style.color = '#f5d76e';
  try {
    if (typeof db === 'undefined' || !db) throw new Error('Firebase не загрузился');
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Таймаут')), 10000));
    const snap = await Promise.race([db.ref('rooms/' + code).once('value'), timeout]);
    if (!snap.exists()) {
      status.textContent = 'Комната не найдена';
      status.style.color = '#e74c3c';
      return;
    }
    const data = snap.val();
    const players = data.players || {};
    if (Object.keys(players).length >= MAX_PLAYERS) {
      status.textContent = 'Мест нет (макс. 3)';
      status.style.color = '#e74c3c';
      return;
    }
    for (const p of Object.values(players)) {
      if (p.name.toLowerCase() === name.toLowerCase()) {
        status.textContent = 'Имя занято';
        status.style.color = '#e74c3c';
        return;
      }
    }
    const playerId = 'p' + Date.now();
    await db.ref(`rooms/${code}/players/${playerId}`).set({
      name, score: 0, joined: Date.now(), finalBet: null, finalResult: null
    });
    location.href = `player.html?room=${code}&name=${encodeURIComponent(name)}&id=${playerId}`;
  } catch (e) {
    console.error(e);
    status.style.color = '#e74c3c';
    status.textContent = 'Ошибка: ' + (e.message || '');
  }
}

// ===== HOST =====
let hostRoom = null;
let currentValue = 0;
let forceClosed = false;
let lastPlayers = {};


// Заранее подготавливаем видео-мемы, пока ведущий находится на игровом поле.
let memePreloaders = [];
let memesPreloadStarted = false;
function preloadMemeVideos() {
  if (memesPreloadStarted) return;
  memesPreloadStarted = true;
  const sources = [
    'assets/memes/meme-100.mp4',
    'assets/memes/meme-200.mp4',
    'assets/memes/meme-300.mp4',
    'assets/memes/meme-400.mp4',
    'assets/memes/meme-500.mp4'
  ];
  memePreloaders = sources.map(src => {
    const video = document.createElement('video');
    video.preload = 'auto';
    video.muted = true;
    video.playsInline = true;
    video.src = src;
    video.load();
    return video;
  });
}

function startHost(room) {
  preloadMemeVideos();
  hostRoom = room;
  forceClosed = false;
  const rd = document.getElementById('room-display');
  if (rd) rd.textContent = room;

  db.ref('rooms/' + room).on('value', (snap) => {
    const data = snap.val();
    if (!data) return;
    lastPlayers = data.players || {};
    const state = data.state || {};
    const round = state.round || 1;
    const rdEl = document.getElementById('round-display');
    if (rdEl) {
      if (round === 1) rdEl.textContent = '1 раунд';
      else if (round === 2) rdEl.textContent = '2 раунд';
      else rdEl.textContent = 'ФИНАЛ';
    }
    renderPlayers(lastPlayers);

    if (state.phase === 'final_pick' || state.phase === 'final_betting' ||
        state.phase === 'final_question' || state.phase === 'final_review' || state.phase === 'final_done') {
      renderFinalHost(state, lastPlayers);
    } else {
      hideFinalPanel();
      renderBoard(data.board || {}, state);
      handleState(state);
    }
  });

  const btnR2 = document.getElementById('btn-round2');
  const btnF = document.getElementById('btn-final');
  if (btnR2) btnR2.onclick = () => goToRound(2);
  if (btnF) btnF.onclick = () => goToFinal();

  const audio = document.getElementById('question-audio');
  const musicToggle = document.getElementById('music-toggle');
  const musicStop = document.getElementById('music-stop');
  if (musicToggle && audio) musicToggle.onclick = async () => {
    if (!audio.src) return;
    if (audio.paused) {
      try {
        await audio.play();
        musicToggle.textContent = '⏸ Пауза';
      } catch (e) {
        musicToggle.textContent = '▶ Повторить';
        console.error('Не удалось воспроизвести аудио:', e);
      }
    } else {
      audio.pause();
      musicToggle.textContent = '▶ Продолжить';
    }
  };
  if (musicStop && audio) musicStop.onclick = () => {
    audio.pause();
    audio.currentTime = 0;
    if (musicToggle) musicToggle.textContent = '▶ Воспроизвести';
  };
  if (audio) audio.onended = () => {
    if (musicToggle) musicToggle.textContent = '▶ Воспроизвести';
  };

  const btnShowQ = document.getElementById('btn-show-final-q');
  if (btnShowQ) btnShowQ.onclick = () => showFinalQuestion();

  const btnApplyFinal = document.getElementById('btn-apply-final');
  if (btnApplyFinal) btnApplyFinal.onclick = async () => {
    if (!hostRoom) return;
    const snap = await db.ref(`rooms/${hostRoom}/state/phase`).once('value');
    if (snap.val() === 'final_review') {
      playVictorySound();
      await db.ref(`rooms/${hostRoom}/state/phase`).set('final_done');
    }
  };

  const btnController = document.getElementById('btn-final-controller');
  if (btnController) btnController.onclick = () => {
    const url = new URL('controller.html', location.href);
    url.searchParams.set('room', hostRoom);
    const popup = window.open(url.href, 'svoyakFinalController', 'width=520,height=640,resizable=yes,scrollbars=yes');
    if (!popup) alert('Разреши всплывающие окна для этого сайта и нажми кнопку ещё раз.');
    else popup.focus();
  };
}

function renderPlayers(players) {
  const bar = document.getElementById('players-bar');
  if (!bar) return;
  bar.innerHTML = '';
  Object.entries(players)
    .sort((a, b) => a[1].joined - b[1].joined)
    .forEach(([id, p]) => {
      const chip = document.createElement('div');
      chip.className = 'player-chip';
      chip.dataset.id = id;
      chip.innerHTML = `<div class="name">${escapeHtml(p.name)}</div><div class="score">${p.score}</div>`;
      bar.appendChild(chip);
    });
}

function renderBoard(board, state) {
  const el = document.getElementById('board');
  if (!el) return;
  el.style.display = '';
  const wrap = document.getElementById('board-wrap');
  if (wrap) wrap.style.display = '';

  const values = getValues(state.round || 1);
  const activeKey = state.activeCell;
  const needRedraw = el.children.length === 0 || el.dataset.round !== String(state.round || 1);

  if (needRedraw) {
    el.innerHTML = '';
    el.dataset.round = String(state.round || 1);
    el.className = 'board';
    getCategories(state.round).forEach((cat, ci) => {
      const label = document.createElement('div');
      label.className = 'cat-label';
      label.textContent = cat;
      el.appendChild(label);
      values.forEach((val, vi) => {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.key = `${ci}_${vi}`;
        cell.textContent = val;
        cell.onclick = () => openCell(ci, vi);
        el.appendChild(cell);
      });
    });
  }

  Object.entries(board).forEach(([key, cell]) => {
    const dom = el.querySelector(`[data-key="${key}"]`);
    if (!dom) return;
    if (cell.used) {
      dom.classList.add('used');
      dom.textContent = '';
    } else {
      dom.classList.remove('used');
      const [, vi] = key.split('_').map(Number);
      dom.textContent = values[vi] || cell.value;
    }
    if (key === activeKey && state.phase === 'question') {
      dom.classList.add('active');
    } else {
      dom.classList.remove('active');
    }
  });
}

function handleState(state) {
  window.currentHostState = state;
  const overlay = document.getElementById('question-overlay');
  const buzzStatus = document.getElementById('buzz-status');
  if (!overlay) return;

  document.querySelectorAll('.player-chip').forEach(c => c.classList.remove('buzzed'));

  if (forceClosed) {
    overlay.hidden = true;
    if (state.phase !== 'question' && state.phase !== 'final_question') forceClosed = false;
    return;
  }

  if (state.phase === 'question') {
    overlay.hidden = false;
    // При переходе из финала в обычный вопрос полностью убираем видео финала и его кнопки.
    const staleFinalVideo = document.getElementById('final-video');
    const staleFinalVideoButton = document.getElementById('final-video-continue');
    if (staleFinalVideo) {
      staleFinalVideo.pause();
      staleFinalVideo.removeAttribute('src');
      staleFinalVideo.load();
      staleFinalVideo.hidden = true;
    }
    if (staleFinalVideoButton) staleFinalVideoButton.hidden = true;
    const key = state.activeCell || '0_0';
    const [, vi] = key.split('_').map(Number);
    const values = getValues(state.round || 1);
    currentValue = values[vi] || 0;

    const textEl = document.getElementById('q-text');
    const ansEl = document.getElementById('q-answer');
    const questionSet = Number(state.round) === 2 ? ROUND2_QUESTIONS : QUESTIONS;
    const qa = questionSet[key] || { q: '', a: '' };
    const modifierId = state.activeModifier || null;
    const modifier = modifierId
      ? (ROUND_MODIFIERS[Number(state.round)] || []).find(item => item.id === modifierId)
      : null;
    const countryHint = document.getElementById('country-hint');
    const countryScenes = {
      '3_0': '<span class="scene-main">💃</span><span class="scene-side">🪭</span><span class="scene-back">🎸</span>',
      '3_1': '<span class="scene-main">🧜‍♀️</span><span class="scene-side">🧱</span><span class="scene-back">⛵</span>',
      '3_2': '<span class="scene-main">🗿</span><span class="scene-side">🪶</span><span class="scene-back">🎉</span>',
      '3_3': '<span class="scene-main">🚌</span><span class="scene-side">🏝️</span><span class="scene-back">🥭</span>',
      '3_4': '<span class="scene-main">🏛️</span><span class="scene-side">🚣</span><span class="scene-back">🍋</span>'
    };
    if (countryHint) {
      const scene = Number(state.round) === 1 ? countryScenes[key] : '';
      countryHint.innerHTML = scene || '';
      countryHint.hidden = !scene || Boolean(modifier);
      countryHint.dataset.questionKey = scene ? key : '';
      countryHint.classList.toggle('has-scene', Boolean(scene) && !modifier);
    }
    const imageEl = document.getElementById('q-image');
    overlay.classList.toggle('shlakobokun-question', Number(state.round) === 2 && key.startsWith('2_'));
    overlay.classList.toggle('normal-text-size', Number(state.round) === 2 && key.startsWith('1_'));
    const image2El = document.getElementById('q-image-2');
    const logicImages = document.getElementById('logic-images');
    if (logicImages) { logicImages.hidden = true; logicImages.innerHTML = ''; }
    const memeVideo = document.getElementById('meme-video');
    const memeVideoButton = document.getElementById('meme-video-play');
    const isMemeQuestion = Number(state.round) === 1 && key.startsWith('0_') && key !== '0_2';
    const memeFiles = [
      'assets/memes/meme-100.mp4',
      'assets/memes/meme-200.mp4',
      'assets/memes/meme-300.mp4',
      'assets/memes/meme-400.mp4',
      'assets/memes/meme-500.mp4'
    ];
    if (memeVideo && isMemeQuestion) {
      const source = memeFiles[vi];
      memeVideo.hidden = false;
      if (memeVideo.dataset.questionKey !== key) {
        memeVideo.pause();
        memeVideo.dataset.questionKey = key;
        // Декодируем и показываем первый кадр через короткое muted-воспроизведение.
        // Это надёжнее перемотки на фиксированную секунду: у MP4 могут отличаться таймкоды.
        memeVideo.onloadedmetadata = () => {
          memeVideo.currentTime = 0;
        };
        memeVideo.onloadeddata = () => {
          memeVideo.muted = true;
          const freezeFirstFrame = () => {
            memeVideo.pause();
            memeVideo.muted = false;
          };
          memeVideo.play().then(() => {
            if (typeof memeVideo.requestVideoFrameCallback === 'function') {
              memeVideo.requestVideoFrameCallback(freezeFirstFrame);
            } else {
              setTimeout(freezeFirstFrame, 120);
            }
          }).catch(err => {
            memeVideo.muted = false;
            console.warn('Не удалось предварительно показать первый кадр:', err);
          });
        };
        memeVideo.onerror = () => console.error(
          'Не удалось загрузить видео-мем:',
          source,
          memeVideo.error
        );
        memeVideo.src = source;
        memeVideo.load();
      }
      // Кнопка всегда видна на вопросе-меме; активируется после нажатия игрока.
      memeVideoButton.hidden = false;
      memeVideoButton.disabled = !state.buzzedBy;
      memeVideoButton.textContent = state.buzzedBy
        ? '▶ Включить видео'
        : 'Ожидаем ответ игрока…';
      memeVideoButton.onclick = () => {
        if (!state.buzzedBy) return;
        memeVideo.currentTime = 0;
        memeVideo.muted = false;
        memeVideo.play().then(() => {
          memeVideoButton.hidden = true;
        }).catch(err => {
          console.error('Не удалось запустить видео:', err);
          memeVideoButton.textContent = '▶ Повторить запуск';
          memeVideoButton.disabled = false;
        });
      };
    } else if (memeVideo) {
      memeVideo.pause();
      memeVideo.removeAttribute('src');
      memeVideo.load();
      memeVideo.dataset.questionKey = '';
      memeVideo.hidden = true;
      if (memeVideoButton) memeVideoButton.hidden = true;
    }
    // Сбрасываем изображения предыдущего вопроса, чтобы они не оставались в следующей категории.
    if (imageEl) {
      imageEl.hidden = true;
      imageEl.style.display = 'none';
      imageEl.onload = null;
      imageEl.onerror = null;
      imageEl.removeAttribute('src');
    }
    if (image2El) {
      image2El.hidden = true;
      image2El.style.display = 'none';
      image2El.onload = null;
      image2El.onerror = null;
      image2El.removeAttribute('src');
    }
    if (isMemeQuestion) {
      if (imageEl) { imageEl.hidden = true; imageEl.style.display = 'none'; }
      // Мемы используют видео вместо текста вопроса, но для ячейки 300
      // обязательно показываем плашку «МОДИФИКАТОР» до нажатия игрока.
      if (textEl) {
        textEl.hidden = !modifier;
        textEl.textContent = modifier
          ? (state.buzzedBy ? modifier.title + '\\n' + modifier.description : 'МОДИФИКАТОР')
          : '';
      }
    } else if (!modifier && Number(state.round) === 1 && key.startsWith('4_') && Array.isArray(qa.images) && logicImages) {
      if (imageEl) { imageEl.hidden = true; imageEl.style.display = 'none'; }
      if (image2El) { image2El.hidden = true; image2El.style.display = 'none'; }
      logicImages.innerHTML = qa.images.map((src, index) => `<img src="${src}" alt="Подсказка ${index + 1}" loading="eager">`).join('');
      logicImages.hidden = false;
      if (textEl) textEl.hidden = true;
    } else if (!modifier && qa.image && imageEl && ((Number(state.round) === 2 && (key.startsWith('0_') || key.startsWith('2_'))) || (Number(state.round) === 1 && (key.startsWith('0_') || key.startsWith('1_') || key.startsWith('4_'))))) {
      imageEl.onerror = function () {
        imageEl.hidden = true;
        if (textEl) { textEl.hidden = false; textEl.textContent = 'Не удалось загрузить изображение: ' + qa.image; }
      };
      imageEl.src = qa.image;
      imageEl.hidden = false;
      imageEl.style.display = 'block';
      if (textEl) textEl.hidden = true;
    } else {
      if (imageEl) { imageEl.hidden = true; imageEl.style.display = 'none'; imageEl.removeAttribute('src'); }
      if (textEl) {
        textEl.hidden = false;
        textEl.textContent = modifier
          ? (state.buzzedBy ? modifier.title + '\n' + modifier.description : 'МОДИФИКАТОР')
          : qa.q;
      }
    }
    if (ansEl) {
      ansEl.textContent = modifier ? 'Нажми Enter, чтобы применить модификатор.' : 'Ответ: ' + qa.a;
      ansEl.hidden = isMemeQuestion || !modifier || !state.buzzedBy;
    }

    const musicControls = document.getElementById('music-controls');
    const audio = document.getElementById('question-audio');
    const musicToggle = document.getElementById('music-toggle');
    const musicStop = document.getElementById('music-stop');
    const isMusicQuestion = Number(state.round) === 2 && key.startsWith('4_') && Boolean(questionSet[key]);
    if (musicControls) musicControls.hidden = !isMusicQuestion;
    if (audio && !isMusicQuestion) {
      audio.pause();
      audio.removeAttribute('src');
      audio.dataset.questionKey = '';
      if (musicToggle) musicToggle.textContent = '▶ Воспроизвести';
    } else if (audio && isMusicQuestion) {
      const trackNumber = Number(key.split('_')[1]) + 1;
      const source = `assets/uganda-melody/song${trackNumber}.mp3`;
      if (audio.dataset.questionKey !== key) {
        audio.pause();
        audio.src = source;
        audio.dataset.questionKey = key;
        audio.currentTime = 0;
        if (musicToggle) musicToggle.textContent = '▶ Воспроизвести';
      }
      if (musicToggle) musicToggle.textContent = audio.paused ? '▶ Воспроизвести' : '⏸ Пауза';
    }

    if (state.buzzedBy) {
      const chip = document.querySelector(`.player-chip[data-id="${state.buzzedBy}"]`);
      if (chip) {
        chip.classList.add('buzzed');
        const name = chip.querySelector('.name')?.textContent || '?';
        if (buzzStatus) {
          buzzStatus.textContent = name;
          buzzStatus.style.color = '#f5d76e';
        }
      }
    } else if (buzzStatus) {
      buzzStatus.textContent = '';
    }
  } else if (state.phase === 'final_question') {
    // Не переносим изображения логической категории из предыдущего раунда в финал.
    const logicImages = document.getElementById('logic-images');
    if (logicImages) {
      logicImages.innerHTML = '';
      logicImages.hidden = true;
      logicImages.style.display = 'none';
    }
    overlay.classList.remove('shlakobokun-question', 'normal-text-size');
    const countryHint = document.getElementById('country-hint');
    if (countryHint) { countryHint.hidden = true; countryHint.textContent = ''; }
    const memeVideo = document.getElementById('meme-video');
    const memeVideoButton = document.getElementById('meme-video-play');
    if (memeVideo) { memeVideo.pause(); memeVideo.hidden = true; }
    if (memeVideoButton) memeVideoButton.hidden = true;
    overlay.hidden = false;
    const ci = state.finalCategory ?? 0;
    const item = FINAL_CONTENT[ci] || { type: 'text', q: 'Материал финала не найден.', a: '' };
    const textEl = document.getElementById('q-text');
    const ansEl = document.getElementById('q-answer');
    const imageEl = document.getElementById('q-image');
    const image2El = document.getElementById('q-image-2');
    const finalVideo = document.getElementById('final-video');
    const finalVideoButton = document.getElementById('final-video-continue');
    const firstImage = item.images?.[0];
    const secondImage = item.images?.[1];
    if (imageEl) {
      imageEl.dataset.finalHiddenImage = firstImage || '';
      imageEl.dataset.finalOriginalImage = item.originalImage || '';
      imageEl.dataset.finalRevealed = '0';
      imageEl.onload = null;
      imageEl.onerror = null;
      if (firstImage) {
        imageEl.onerror = () => {
          imageEl.hidden = true;
          imageEl.style.display = 'none';
          if (textEl) {
            textEl.hidden = false;
            textEl.textContent = 'Не удалось загрузить изображение: ' + firstImage;
          }
        };
        imageEl.onload = () => { imageEl.hidden = false; imageEl.style.display = 'block'; };
        imageEl.src = new URL(firstImage, document.baseURI).href;
        imageEl.hidden = false;
        imageEl.style.display = 'block';
      } else {
        imageEl.removeAttribute('src');
        imageEl.hidden = true;
        imageEl.style.display = 'none';
      }
    }
    if (image2El) {
      image2El.onload = null;
      image2El.onerror = null;
      if (secondImage) {
        image2El.onerror = () => { image2El.hidden = true; image2El.style.display = 'none'; };
        image2El.onload = () => { image2El.hidden = false; image2El.style.display = 'block'; };
        image2El.src = new URL(secondImage, document.baseURI).href;
        image2El.hidden = false;
        image2El.style.display = 'block';
      } else {
        image2El.removeAttribute('src');
        image2El.hidden = true;
        image2El.style.display = 'none';
      }
    }
    if (textEl) {
      const finalText = state.finalQuestion || item.q || '';
      textEl.textContent = finalText;
      textEl.hidden = item.type === 'image' || item.type === 'images' || item.type === 'video';
      if (item.type === 'text') {
        textEl.hidden = false;
        textEl.style.display = 'block';
      }
    }
    if (finalVideo) {
      if (item.type === 'video') {
        finalVideo.hidden = false;
        if (finalVideo.dataset.finalCategory !== String(ci)) {
          finalVideo.pause();
          finalVideo.src = item.video;
          finalVideo.dataset.finalCategory = String(ci);
          finalVideo.dataset.cutReached = '0';
          finalVideo.currentTime = 0;
          if (finalVideoButton) {
            finalVideoButton.textContent = '▶ Запустить видео';
            finalVideoButton.hidden = true;
          }
          // Видео начинается автоматически при открытии финального вопроса.
          finalVideo.play().catch(err => {
            console.error('Не удалось автоматически запустить видео:', err);
            if (finalVideoButton) finalVideoButton.hidden = false;
          });
        }
        finalVideo.ontimeupdate = () => {
          if (item.pauseAt && finalVideo.currentTime >= item.pauseAt && finalVideo.dataset.cutReached !== '1') {
            finalVideo.pause();
            finalVideo.currentTime = item.pauseAt;
            finalVideo.dataset.cutReached = '1';
            if (finalVideoButton) {
              finalVideoButton.textContent = '▶ Продолжить';
              finalVideoButton.hidden = false;
            }
          }
        };
        if (finalVideoButton) {
          finalVideoButton.onclick = () => {
            if (finalVideo.dataset.cutReached === '1') {
              finalVideoButton.hidden = true;
              finalVideo.play().catch(err => console.error('Не удалось продолжить видео:', err));
            } else {
              finalVideoButton.hidden = true;
              finalVideo.play().catch(err => {
                console.error('Не удалось запустить видео:', err);
                finalVideoButton.textContent = '▶ Запустить видео';
                finalVideoButton.hidden = false;
              });
            }
          };
        }
      } else {
        finalVideo.pause();
        finalVideo.hidden = true;
        finalVideo.removeAttribute('src');
        finalVideo.dataset.finalCategory = '';
        finalVideo.dataset.cutReached = '0';
        if (finalVideoButton) finalVideoButton.hidden = true;
      }
    }
    if (ansEl) {
      ansEl.textContent = item.a ? 'Ответ: ' + item.a : '';
      ansEl.hidden = true;
    }
    const musicControls = document.getElementById('music-controls');
    if (musicControls) musicControls.hidden = true;
    if (buzzStatus) buzzStatus.textContent = '';
  } else {
    overlay.hidden = true;
    const audio = document.getElementById('question-audio');
    const musicControls = document.getElementById('music-controls');
    const musicToggle = document.getElementById('music-toggle');
    if (audio) { audio.pause(); audio.removeAttribute('src'); audio.dataset.questionKey = ''; }
    if (musicControls) musicControls.hidden = true;
    if (musicToggle) musicToggle.textContent = '▶ Воспроизвести';
    const ansEl = document.getElementById('q-answer');
    if (ansEl) ansEl.hidden = true;
  }
}

function hideFinalPanel() {
  const panel = document.getElementById('final-panel');
  if (panel) panel.hidden = true;
}

function playVictorySound() {
  try { const Ctx=window.AudioContext||window.webkitAudioContext; if(!Ctx)return; const ctx=new Ctx();
    [523.25,659.25,783.99,1046.5].forEach((freq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=freq;g.gain.setValueAtTime(.0001,ctx.currentTime+i*.19);g.gain.exponentialRampToValueAtTime(.13,ctx.currentTime+i*.19+.035);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+i*.19+.48);o.connect(g);g.connect(ctx.destination);o.start(ctx.currentTime+i*.19);o.stop(ctx.currentTime+i*.19+.5);});
    setTimeout(()=>ctx.close().catch(()=>{}),1800);
  } catch(e) { console.warn('Не удалось воспроизвести фанфары',e); }
}

function renderWinnerCeremony(players) {
  const scene=document.getElementById('winner-ceremony'), podium=document.getElementById('winner-podium'), confetti=document.getElementById('ceremony-confetti');
  if(!scene||!podium)return;
  const panel=document.getElementById('final-panel'), wrap=document.getElementById('board-wrap'), overlay=document.getElementById('question-overlay');
  if(panel)panel.hidden=true;if(wrap)wrap.style.display='none';if(overlay)overlay.hidden=true;scene.hidden=false;
  const entries=Object.entries(players||{}).sort((a,b)=>(b[1].score||0)-(a[1].score||0)), ordered=[entries[1],entries[0],entries[2]];
  [...podium.children].forEach((place,i)=>{const entry=ordered[i];place.querySelector('.podium-name').textContent=entry?entry[1].name:'—';place.querySelector('.podium-score').textContent=entry?`${entry[1].score||0} очков`:'';place.style.visibility=entry?'visible':'hidden';});
  if(confetti&&!confetti.childElementCount)for(let i=0;i<100;i++){const bit=document.createElement('i');bit.className='ceremony-piece';bit.style.left=(Math.random()*100)+'%';bit.style.animationDuration=(4+Math.random()*5)+'s';bit.style.animationDelay=(-Math.random()*8)+'s';bit.style.setProperty('--drift',((Math.random()-.5)*220)+'px');confetti.appendChild(bit);}
  const repeat=document.getElementById('btn-repeat-ceremony');if(repeat&&!repeat.dataset.bound){repeat.dataset.bound='1';repeat.onclick=()=>{scene.hidden=true;void scene.offsetWidth;renderWinnerCeremony(lastPlayers);playVictorySound();};}
}
function renderFinalHost(state, players) {
  const board = document.getElementById('board');
  const wrap = document.getElementById('board-wrap');
  const panel = document.getElementById('final-panel');
  const title = document.getElementById('final-panel-title');
  const betsEl = document.getElementById('final-bets');
  const btnShow = document.getElementById('btn-show-final-q');
  const btnController = document.getElementById('btn-final-controller');
  const btnApply = document.getElementById('btn-apply-final');
  const overlay = document.getElementById('question-overlay');

  if (btnController) btnController.hidden = false;
  if (btnApply) btnApply.hidden = state.phase !== 'final_review';

  if (state.phase === 'final_pick') {
    // Выбор категории
    if (wrap) wrap.style.display = '';
    if (board) {
      board.style.display = '';
      board.innerHTML = '';
      board.className = 'board final-cats';
      board.dataset.round = 'final';
      FINAL_CATEGORIES.forEach((cat, ci) => {
        const cell = document.createElement('div');
        cell.className = 'final-cat-cell';
        cell.textContent = cat;
        cell.onclick = () => pickFinalCategory(ci);
        board.appendChild(cell);
      });
    }
    if (panel) panel.hidden = true;
    if (overlay) overlay.hidden = true;
  } else if (state.phase === 'final_betting') {
    if (wrap) wrap.style.display = 'none';
    if (panel) panel.hidden = false;
    if (title) title.textContent = 'ФИНАЛ — ' + (FINAL_CATEGORIES[state.finalCategory] || '');
    if (overlay) overlay.hidden = true;

    const entries = Object.entries(players).sort((a, b) => a[1].joined - b[1].joined);
    let allBet = entries.length > 0;
    betsEl.innerHTML = '';
    entries.forEach(([id, p]) => {
      const row = document.createElement('div');
      row.className = 'final-bet-row';
      const bet = p.finalBet;
      const hasBet = bet !== null && bet !== undefined;
      if (!hasBet) allBet = false;
      row.innerHTML = `
        <span class="fb-name">${escapeHtml(p.name)}</span>
        <span class="fb-score">${p.score} очков</span>
        <span class="fb-bet ${hasBet ? 'ready' : ''}">${hasBet ? '✓ Ставка сделана' : 'Ждём ставку...'}</span>
      `;
      betsEl.appendChild(row);
    });
    if (btnShow) btnShow.hidden = !allBet;
  } else if (state.phase === 'final_question') {
    // Оценивание ответов доступно только на отдельной приватной странице-пульте.
    if (wrap) wrap.style.display = 'none';
    if (panel) panel.hidden = true;
    if (btnShow) btnShow.hidden = true;
    if (overlay) overlay.hidden = false;
    handleState(state);
  } else if (state.phase === 'final_review') {
    if (wrap) wrap.style.display = 'none';
    if (panel) panel.hidden = false;
    if (title) title.textContent = 'ВСЕ ОТВЕТЫ ПРОВЕРЕНЫ';
    if (overlay) overlay.hidden = true;
    if (btnShow) btnShow.hidden = true;
    if (betsEl) betsEl.innerHTML = '<div class="final-bet-row"><span class="fb-name">Ответы проверены. Нажми кнопку, чтобы объявить победителя.</span></div>';
    if (btnApply) btnApply.hidden = false;
  } else if (state.phase === 'final_done') {
    if (btnShow) btnShow.hidden = true;
    if (btnApply) btnApply.hidden = true;
    renderWinnerCeremony(players);
  }
}

async function pickFinalCategory(ci) {
  if (!hostRoom) return;
  // Сбросить ставки
  const snap = await db.ref(`rooms/${hostRoom}/players`).once('value');
  const players = snap.val() || {};
  const updates = {};
  Object.keys(players).forEach(id => {
    updates[`players/${id}/finalBet`] = null;
    updates[`players/${id}/finalResult`] = null;
    updates[`players/${id}/finalAnswer`] = null;
  });
  updates['state/phase'] = 'final_betting';
  updates['state/finalCategory'] = ci;
  updates['state/round'] = 'final';
  await db.ref('rooms/' + hostRoom).update(updates);
}

async function showFinalQuestion() {
  if (!hostRoom) return;
  forceClosed = false;
  const stateRef = db.ref(`rooms/${hostRoom}/state`);
  const snap = await stateRef.once('value');
  const state = snap.val() || {};
  const item = FINAL_CONTENT[state.finalCategory ?? 0] || { q: '', a: '' };
  await stateRef.update({
    phase: 'final_question',
    finalQuestion: item.q || '',
    finalAnswer: item.a || ''
  });
}

async function setFinalResult(playerId, result) {
  if (!hostRoom) return;
  try {
    const pSnap = await db.ref(`rooms/${hostRoom}/players/${playerId}`).once('value');
    const p = pSnap.val();
    if (!p || p.finalResult) return;

    const bet = p.finalBet || 0;
    let newScore = p.score || 0;
    if (result === 'ok') {
      newScore += bet;
      playCorrect();
    } else {
      newScore -= bet;
      playWrong();
    }

    await db.ref(`rooms/${hostRoom}/players/${playerId}`).update({
      score: newScore,
      finalResult: result
    });

    // Проверить все ли отмечены
    const allSnap = await db.ref(`rooms/${hostRoom}/players`).once('value');
    const all = allSnap.val() || {};
    const done = Object.values(all).every(pl => pl.finalResult === 'ok' || pl.finalResult === 'fail');
    if (done) {
      await db.ref(`rooms/${hostRoom}/state`).update({ phase: 'final_review' });
    }
  } catch (e) {
    console.error(e);
  }
}

async function openCell(ci, vi) {
  if (!hostRoom) return;
  forceClosed = false;
  const ansEl = document.getElementById('q-answer');
  if (ansEl) ansEl.hidden = true;
  const key = `${ci}_${vi}`;
  try {
    const snap = await db.ref(`rooms/${hostRoom}/board/${key}`).once('value');
    if (snap.val()?.used) return;
    const cell = snap.val() || {};
    const roundSnap = await db.ref(`rooms/${hostRoom}/state/round`).once('value');
    const round = Number(roundSnap.val()) || 1;
    const questionSet = round === 2 ? ROUND2_QUESTIONS : QUESTIONS;
    const qa = questionSet[key] || { q: '', a: '' };
    await db.ref(`rooms/${hostRoom}/state`).update({
      phase: 'question',
      activeCell: key,
      activeModifier: round === 1 && key === '0_2' ? 'minus1000' : (cell.modifier || null),
      activeQuestion: qa.q || '',
      activeAnswer: qa.a || '',
      buzzedBy: null,
      buzzLocked: false,
      lockedPlayers: []
    });
  } catch (e) {
    console.error('openCell', e);
  }
}

async function awardPoints(sign) {
  if (!hostRoom) return;
  try {
    const state = (await db.ref(`rooms/${hostRoom}/state`).once('value')).val();
    if (!state?.buzzedBy || state.phase !== 'question') return;
    if (state.activeModifier) {
      if (sign < 0) return;
      await applyModifier(state);
      return;
    }
    const playerId = state.buzzedBy;
    const playerRef = db.ref(`rooms/${hostRoom}/players/${playerId}/score`);
    const score = (await playerRef.once('value')).val() || 0;
    await playerRef.set(score + sign * currentValue);
    if (sign > 0) {
      playCorrect();
      await db.ref(`rooms/${hostRoom}/board/${state.activeCell}/used`).set(true);
      closeQuestion();
    } else {
      playWrong();
      const locked = state.lockedPlayers || [];
      if (!locked.includes(playerId)) locked.push(playerId);
      await db.ref(`rooms/${hostRoom}/state`).update({
        buzzedBy: null,
        buzzLocked: false,
        lockedPlayers: locked
      });
    }
  } catch (e) {
    console.error('awardPoints', e);
  }
}

async function applyModifier(state) {
  const playerId = state.buzzedBy;
  const playerRef = db.ref(`rooms/${hostRoom}/players/${playerId}`);
  const playerSnap = await playerRef.once('value');
  const player = playerSnap.val();
  if (!player) return;

  if (state.activeModifier === 'plus1000') {
    await playerRef.child('score').set((player.score || 0) + 1000);
  } else if (state.activeModifier === 'minus1000') {
    await playerRef.child('score').set((player.score || 0) - 1000);
  } else if (state.activeModifier === 'reverse') {
    await playerRef.child('score').set(-1 * (player.score || 0));
  } else if (state.activeModifier === 'steal') {
    const opponents = Object.entries(lastPlayers).filter(([id]) => id !== playerId);
    if (!opponents.length) {
      alert('Нет соперников, у которых можно украсть баллы.');
      return;
    }
    const choices = opponents.map(([id, p], i) => `${i + 1}. ${p.name} — ${p.score || 0} баллов`).join('\n');
    const answer = prompt('У кого украсть до 1000 баллов? Введи номер игрока:\n' + choices);
    const choice = Number(answer) - 1;
    if (answer === null || !Number.isInteger(choice) || choice < 0 || choice >= opponents.length) return;
    const [targetId, target] = opponents[choice];
    const stolen = Math.min(1000, Math.max(0, target.score || 0));
    if (stolen > 0) {
      await db.ref(`rooms/${hostRoom}/players/${targetId}/score`).set((target.score || 0) - stolen);
      await playerRef.child('score').set((player.score || 0) + stolen);
    }
  }

  playCorrect();
  await db.ref(`rooms/${hostRoom}/board/${state.activeCell}/used`).set(true);
  closeQuestion();
}

async function resetBuzz() {
  if (!hostRoom) return;
  try {
    await db.ref(`rooms/${hostRoom}/state`).update({ buzzedBy: null, buzzLocked: false });
  } catch (e) {
    console.error(e);
  }
}

function closeQuestion() {
  forceClosed = true;
  const overlay = document.getElementById('question-overlay');
  if (overlay) overlay.hidden = true;
  const ansEl = document.getElementById('q-answer');
  if (ansEl) ansEl.hidden = true;
  if (!hostRoom) return;
  db.ref(`rooms/${hostRoom}/state`).once('value').then(snap => {
    const state = snap.val() || {};
    // В финале Esc только прячет вопрос визуально, фазу не сбрасываем в board
    if (state.phase === 'final_question') {
      forceClosed = false;
      return;
    }
    const activeCell = state.activeCell;
    const updates = {
      'state/phase': 'board',
      'state/activeCell': null,
      'state/buzzedBy': null,
      'state/buzzLocked': false,
      'state/lockedPlayers': []
    };
    // Закрытый вопрос считается использованным и больше не открывается.
    if (activeCell) updates[`board/${activeCell}/used`] = true;
    const memeVideo = document.getElementById('meme-video');
    const memeVideoButton = document.getElementById('meme-video-play');
    if (memeVideo) {
      memeVideo.pause();
      memeVideo.currentTime = 0;
      memeVideo.hidden = true;
      memeVideo.removeAttribute('src');
      memeVideo.dataset.questionKey = '';
    }
    if (memeVideoButton) memeVideoButton.hidden = true;
    return db.ref(`rooms/${hostRoom}`).update(updates);
  }).then(() => { forceClosed = false; }).catch(e => console.error(e));
}

async function goToRound(round) {
  if (!hostRoom) return;
  if (!confirm('Перейти ко 2 раунду?')) return;
  const board = createRoundBoard(round);
  await db.ref('rooms/' + hostRoom).update({
    board,
    state: {
      round,
      phase: 'board',
      activeCell: null,
      buzzedBy: null,
      buzzLocked: false,
      lockedPlayers: [],
      finalCategory: null
    }
  });
}

async function goToFinal() {
  if (!hostRoom) return;
  if (!confirm('Перейти к финалу?')) return;
  // Сброс ставок
  const snap = await db.ref(`rooms/${hostRoom}/players`).once('value');
  const players = snap.val() || {};
  const updates = {
    'state/round': 'final',
    'state/phase': 'final_pick',
    'state/finalCategory': null,
    'state/activeCell': null,
    'state/buzzedBy': null,
    'state/buzzLocked': false,
    'state/lockedPlayers': []
  };
  Object.keys(players).forEach(id => {
    updates[`players/${id}/finalBet`] = null;
    updates[`players/${id}/finalResult`] = null;
    updates[`players/${id}/finalAnswer`] = null;
  });
  await db.ref('rooms/' + hostRoom).update(updates);
}

// ===== PLAYER =====
let playerRoom = null;
let playerId = null;

function startPlayer(room, name) {
  playerRoom = room;
  const params = new URLSearchParams(location.search);
  playerId = params.get('id');
  document.getElementById('my-name').textContent = name;
  document.getElementById('room-code-display').textContent = room;

  const btn = document.getElementById('buzz-btn');
  const feedback = document.getElementById('buzz-feedback');
  const modifierDisplay = document.getElementById('modifier-display');
  const buzzArea = document.getElementById('buzz-area');
  const finalArea = document.getElementById('final-bet-area');
  const betForm = document.getElementById('bet-form');
  const betDone = document.getElementById('bet-done');
  const finalHint = document.getElementById('final-hint');
  const betInput = document.getElementById('bet-input');
  const maxBet = document.getElementById('max-bet');
  const betSubmit = document.getElementById('bet-submit');
  const myBetDisplay = document.getElementById('my-bet-display');

  let myScore = 0;

  db.ref(`rooms/${room}/players/${playerId}`).on('value', snap => {
    const p = snap.val() || {};
    myScore = p.score || 0;
    document.getElementById('my-score').textContent = myScore;
    if (p.finalBet !== null && p.finalBet !== undefined) {
      if (myBetDisplay) myBetDisplay.textContent = p.finalBet;
    }
  });

  db.ref(`rooms/${room}/state`).on('value', snap => {
    const state = snap.val() || {};
    const phase = state.phase;

    // Финальные фазы
    if (phase === 'final_pick' || phase === 'final_betting' ||
        phase === 'final_question' || phase === 'final_review' || phase === 'final_done') {
      if (buzzArea) buzzArea.hidden = true;
      if (finalArea) finalArea.hidden = false;

      if (phase === 'final_pick') {
        const answerArea = document.getElementById('final-answer-area');
        if (answerArea) answerArea.hidden = true;
        if (finalHint) finalHint.textContent = 'Жди выбор категории...';
        if (betForm) betForm.hidden = true;
        if (betDone) betDone.hidden = true;
      } else if (phase === 'final_betting') {
        db.ref(`rooms/${room}/players/${playerId}/finalBet`).once('value').then(bSnap => {
          const bet = bSnap.val();
          if (bet !== null && bet !== undefined) {
            if (betForm) betForm.hidden = true;
            if (betDone) betDone.hidden = false;
            if (myBetDisplay) myBetDisplay.textContent = bet;
            if (finalHint) finalHint.textContent = '';
          } else {
            if (finalHint) finalHint.textContent = 'Категория выбрана! Сделай ставку';
            if (betForm) betForm.hidden = false;
            if (betDone) betDone.hidden = true;
            if (maxBet) maxBet.textContent = Math.max(0, myScore);
            if (betInput) {
              betInput.max = Math.max(0, myScore);
              betInput.value = 0;
            }
          }
        });
      } else if (phase === 'final_question') {
        if (betForm) betForm.hidden = true;
        if (betDone) betDone.hidden = true;
        if (finalHint) finalHint.textContent = 'Введи ответ и отправь его ведущему.';
        const answerArea = document.getElementById('final-answer-area');
        const answerInput = document.getElementById('final-answer-input');
        const answerSubmit = document.getElementById('final-answer-submit');
        const answerSent = document.getElementById('final-answer-sent');
        if (answerArea) answerArea.hidden = false;
        db.ref(`rooms/${room}/players/${playerId}/finalAnswer`).once('value').then(aSnap => {
          const submitted = aSnap.val();
          if (submitted !== null && submitted !== undefined) {
            if (answerInput) { answerInput.value = submitted; answerInput.disabled = true; }
            if (answerSubmit) answerSubmit.disabled = true;
            if (answerSent) answerSent.hidden = false;
          } else {
            if (answerInput) answerInput.disabled = false;
            if (answerSubmit) answerSubmit.disabled = false;
            if (answerSent) answerSent.hidden = true;
          }
        });
      } else if (phase === 'final_review') {
        const answerArea = document.getElementById('final-answer-area');
        if (answerArea) answerArea.hidden = true;
        if (betForm) betForm.hidden = true;
        if (betDone) betDone.hidden = true;
        if (finalHint) finalHint.textContent = 'Ответы проверены. Жди объявления победителя!';
      } else if (phase === 'final_done') {
        const answerArea = document.getElementById('final-answer-area');
        if (answerArea) answerArea.hidden = true;
        if (betForm) betForm.hidden = true;
        if (betDone) betDone.hidden = true;
        if (finalHint) finalHint.textContent = 'Игра окончена!';
      }
      return;
    }

    // Обычная игра
    if (buzzArea) buzzArea.hidden = false;
    if (finalArea) finalArea.hidden = true;

    const modifier = state.activeModifier
      ? (ROUND_MODIFIERS[Number(state.round)] || []).find(item => item.id === state.activeModifier)
      : null;
    if (modifierDisplay) {
      modifierDisplay.hidden = !(phase === 'question' && modifier && state.buzzedBy);
      modifierDisplay.textContent = modifier && state.buzzedBy
        ? modifier.title + '\n' + modifier.description
        : '';
    }

    const locked = state.lockedPlayers || [];
    if (state.phase !== 'question') {
      btn.disabled = true;
      btn.classList.remove('won', 'lost');
      btn.textContent = 'ЖДИ...';
      feedback.textContent = '';
      return;
    }
    if (locked.includes(playerId)) {
      btn.disabled = true;
      btn.classList.add('lost');
      btn.classList.remove('won');
      btn.textContent = '—';
      feedback.textContent = 'Ты уже отвечал';
      feedback.style.color = '#e74c3c';
      return;
    }
    if (state.buzzLocked) {
      btn.disabled = true;
      if (state.buzzedBy === playerId) {
        btn.classList.add('won');
        btn.classList.remove('lost');
        btn.textContent = 'ТЫ!';
        feedback.textContent = 'Ты первый! Отвечай';
        feedback.style.color = '#2ecc71';
      } else {
        btn.classList.add('lost');
        btn.classList.remove('won');
        btn.textContent = '—';
        feedback.textContent = 'Кто-то уже нажал';
        feedback.style.color = '#e74c3c';
      }
    } else {
      btn.disabled = false;
      btn.classList.remove('won', 'lost');
      btn.textContent = 'ЖМИ!';
      feedback.textContent = '';
    }
  });

  btn.onclick = buzz;

  if (betSubmit) {
    betSubmit.onclick = async () => {
      let bet = parseInt(betInput.value, 10);
      if (isNaN(bet) || bet < 0) bet = 0;
      if (bet > myScore) bet = myScore;
      const betRef = db.ref(`rooms/${playerRoom}/players/${playerId}/finalBet`);
      await betRef.transaction(current => current === null || current === undefined ? bet : undefined);
      if (betForm) betForm.hidden = true;
      if (betDone) betDone.hidden = false;
      if (myBetDisplay) myBetDisplay.textContent = bet;
    };
  }

  const finalAnswerInput = document.getElementById('final-answer-input');
  const finalAnswerSubmit = document.getElementById('final-answer-submit');
  if (finalAnswerSubmit && finalAnswerInput) {
    finalAnswerSubmit.onclick = async () => {
      const answer = finalAnswerInput.value.trim();
      if (!answer) {
        if (finalHint) finalHint.textContent = 'Сначала введи ответ.';
        return;
      }
      finalAnswerSubmit.disabled = true;
      const answerRef = db.ref(`rooms/${playerRoom}/players/${playerId}/finalAnswer`);
      try {
        const result = await answerRef.transaction(current => current === null || current === undefined ? answer : undefined);
        if (result.committed) {
          finalAnswerInput.disabled = true;
          const sent = document.getElementById('final-answer-sent');
          if (sent) sent.hidden = false;
          if (finalHint) finalHint.textContent = 'Ответ отправлен. Изменить его нельзя.';
        } else {
          finalAnswerSubmit.disabled = true;
          finalAnswerInput.disabled = true;
          if (finalHint) finalHint.textContent = 'Ответ уже был отправлен.';
        }
      } catch (error) {
        finalAnswerSubmit.disabled = false;
        if (finalHint) finalHint.textContent = 'Не удалось отправить ответ. Проверь подключение.';
      }
    };
  }
}

async function buzz() {
  playBuzz();
  await db.ref(`rooms/${playerRoom}/state`).transaction(state => {
    if (!state) return state;
    if (state.phase !== 'question') return;
    if (state.buzzLocked) return;
    if ((state.lockedPlayers || []).includes(playerId)) return;
    state.buzzLocked = true;
    state.buzzedBy = playerId;
    return state;
  });
}
