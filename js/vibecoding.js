/* Категория «Вайбкодим». */
(function () {
  CATEGORIES[3] = 'Вайбкодим';

  const questions = [
    {
      q: 'Какого из этих языков программирования не существует: Kotlin, Swift, Ruby, Rust или Veltrix?',
      a: 'Veltrix — выдуманный язык программирования. Остальные четыре существуют.'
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