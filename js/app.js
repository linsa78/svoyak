// ===== Константы =====
const CATEGORIES = ['Категория 1', 'Категория 2', 'Категория 3', 'Категория 4', 'Категория 5', 'Категория 6'];
const VALUES = [100, 200, 300, 400, 500];
const MAX_PLAYERS = 3;

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

// ===== LANDING =====
async function createGame() {
  const status = document.getElementById('status');
  status.textContent = 'Создаём...';
  status.style.color = '#f5d76e';

  try {
    if (typeof db === 'undefined' || !db) {
      throw new Error('Firebase не загрузился. Обнови страницу.');
    }

    const room = generateRoomCode();
    const board = {};
    CATEGORIES.forEach((cat, ci) => {
      VALUES.forEach((val, vi) => {
        board[`${ci}_${vi}`] = { used: false, value: val };
      });
    });

    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Таймаут. Firebase не отвечает.')), 12000)
    );

    const write = db.ref('rooms/' + room).set({
      created: Date.now(),
      board,
      players: {},
      state: {
        phase: 'board',
        activeCell: null,
        buzzedBy: null,
        buzzLocked: false
      }
    });

    await Promise.race([write, timeout]);

    location.href = `host.html?room=${room}`;
  } catch (e) {
    console.error('Create game error:', e);
    status.style.color = '#e74c3c';
    status.textContent = 'Ошибка: ' + (e.message || 'неизвестная');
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
    if (typeof db === 'undefined' || !db) {
      throw new Error('Firebase не загрузился');
    }

    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Таймаут подключения')), 10000)
    );

    const snap = await Promise.race([
      db.ref('rooms/' + code).once('value'),
      timeout
    ]);

    if (!snap.exists()) {
      status.textContent = 'Комната не найдена';
      status.style.color = '#e74c3c';
      return;
    }

    const data = snap.val();
    const players = data.players || {};
    const count = Object.keys(players).length;

    if (count >= MAX_PLAYERS) {
      status.textContent = 'Мест нет (макс. 3 игрока)';
      status.style.color = '#e74c3c';
      return;
    }

    for (const p of Object.values(players)) {
      if (p.name.toLowerCase() === name.toLowerCase()) {
        status.textContent = 'Такое имя уже занято';
        status.style.color = '#e74c3c';
        return;
      }
    }

    const playerId = 'p' + Date.now();
    await db.ref(`rooms/${code}/players/${playerId}`).set({
      name,
      score: 0,
      joined: Date.now()
    });

    location.href = `player.html?room=${code}&name=${encodeURIComponent(name)}&id=${playerId}`;
  } catch (e) {
    console.error(e);
    status.style.color = '#e74c3c';
    status.textContent = 'Ошибка: ' + (e.message || 'подключения');
  }
}

// ===== HOST =====
let hostRoom = null;
let currentValue = 0;
let forceClosed = false; // чтобы окно не открывалось обратно

function startHost(room) {
  hostRoom = room;
  forceClosed = false;

  const el1 = document.getElementById('room-display');
  const el2 = document.getElementById('room-display-q');
  if (el1) el1.textContent = room;
  if (el2) el2.textContent = room;

  db.ref('rooms/' + room).on('value', (snap) => {
    const data = snap.val();
    if (!data) return;

    renderPlayers(data.players || {});
    renderBoard(data.board || {});
    handleState(data.state || {});
  });

  const btnCorrect = document.getElementById('btn-correct');
  const btnWrong = document.getElementById('btn-wrong');
  const btnReset = document.getElementById('btn-reset-buzz');
  const btnClose = document.getElementById('btn-close');

  if (btnCorrect) btnCorrect.onclick = () => awardPoints(1);
  if (btnWrong) btnWrong.onclick = () => awardPoints(-1);
  if (btnReset) btnReset.onclick = () => resetBuzz();
  if (btnClose) btnClose.onclick = () => closeQuestion();
}

function renderPlayers(players) {
  const bar = document.getElementById('players-bar');
  if (!bar) return;
  bar.innerHTML = '';

  const list = Object.entries(players).sort((a, b) => a[1].joined - b[1].joined);

  list.forEach(([id, p]) => {
    const chip = document.createElement('div');
    chip.className = 'player-chip';
    chip.dataset.id = id;
    chip.innerHTML = `<div class="name">${escapeHtml(p.name)}</div><div class="score">${p.score}</div>`;
    bar.appendChild(chip);
  });
}

function renderBoard(board) {
  const el = document.getElementById('board');
  if (!el) return;

  if (el.children.length === 0) {
    CATEGORIES.forEach(cat => {
      const h = document.createElement('div');
      h.className = 'cat-header';
      h.textContent = cat;
      el.appendChild(h);
    });

    for (let vi = 0; vi < 5; vi++) {
      for (let ci = 0; ci < 6; ci++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.key = `${ci}_${vi}`;
        cell.textContent = VALUES[vi];
        cell.onclick = () => openCell(ci, vi);
        el.appendChild(cell);
      }
    }
  }

  Object.entries(board).forEach(([key, cell]) => {
    const dom = el.querySelector(`[data-key="${key}"]`);
    if (!dom) return;
    if (cell.used) {
      dom.classList.add('used');
      dom.textContent = '';
    }
  });
}

