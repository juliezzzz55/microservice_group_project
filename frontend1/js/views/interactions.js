export function initInteractions() {
  initCursor();
  initNavScroll();
  initParallax();
  initReveal();
}

function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');

  if (!cursor || !ring) return;

  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;

  document.addEventListener('mousemove', (event) => {
    mx = event.clientX;
    my = event.clientY;
  });

  function animateCursor() {
    cursor.style.left = `${mx}px`;
    cursor.style.top = `${my}px`;
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function initParallax() {
  function parallax() {
    const sy = window.scrollY;
    const heroBg = document.getElementById('heroBg');
    const aboutImg = document.getElementById('aboutImg');
    const expBg = document.getElementById('expBg');
    const quoteBg = document.getElementById('quoteBg');

    if (heroBg) heroBg.style.transform = `translateY(${sy * 0.38}px)`;

    if (aboutImg) {
      const visual = aboutImg.closest('.about-visual');
      if (visual) {
        const rect = visual.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top - window.innerHeight / 2) * 0.15;
          aboutImg.style.transform = `translateY(${offset}px)`;
        }
      }
    }

    if (expBg) {
      const section = expBg.closest('.experience');
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top - window.innerHeight / 2) * 0.12;
          expBg.style.transform = `translateY(${offset}px)`;
        }
      }
    }

    if (quoteBg) {
      const section = quoteBg.closest('.quote-section');
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top - window.innerHeight / 2) * 0.2;
          quoteBg.style.transform = `translateY(${offset}px)`;
        }
      }
    }
  }

  window.addEventListener('scroll', parallax, { passive: true });
  parallax();
}

function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  reveals.forEach((element) => observer.observe(element));
}
