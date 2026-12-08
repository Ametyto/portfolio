document.querySelectorAll('.accordion').forEach((details) => {
  const summary = details.querySelector('.accordion__header');
  const body = details.querySelector('.accordion__body');

  if (details.open) {
    details.classList.add('is-open');
  }

  summary.addEventListener('click', (e) => {
    e.preventDefault();

    if (details.open) {
      details.classList.remove('is-open');
      body.addEventListener('transitionend', () => {
        details.removeAttribute('open');
      }, { once: true });
    } else {
      details.setAttribute('open', '');
      requestAnimationFrame(() => {
        details.classList.add('is-open');
      });
    }
  });
});