function handleState(state) {
  const overlay = document.getElementById('question-overlay');
  const buzzStatus = document.getElementById('buzz-status');
  if (!overlay) return;

  document.querySelectorAll('.player-chip').forEach(c => c.classList.remove('buzzed'));

  if (state.phase === 'question' && !forceClosed) {
    overlay.hidden = false;
    const [ci, vi] = (state.activeCell || '0_0').split('_').map(Number);
    const catEl = document.getElementById('q-category');
    const valEl = document.getElementById('q-value');
    if (catEl) catEl.textContent = CATEGORIES[ci] || '';
    if (valEl) valEl.textContent = VALUES[vi] || '';
    currentValue = VALUES[vi] || 0;

    if (state.buzzedBy) {
      const chip = document.querySelector(`.player-chip[data-id="${state.buzzedBy}"]`);
      if (chip) {
        chip.classList.add('buzzed');
        const name = chip.querySelector('.name')?.textContent || '?';
        if (buzzStatus) {
          buzzStatus.textContent = `Нажал: ${name}`;
          buzzStatus.style.color = '#f5d76e';
        }
      }
    } else {
      if (buzzStatus) {
        buzzStatus.textContent = 'Ожидаем нажатие...';
        buzzStatus.style.color = '#2ecc71';
      }
    }
  } else {
    overlay.hidden = true;
    // Если в базе уже board — сбрасываем флаг
    if (state.phase !== 'question') {
      forceClosed = false;
    }
  }
}

async function openCell(ci, vi) {
  if (!hostRoom) return;
  forceClosed = false; // разрешаем снова открывать

  const key = `${ci}_${vi}`;
  try {
    const cellRef = db.ref(`rooms/${hostRoom}/board/${key}`);
    const snap = await cellRef.once('value');
    if (snap.val()?.used) return;

    await db.ref(`rooms/${hostRoom}/state`).update({
      phase: 'question',
      activeCell: key,
      buzzedBy: null,
      buzzLocked: false
    });
  } catch (e) {
    console.error('openCell error:', e);
  }
}

async function awardPoints(sign) {
  if (!hostRoom) return;
  try {
    const stateSnap = await db.ref(`rooms/${hostRoom}/state`).once('value');
    const state = stateSnap.val();
    if (!state?.buzzedBy) return;

    const playerRef = db.ref(`rooms/${hostRoom}/players/${state.buzzedBy}/score`);
    const scoreSnap = await playerRef.once('value');
    const newScore = (scoreSnap.val() || 0) + sign * currentValue;
    await playerRef.set(newScore);

    if (sign > 0) {
      await db.ref(`rooms/${hostRoom}/board/${state.activeCell}/used`).set(true);
      closeQuestion();
    } else {
      resetBuzz();
    }
  } catch (e) {
    console.error('awardPoints error:', e);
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
    console.error('resetBuzz error:', e);
  }
}

function closeQuestion() {
  forceClosed = true;

  // Сразу прячем
  const overlay = document.getElementById('question-overlay');
  if (overlay) overlay.hidden = true;

  if (!hostRoom) return;

  // Пишем в Firebase
  db.ref(`rooms/${hostRoom}/state`).update({
    phase: 'board',
    activeCell: null,
    buzzedBy: null,
    buzzLocked: false
  }).then(() => {
    // Успешно записали — можно сбросить флаг
    forceClosed = false;
  }).catch(e => {
    console.error('closeQuestion firebase error:', e);
    // Даже при ошибке оставляем закрытым
  });
}

// ===== PLAYER =====
let playerRoom = null;
let playerId = null;
let playerName = null;

function startPlayer(room, name) {
  playerRoom = room;
  playerName = name;

  const params = new URLSearchParams(location.search);
  playerId = params.get('id');

  document.getElementById('my-name').textContent = name;
  document.getElementById('room-code-display').textContent = room;

  const btn = document.getElementById('buzz-btn');
  const feedback = document.getElementById('buzz-feedback');

  db.ref(`rooms/${room}/players/${playerId}/score`).on('value', (snap) => {
    document.getElementById('my-score').textContent = snap.val() || 0;
  });

  db.ref(`rooms/${room}/state`).on('value', (snap) => {
    const state = snap.val() || {};

    if (state.phase !== 'question') {
      btn.disabled = true;
      btn.classList.remove('won', 'lost');
      btn.textContent = 'ЖДИ...';
      feedback.textContent = '';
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
  const stateRef = db.ref(`rooms/${playerRoom}/state`);

  await stateRef.transaction((state) => {
    if (!state) return state;
    if (state.phase !== 'question') return;
    if (state.buzzLocked) return;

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
