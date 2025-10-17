// Combined script: nav toggle, skill bars, animate on scroll, smooth scroll, floating labels, form handling

(function () {
  // Utilities
  function normalizeLevel(v) {
    if (!v) return 0;
    v = String(v).trim();
    if (v.endsWith('%')) v = v.slice(0, -1);
    const n = parseInt(v, 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(100, n));
  }

  function inViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.bottom > 0;
  }

  function isFullyInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  // Elements
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const bars = Array.from(document.querySelectorAll('.skill-level'));
  const animatedElementsSelector = '.about-content, .skill-category, .project-card, .contact-container';
  const animatedElements = () => Array.from(document.querySelectorAll(animatedElementsSelector));

  // NAV TOGGLE
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle && navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // SKILL BARS ANIMATION
  function animateSkillBars() {
    bars.forEach(bar => {
      if (bar.classList.contains('animated')) return;
      if (inViewport(bar)) {
        const raw = bar.getAttribute('data-level') || bar.getAttribute('aria-valuenow') || '0';
        const lvl = normalizeLevel(raw);
        bar.style.transition = 'width 1.2s ease';
        bar.style.width = lvl + '%';
        bar.classList.add('animated');
        bar.setAttribute('aria-valuenow', String(lvl));
      }
    });
  }

  // ANIMATE ELEMENTS ON SCROLL
  function animateOnScroll() {
    animatedElements().forEach(element => {
      if (element.classList.contains('animated')) return;
      if (inViewport(element)) {
        element.classList.add('animated');
        // initial state
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        // animate in next tick
        setTimeout(() => {
          element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }, 80);
      }
    });
  }

  // NAVBAR BACKGROUND ON SCROLL
  function updateNavbarOnScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
  }

  // SMOOTH SCROLL FOR ANCHORS
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const offset = 80;
          const top = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // FLOATING LABELS (adds .filled when input has value)
  function updateFilled(el) {
    const parent = el.closest('.form-group');
    if (!parent) return;
    if (el.value && el.value.trim() !== '') parent.classList.add('filled');
    else parent.classList.remove('filled');
  }

  // FORM HANDLING (simple demo prevention + validation)
  function initFormHandling() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('name') || {}).value || '';
      const email = (document.getElementById('email') || {}).value || '';
      const subject = (document.getElementById('subject') || {}).value || '';
      const message = (document.getElementById('message') || {}).value || '';

      // require name, email and message
      if (name.trim() && email.trim() && message.trim()) {
        alert('Thank you for your message! (Demo) — implement sending logic in script.js');
        form.reset();
        // clear filled classes
        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('filled'));
      } else {
        alert('Please fill in name, email and message.');
      }
    });
  }

  // INITIALIZATION
  document.addEventListener('DOMContentLoaded', function () {
    // Ensure all skill bars start at 0 width
    bars.forEach(b => {
      b.style.width = '0%';
    });

    // trigger animations for visible items after paint
    requestAnimationFrame(() => {
      setTimeout(() => {
        animateSkillBars();
        animateOnScroll();
      }, 50);
    });

    // Floating labels setup
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(inp => {
      updateFilled(inp);
      inp.addEventListener('input', () => updateFilled(inp));
      inp.addEventListener('focus', () => {
        const p = inp.closest('.form-group');
        if (p) p.classList.add('focused');
      });
      inp.addEventListener('blur', () => {
        const p = inp.closest('.form-group');
        if (p) p.classList.remove('focused');
        updateFilled(inp);
      });
    });

    // init other features
    initSmoothScroll();
    initFormHandling();
    updateNavbarOnScroll();
  });

  // EVENTS
  window.addEventListener('scroll', function () {
    requestAnimationFrame(() => {
      animateSkillBars();
      animateOnScroll();
      updateNavbarOnScroll();
    });
  });

  window.addEventListener('resize', function () {
    requestAnimationFrame(() => {
      animateSkillBars();
      animateOnScroll();
    });
  });
})();