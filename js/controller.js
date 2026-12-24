const CONTROLLER_FINAL_QUESTIONS = {
  0: { q: 'Я карта', a: 'Куба' },
  1: { q: 'ИИ', a: 'Первая фотография создана искусственным интеллектом.' },
  2: { q: 'Что было дальше?', a: 'Фиксированный ответ не задан — оцените ответ игрока по видео.' },
  3: { q: 'Обман зрения', a: 'Материал категории ещё не добавлен.' }
};

const controllerParams = new URLSearchParams(location.search);
const controllerRoom = controllerParams.get('room');
const statusEl = document.getElementById('controller-status');
const playersEl = document.getElementById('controller-players');
const questionEl = document.getElementById('controller-question');

function controllerEscape(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

if (!controllerRoom) {
  statusEl.textContent = 'Не указан код комнаты. Откройте пульт по ссылке с ?room=КОД.';
} else {
  document.getElementById('controller-room').textContent = controllerRoom;
  if (typeof db === 'undefined' || !db) {
    statusEl.textContent = 'Не удалось подключиться к Firebase.';
  } else {
    db.ref('rooms/' + controllerRoom).on('value', snap => {
      const data = snap.val();
      if (!data) {
        statusEl.textContent = 'Комната не найдена.';
        playersEl.innerHTML = '';
        return;
      }
      const state = data.state || {};
      const players = data.players || {};
      if (state.phase === 'final_question') {
        statusEl.textContent = 'Финал: отметьте ответы игроков. Здесь же можно вручную менять баллы.';
        const qa = CONTROLLER_FINAL_QUESTIONS[state.finalCategory ?? 0];
        questionEl.textContent = qa ? 'Ответ для ведущего: ' + qa.a : '';
      } else if (state.phase === 'final_done') {
        statusEl.textContent = 'Финал завершён. Можно проверить и при необходимости исправить итоговые баллы.';
        questionEl.textContent = '';
      } else {
        statusEl.textContent = 'Пульт активен. Баллы можно менять в любой момент игры.';
        questionEl.textContent = '';
      }
      renderControllerPlayers(players, state.phase);
    });
  }
}

function renderControllerPlayers(players, phase) {
  const entries = Object.entries(players).sort((a, b) => (a[1].joined || 0) - (b[1].joined || 0));
  playersEl.innerHTML = '';
  if (!entries.length) {
    playersEl.textContent = 'В комнате пока нет игроков.';
    return;
  }
  entries.forEach(([id, player]) => {
    const row = document.createElement('section');
    row.className = 'controller-row';

    const main = document.createElement('div');
    main.className = 'controller-main';
    const name = document.createElement('div');
    name.className = 'controller-name';
    name.textContent = player.name || 'Игрок';
    const meta = document.createElement('div');
    meta.className = 'controller-meta';
    meta.textContent = 'Текущий счёт: ' + (Number(player.score) || 0) +
      (phase === 'final_betting' || phase === 'final_question' || phase === 'final_done'
        ? ' · Ставка: ' + (player.finalBet ?? 0) : '');
    main.append(name, meta);

    const tools = document.createElement('div');
    tools.className = 'score-tools';
    const amount = document.createElement('input');
    amount.type = 'number';
    amount.min = '0';
    amount.step = '1';
    amount.placeholder = 'Баллы';
    amount.setAttribute('aria-label', 'Количество баллов для изменения счёта ' + (player.name || 'игрока'));
    const add = document.createElement('button');
    add.className = 'btn success';
    add.textContent = '+ Начислить';
    add.onclick = () => changeControllerScore(id, amount.value, 1);
    const subtract = document.createElement('button');
    subtract.className = 'btn danger';
    subtract.textContent = '− Снять';
    subtract.onclick = () => changeControllerScore(id, amount.value, -1);
    tools.append(amount, add, subtract);
    main.appendChild(tools);

    const actions = document.createElement('div');
    actions.className = 'controller-actions';
    if (phase === 'final_question' && !player.finalResult) {
      const yes = document.createElement('button');
      yes.className = 'btn success';
      yes.textContent = 'Верно';
      yes.onclick = () => markControllerResult(id, 'ok');
      const no = document.createElement('button');
      no.className = 'btn danger';
      no.textContent = 'Неверно';
      no.onclick = () => markControllerResult(id, 'fail');
      actions.append(yes, no);
    } else if (player.finalResult === 'ok') {
      const result = document.createElement('span');
      result.className = 'controller-done';
      result.textContent = '✓ Верно';
      actions.appendChild(result);
    } else if (player.finalResult === 'fail') {
      const result = document.createElement('span');
      result.className = 'controller-wrong';
      result.textContent = '✗ Неверно';
      actions.appendChild(result);
    }
    row.append(main, actions);
    playersEl.appendChild(row);
  });
}

async function changeControllerScore(playerId, rawAmount, direction) {
  const amount = Math.floor(Number(rawAmount));
  if (!Number.isFinite(amount) || amount <= 0) {
    statusEl.textContent = 'Введи количество баллов больше нуля.';
    return;
  }
  const scoreRef = db.ref('rooms/' + controllerRoom + '/players/' + playerId + '/score');
  try {
    await scoreRef.transaction(current => (Number(current) || 0) + direction * amount);
    statusEl.textContent = direction > 0 ? 'Баллы начислены.' : 'Баллы сняты.';
  } catch (error) {
    console.error(error);
    statusEl.textContent = 'Не удалось изменить баллы. Проверьте подключение.';
  }
}

async function markControllerResult(playerId, result) {
  const playerRef = db.ref('rooms/' + controllerRoom + '/players/' + playerId);
  try {
    await playerRef.transaction(player => {
      if (!player || player.finalResult) return;
      const bet = Number(player.finalBet) || 0;
      player.score = (Number(player.score) || 0) + (result === 'ok' ? bet : -bet);
      player.finalResult = result;
      return player;
    });
    const allSnap = await db.ref('rooms/' + controllerRoom + '/players').once('value');
    const all = allSnap.val() || {};
    const entries = Object.values(all);
    if (entries.length && entries.every(p => p.finalResult === 'ok' || p.finalResult === 'fail')) {
      await db.ref('rooms/' + controllerRoom + '/state').update({ phase: 'final_done' });
    }
  } catch (error) {
    console.error(error);
    statusEl.textContent = 'Не удалось сохранить оценку. Проверьте подключение.';
  }
}
