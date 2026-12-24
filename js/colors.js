/* Категория «Чёрное, красное или белое». */
(function () {
  CATEGORIES[2] = 'Чёрное, красное или белое';

  const colors = ['Чёрный.', 'Красный.', 'Белый.'];
  const colorQuestions = {};

  for (let i = 0; i < 5; i++) {
    colorQuestions[`2_${i}`] = {
      q: 'Красное, белое или чёрное?',
      a: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  Object.assign(QUESTIONS, colorQuestions);
})();