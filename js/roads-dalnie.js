/*
 * Категория «Дороги дальние».
 * Графические знаки хранятся отдельно в assets/logos/.
 * Названия компаний используются только как ответы ведущего.
 */
(function () {
  const logoQuestions = {
    '0_0': {
      q: '',
      a: 'ЛидерТранс',
      image: 'assets/logos/lidertrans.png'
    },
    '0_1': {
      q: '',
      a: 'Семьсот дорог',
      image: 'assets/logos/700-dorog.png'
    },
    '0_2': {
      q: '',
      a: 'ДЕЛКО',
      image: 'assets/logos/delko.png'
    },
    '0_3': {
      q: '',
      a: 'Версан',
      image: 'assets/logos/versan.png'
    },
    '0_4': {
      q: '',
      a: 'PSG',
      image: 'assets/logos/psg.png'
    }
  };

  // Первая колонка игрового поля — новая категория.
  CATEGORIES[0] = 'Дороги дальние';
  Object.keys(logoQuestions).forEach((key) => {
    QUESTIONS[key] = logoQuestions[key];
  });

  // Дополняем стандартный показ вопроса, не меняя остальную игровую механику.
  const originalHandleState = window.handleState;
  window.handleState = function (state) {
    originalHandleState(state);

    const image = document.getElementById('q-image');
    const text = document.getElementById('q-text');
    if (!image || !text) return;

    // Изображения второй категории второго раунда обрабатываются основной логикой app.js.
    if (state.phase === 'question' && Number(state.round) === 2 && String(state.activeCell || '').startsWith('1_')) return;

    const question = state.phase === 'question' && Number(state.round) === 1
      ? logoQuestions[state.activeCell]
      : null;

    if (!question) {
      image.hidden = true;
      image.removeAttribute('src');
      text.hidden = false;
      return;
    }

    text.hidden = true;
    image.hidden = false;
    image.onerror = function () {
      image.hidden = true;
      text.hidden = false;
      text.textContent = 'Не найден файл логотипа: ' + question.image;
    };
    image.src = question.image;
  };
})();
