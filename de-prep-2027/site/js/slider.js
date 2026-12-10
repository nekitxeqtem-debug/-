(() => {
  const box = document.querySelector('.slider');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.slider__dot'));
  const prevBtn = document.querySelector('.slider__prev');
  const nextBtn = document.querySelector('.slider__next');

  if (!slides.length) return;

  let index = 0;
  let timer = null;

  function go(i) {
    index = ((i % slides.length) + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === index));
    dots.forEach((d, k) => d.classList.toggle('active', k === index));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 4000);
  }

  function stopAuto() {
    clearInterval(timer);
    timer = null;
  }

  prevBtn?.addEventListener('click', () => go(index - 1));
  nextBtn?.addEventListener('click', () => go(index + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));

  box?.addEventListener('mouseenter', stopAuto);
  box?.addEventListener('mouseleave', startAuto);
  box?.addEventListener('focusin', stopAuto);
  box?.addEventListener('focusout', (e) => {
    if (!box.contains(e.relatedTarget)) startAuto();
  });

  go(0);
  startAuto();
})();