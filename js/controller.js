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
        statusEl.textContent = 'Игроки отвечают вслух. Отметьте ответы ниже — эти отметки видны только на пульте.';
        const qa = CONTROLLER_FINAL_QUESTIONS[state.finalCategory ?? 0];
        questionEl.textContent = qa ? 'Ответ для ведущего: ' + qa.a : '';
        renderControllerPlayers(players);
      } else if (state.phase === 'final_done') {
        statusEl.textContent = 'Все ответы оценены. Итоги уже показаны на игровом экране.';
        questionEl.textContent = '';
        renderControllerPlayers(players);
      } else {
        statusEl.textContent = 'Пульт готов. Оценивание появится после показа финального вопроса.';
        questionEl.textContent = '';
        playersEl.innerHTML = '';
      }
    });
  }
}

function renderControllerPlayers(players) {
  const entries = Object.entries(players).sort((a, b) => (a[1].joined || 0) - (b[1].joined || 0));
  playersEl.innerHTML = '';
  if (!entries.length) {
    playersEl.textContent = 'В комнате пока нет игроков.';
    return;
  }
  entries.forEach(([id, player]) => {
    const row = document.createElement('section');
    row.className = 'controller-row';
    const info = document.createElement('div');
    const name = document.createElement('div');
    name.className = 'controller-name';
    name.textContent = player.name || 'Игрок';
    const meta = document.createElement('div');
    meta.className = 'controller-meta';
    meta.textContent = 'Ставка: ' + (player.finalBet ?? 0) + ' · Текущий счёт: ' + (player.score || 0);
    info.append(name, meta);

    const actions = document.createElement('div');
    actions.className = 'controller-actions';
    if (player.finalResult === 'ok') {
      const result = document.createElement('span');
      result.className = 'controller-done';
      result.textContent = '✓ Верно';
      actions.appendChild(result);
    } else if (player.finalResult === 'fail') {
      const result = document.createElement('span');
      result.className = 'controller-wrong';
      result.textContent = '✗ Неверно';
      actions.appendChild(result);
    } else {
      const yes = document.createElement('button');
      yes.className = 'btn success';
      yes.textContent = 'Верно';
      yes.onclick = () => markControllerResult(id, 'ok');
      const no = document.createElement('button');
      no.className = 'btn danger';
      no.textContent = 'Неверно';
      no.onclick = () => markControllerResult(id, 'fail');
      actions.append(yes, no);
    }
    row.append(info, actions);
    playersEl.appendChild(row);
  });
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