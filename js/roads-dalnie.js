/*
 * Категория «Дороги дальние».
 * Логотипы используются как изображения вопросов, названия компаний — как ответы.
 */
(function () {
  const logoQuestions = {
    '0_0': { q: '', a: 'ЛидерТранс', image: 'assets/logos/lidertrans.png' },
    '0_1': { q: '', a: 'Семьсот дорог', image: 'assets/logos/700-dorog.png' },
    '0_2': { q: '', a: 'ДЕЛКО', image: 'assets/logos/delko.png' },
    '0_3': { q: '', a: 'Версан', image: 'assets/logos/versan.png' },
    '0_4': { q: '', a: 'PSG', image: 'assets/logos/psg.png' }
  };

  CATEGORIES[0] = 'Дороги дальние';
  Object.assign(QUESTIONS, logoQuestions);
})();
