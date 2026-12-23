const CATEGORIES = [
  'Категория 1',
  'Категория 2',
  'Категория 3',
  'Категория 4'
];

const ROUND_VALUES = {
  1: [100, 200, 300, 400, 500],
  2: [500, 700, 1000, 1200, 1500]
};

const MAX_PLAYERS = 3;

const QUESTIONS = {
  '0_0': { q: 'Кто режиссёр фильма «Титаник»?', a: 'Джеймс Кэмерон' },
  '0_1': { q: 'Как зовут главного героя «Матрицы»?', a: 'Нео' },
  '0_2': { q: 'В каком фильме «Я — твой отец»?', a: 'Звёздные войны' },
  '0_3': { q: 'Кто сыграл Джокера в «Тёмном рыцаре»?', a: 'Хит Леджер' },
  '0_4': { q: 'Фильм с 11 «Оскарами» в 1998?', a: 'Титаник' },
  '1_0': { q: 'Столица Франции?', a: 'Париж' },
  '1_1': { q: 'Самая длинная река в мире?', a: 'Нил / Амазонка' },
  '1_2': { q: 'Самая большая страна по площади?', a: 'Россия' },
  '1_3': { q: 'На каком материке Египет?', a: 'Африка' },
  '1_4': { q: 'Самая высокая гора?', a: 'Эверест' },
  '2_0': { q: 'Год начала Второй мировой?', a: '1939' },
  '2_1': { q: 'Первый президент США?', a: 'Вашингтон' },
  '2_2': { q: 'Год высадки на Луну?', a: '1969' },
  '2_3': { q: 'Жена Наполеона?', a: 'Жозефина' },
  '2_4': { q: 'Кто открыл Америку в 1492?', a: 'Колумб' },
  '3_0': { q: 'Формула воды?', a: 'H₂O' },
  '3_1': { q: 'Сколько планет в Солнечной системе?', a: '8' },
  '3_2': { q: 'Автор теории относительности?', a: 'Эйнштейн' },
  '3_3': { q: 'Какой газ мы вдыхаем?', a: 'Кислород' },
  '3_4': { q: 'Скорость света (км/с)?', a: '300 000' }
};

// ===== ЗВУКИ =====
let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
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
  // Радостный перезвон
  playTone(523, 0.12, 'sine', 0.3);
  setTimeout(() => playTone(659, 0.12, 'sine', 0.3), 100);
  setTimeout(() => playTone(784, 0.25, 'sine', 0.35), 200);
}

