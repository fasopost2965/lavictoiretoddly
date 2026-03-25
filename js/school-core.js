/* 
   Groupe Scolaire La Victoire - Core Functionality 
   Extracted from adapted index.html
*/

/* PRELOADER */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    let p = 0;
    const f = setInterval(() => {
      p += 14;
      if (p >= 100) {
        clearInterval(f);
        setTimeout(() => preloader.classList.add('hide'), 300);
      }
    }, 80);
  }
});

/* NAV MOBILE */
function toggleMob() {
  const h = document.getElementById('ham');
  const m = document.getElementById('mobMenu');
  if (h && m) {
    h.classList.toggle('open');
    m.classList.toggle('open');
  }
}

/* SCROLL EFFECTS */
window.addEventListener('scroll', () => {
  const sc = window.scrollY;
  const pbar = document.getElementById('pbar');
  const backTop = document.getElementById('back-top');
  const header = document.querySelector('.main-header');

  if (pbar) {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    pbar.style.width = ((sc / height) * 100) + '%';
  }
  
  if (backTop) {
    backTop.classList.toggle('show', sc > 400);
  }
  
  if (header) {
    header.style.boxShadow = sc > 40 ? '0 4px 24px rgba(0,0,0,.1)' : '0 2px 20px rgba(0,0,0,.08)';
  }
}, { passive: true });

/* REVEAL ON SCROLL */
const rvO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vis');
      rvO.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(el => rvO.observe(el));
});
