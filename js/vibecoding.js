/* Категория «Вайбкодим». */
(function () {
  CATEGORIES[3] = 'Вайбкодим';

  const questions = [
    {
      q: 'Какого из перечисленных языков программирования не существует: Python, Java, Kotlin, Ruby или Кодариум?',
      a: 'Кодариум — выдуманный язык программирования.'
    },
    { q: '', a: '' },
    { q: '', a: '' },
    { q: '', a: '' },
    { q: '', a: '' }
  ];

  questions.forEach((question, i) => {
    QUESTIONS[`3_${i}`] = question;
  });
})();