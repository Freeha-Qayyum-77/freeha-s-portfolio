// index.js

// 1) HERO FADE-IN (unchanged)
window.addEventListener('DOMContentLoaded', () => {
  const heroEls = [
    document.querySelector('.gistesy'),
    document.querySelector('.portfolio-title'),
    document.querySelector('.hero-img'),
    document.querySelector('.arrow'),
  ].filter(Boolean);

  heroEls.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition =
      'opacity 1.2s cubic-bezier(.4,2,.6,1), ' +
      'transform 1.2s cubic-bezier(.4,2,.6,1)';
  });

  setTimeout(() => {
    heroEls.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      }, i * 150);
    });
  }, 200);
});

// 2) HAMBURGER MENU TOGGLE (unchanged)
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('active');
}

// 3) NAV LINKS — let the <a> do the scroll, just close mobile menu
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('active');
    });
  });
});

// 4) SCROLL-TRIGGERED ANIMATIONS
document.addEventListener('DOMContentLoaded', () => {
  // pick up every section you want animated on scroll
  const sections = [
    document.getElementById('about'),
    document.querySelector('.edu-exp-section'),
    document.querySelector('.skills-section'),
    document.querySelector('.projects-section'),
    document.querySelector('.graphics-details'),
    document.getElementById('thank-you'),
    // document.querySelector('.thank-section')
    // if you have multiple project-detail pages, they all use the same class:
    ...document.querySelectorAll('.project-detail-section')
  ].filter(Boolean);

  // create one observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // whenever it crosses the threshold, toggle .in-view
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
  }, {
    threshold: 0.2
  });

  // watch them all
  sections.forEach(sec => io.observe(sec));
});
