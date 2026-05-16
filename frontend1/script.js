// Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
function animCursor() {
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  rx += (mx-rx)*0.12; ry += (my-ry)*0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Parallax
function parallax() {
  const sy = window.scrollY;
  const heroBg = document.getElementById('heroBg');
  const aboutImg = document.getElementById('aboutImg');
  const expBg = document.getElementById('expBg');
  const quoteBg = document.getElementById('quoteBg');
  if (heroBg) heroBg.style.transform = `translateY(${sy * 0.38}px)`;
  if (aboutImg) {
    const r = aboutImg.closest('.about-visual').getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      const p = (r.top - window.innerHeight/2) * 0.15;
      aboutImg.style.transform = `translateY(${p}px)`;
    }
  }
  if (expBg) {
    const r = expBg.closest('.experience').getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      const p = (r.top - window.innerHeight/2) * 0.12;
      expBg.style.transform = `translateY(${p}px)`;
    }
  }
  if (quoteBg) {
    const r = quoteBg.closest('.quote-section').getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      const p = (r.top - window.innerHeight/2) * 0.2;
      quoteBg.style.transform = `translateY(${p}px)`;
    }
  }
}
window.addEventListener('scroll', parallax, { passive: true });

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));
