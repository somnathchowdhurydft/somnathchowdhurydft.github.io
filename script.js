document.getElementById('year').textContent=new Date().getFullYear();
const b=document.querySelector('.menu'),n=document.querySelector('.topbar nav');
b.addEventListener('click',()=>n.classList.toggle('open'));
n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>n.classList.remove('open')));

// Revision 8 gallery: smooth left-to-right transition, auto-play + manual controls.
(() => {
  const slider = document.querySelector('.gallery-slider');
  if (!slider) return;

  const slides = [...slider.querySelectorAll('.gallery-slide')];
  const prev = slider.querySelector('.gallery-prev');
  const next = slider.querySelector('.gallery-next');
  const dotsWrap = slider.querySelector('.gallery-dots');
  if (!slides.length) return;

  let current = 0;
  let timer = null;
  let moving = false;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Show photo ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = [...dotsWrap.querySelectorAll('.gallery-dot')];

  function goTo(index) {
    if (moving || index === current) return;
    moving = true;

    const oldSlide = slides[current];
    const newIndex = (index + slides.length) % slides.length;
    const newSlide = slides[newIndex];

    oldSlide.classList.remove('active');
    oldSlide.classList.add('exit-right');

    newSlide.classList.remove('exit-right');
    newSlide.style.transition = 'none';
    newSlide.style.transform = 'translateX(-100%)';
    newSlide.style.opacity = '0';
    void newSlide.offsetWidth;
    newSlide.style.transition = '';
    newSlide.classList.add('active');

    dots[current].classList.remove('active');
    dots[newIndex].classList.add('active');
    current = newIndex;

    window.setTimeout(() => {
      oldSlide.classList.remove('exit-right');
      oldSlide.style.transform = '';
      oldSlide.style.opacity = '';
      newSlide.style.transform = '';
      newSlide.style.opacity = '';
      moving = false;
    }, 800);

    restart();
  }

  function restart() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  next?.addEventListener('click', () => goTo(current + 1));
  prev?.addEventListener('click', () => goTo(current - 1));

  slider.addEventListener('mouseenter', () => timer && clearInterval(timer));
  slider.addEventListener('mouseleave', restart);

  restart();
})();