function playWrong() {
  // Низкий «ошибка»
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

async function createGame() {
  const status = document.getElementById('status');
  status.textContent = 'Создаём...';
  status.style.color = '#f5d76e';
  try {
    if (typeof db === 'undefined' || !db) throw new Error('Firebase не загрузился');
    const room = generateRoomCode();
    const values = getValues(1);
    const board = {};
    CATEGORIES.forEach((_, ci) => {
      values.forEach((val, vi) => {
        board[`${ci}_${vi}`] = { used: false, value: val };
      });
    });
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
        lockedPlayers: []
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
    await db.ref(`rooms/${code}/players/${playerId}`).set({ name, score: 0, joined: Date.now() });
    location.href = `player.html?room=${code}&name=${encodeURIComponent(name)}&id=${playerId}`;
  } catch (e) {
    console.error(e);
    status.style.color = '#e74c3c';
    status.textContent = 'Ошибка: ' + (e.message || '');
  }
}

let hostRoom = null;
let currentValue = 0;
let forceClosed = false;

function startHost(room) {
  hostRoom = room;
  forceClosed = false;
  const rd = document.getElementById('room-display');
  if (rd) rd.textContent = room;

  db.ref('rooms/' + room).on('value', (snap) => {
    const data = snap.val();
    if (!data) return;
    const round = data.state?.round || 1;
    const rdEl = document.getElementById('round-display');
    if (rdEl) rdEl.textContent = round === 1 ? '1 раунд' : round === 2 ? '2 раунд' : 'Финал';
    renderPlayers(data.players || {});
    renderBoard(data.board || {}, data.state || {});
    handleState(data.state || {});
  });

  const btnR2 = document.getElementById('btn-round2');
  const btnF = document.getElementById('btn-final');
  if (btnR2) btnR2.onclick = () => goToRound(2);
  if (btnF) btnF.onclick = () => goToFinal();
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

  const values = getValues(state.round || 1);
  const activeKey = state.activeCell;
  const needRedraw = el.children.length === 0 || el.dataset.round !== String(state.round || 1);

  if (needRedraw) {
    el.innerHTML = '';
    el.dataset.round = String(state.round || 1);
    CATEGORIES.forEach((cat, ci) => {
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
      if (!dom.textContent) dom.textContent = values[vi] || cell.value;
    }
    if (key === activeKey && state.phase === 'question') {
      dom.classList.add('active');
    } else {
      dom.classList.remove('active');
    }
  });
}

function handleState(state) {
  const overlay = document.getElementById('question-overlay');
  const buzzStatus = document.getElementById('buzz-status');
  if (!overlay) return;

  document.querySelectorAll('.player-chip').forEach(c => c.classList.remove('buzzed'));

  if (forceClosed) {
    overlay.hidden = true;
    if (state.phase !== 'question') forceClosed = false;
    return;
  }

  if (state.phase === 'question') {
    overlay.hidden = false;
    const key = state.activeCell || '0_0';
    const [ci, vi] = key.split('_').map(Number);
    const values = getValues(state.round || 1);
    currentValue = values[vi] || 0;

    const textEl = document.getElementById('q-text');
    const ansEl = document.getElementById('q-answer');
    const qa = QUESTIONS[key] || { q: 'Вопрос', a: '—' };
    if (textEl) textEl.textContent = qa.q;
    if (ansEl) ansEl.textContent = 'Ответ: ' + qa.a;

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
  } else {
    overlay.hidden = true;
    const ansEl = document.getElementById('q-answer');
    if (ansEl) ansEl.hidden = true;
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
    await db.ref(`rooms/${hostRoom}/state`).update({
      phase: 'question',
      activeCell: key,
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
    if (!state?.buzzedBy) return;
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

async function resetBuzz() {
  if (!hostRoom) return;
  try {
    await db.ref(`rooms/${hostRoom}/state`).update({
      buzzedBy: null,
      buzzLocked: false
    });
  } catch (e) {
    console.error('resetBuzz', e);
  }
}

function closeQuestion() {
  forceClosed = true;
  const overlay = document.getElementById('question-overlay');
  if (overlay) overlay.hidden = true;
  const ansEl = document.getElementById('q-answer');
  if (ansEl) ansEl.hidden = true;
  if (!hostRoom) return;
  db.ref(`rooms/${hostRoom}/state`).update({
    phase: 'board',
    activeCell: null,
    buzzedBy: null,
    buzzLocked: false,
    lockedPlayers: []
  }).then(() => { forceClosed = false; }).catch(e => console.error(e));
}

async function goToRound(round) {
  if (!hostRoom) return;
  if (!confirm('Перейти ко 2 раунду?')) return;
  const values = getValues(round);
  const board = {};
  CATEGORIES.forEach((_, ci) => {
    values.forEach((val, vi) => {
      board[`${ci}_${vi}`] = { used: false, value: val };
    });
  });
  await db.ref('rooms/' + hostRoom).update({
    board,
    state: {
      round,
      phase: 'board',
      activeCell: null,
      buzzedBy: null,
      buzzLocked: false,
      lockedPlayers: []
    }
  });
}

async function goToFinal() {
  if (!hostRoom) return;
  if (!confirm('Перейти к финалу?')) return;
  await db.ref(`rooms/${hostRoom}/state`).update({
    round: 'final',
    phase: 'final',
    activeCell: null,
    buzzedBy: null,
    buzzLocked: false,
    lockedPlayers: []
  });
  alert('Финал скоро.');
}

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

  db.ref(`rooms/${room}/players/${playerId}/score`).on('value', snap => {
    document.getElementById('my-score').textContent = snap.val() || 0;
  });

  db.ref(`rooms/${room}/state`).on('value', snap => {
    const state = snap.val() || {};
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

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&',
    '<': '<',
    '>': '>',
    '"': '"',
    "'": '&#39;'
  })[m]);
}
