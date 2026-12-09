const track = document.querySelector('.slider__track');
const dots = document.querySelectorAll('.slider__dot');
const prevBtn = document.querySelector('.slider__prev');
const nextBtn = document.querySelector('.slider__next');
const box = document.querySelector('.slider');

if (track && track.children.length > 0) {
  const slidesCount = track.children.length;
  let index = 0;
  let timer = null;

  function go(i) {
    index = ((i % slidesCount) + slidesCount) % slidesCount;
    track.style.transform = `translateX(-${index * 100}%)`;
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

  if (box) {
    box.addEventListener('mouseenter', stopAuto);
    box.addEventListener('mouseleave', startAuto);
    box.addEventListener('focusin', stopAuto);
    box.addEventListener('focusout', (e) => {
      if (!box.contains(e.relatedTarget)) startAuto();
    });
  }

  go(0);
  startAuto();
}