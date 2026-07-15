/* ==========================================================================
  MAIN.JS — core site-wide behavior for KANDONGA Milling Company
   Sections:
   1. Preloader
   2. Sticky navbar
   3. Mobile hamburger menu
   4. Smooth scrolling / active link highlighting
   5. Scroll reveal (IntersectionObserver)
   6. Animated statistic counters
   7. Back to top button
   8. FAQ accordion (Quality page)
   9. Contact form validation
   10. Newsletter form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. PRELOADER ---------- */
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', function () {
      setTimeout(function () { preloader.classList.add('hide'); }, 250);
    });
    // Fallback in case 'load' already fired
    setTimeout(function () { preloader.classList.add('hide'); }, 1800);
  }

  /* ---------- 2. STICKY NAVBAR ---------- */
  const navbar = document.querySelector('.navbar');
  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ---------- 3. MOBILE HAMBURGER MENU ---------- */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');

  function closeMenu() {
    hamburger && hamburger.classList.remove('open');
    navMenu && navMenu.classList.remove('open');
    overlay && overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = navMenu && navMenu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      hamburger && hamburger.classList.add('open');
      navMenu && navMenu.classList.add('open');
      overlay && overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  }

  if (hamburger) hamburger.addEventListener('click', toggleMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav-menu .nav-links a, .nav-menu .nav-cta a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- 4. ACTIVE LINK HIGHLIGHTING ---------- */
  const currentPage = (window.location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- 5. SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const groups = {};
    revealEls.forEach(function (el) {
      const group = el.closest('[data-reveal-group]');
      if (group) {
        if (!groups[group.dataset.revealGroupId || (group.dataset.revealGroupId = Math.random())]) {
          groups[group.dataset.revealGroupId] = 0;
        }
      }
    });

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const group = el.closest('[data-reveal-group]');
          if (group) {
            const gid = group.dataset.revealGroupId;
            el.style.setProperty('--stagger-index', groups[gid]++);
          }
          el.classList.add('in-view');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- 6. ANIMATED STATISTIC COUNTERS ---------- */
  const counters = document.querySelectorAll('.stat-number[data-count]');
  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      const counterIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { counterIO.observe(c); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------- 7. BACK TO TOP ---------- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 8. FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---------- 9. CONTACT FORM VALIDATION ---------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const fields = {
        name: { el: contactForm.querySelector('#name'), test: v => v.trim().length >= 2, msg: 'Please enter your full name.' },
        email: { el: contactForm.querySelector('#email'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
        phone: { el: contactForm.querySelector('#phone'), test: v => v.trim().length >= 7, msg: 'Please enter a valid phone number.' },
        subject: { el: contactForm.querySelector('#subject'), test: v => v.trim().length >= 3, msg: 'Please enter a subject.' },
        message: { el: contactForm.querySelector('#message'), test: v => v.trim().length >= 10, msg: 'Message should be at least 10 characters.' }
      };

      Object.keys(fields).forEach(function (key) {
        const field = fields[key];
        if (!field.el) return;
        const group = field.el.closest('.form-group');
        const errorEl = group.querySelector('.form-error');
        if (!field.test(field.el.value)) {
          valid = false;
          group.classList.add('error');
          if (errorEl) errorEl.textContent = field.msg;
        } else {
          group.classList.remove('error');
        }
      });

      const successEl = document.getElementById('form-success');
      if (valid) {
        contactForm.reset();
        if (successEl) {
          successEl.classList.add('show');
          successEl.textContent = 'Thank you! Your message has been received. Our team will get back to you within 1 business day.';
          successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else if (successEl) {
        successEl.classList.remove('show');
      }
    });

    contactForm.querySelectorAll('input, textarea').forEach(function (input) {
      input.addEventListener('input', function () {
        input.closest('.form-group').classList.remove('error');
      });
    });
  }

  /* ---------- 10. NEWSLETTER FORM ---------- */
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        input.value = '';
        input.placeholder = 'Thanks for subscribing!';
      } else if (input) {
        input.placeholder = 'Please enter a valid email';
      }
    });
  });

  /* ---------- QUOTE REQUEST BUTTONS (products page) ---------- */
  document.querySelectorAll('[data-quote]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const product = btn.getAttribute('data-quote');
      window.location.href = 'contact.html?product=' + encodeURIComponent(product) + '#contact-form';
    });
  });

  // Pre-fill subject field on contact page if a product was requested via query string
  const contactSubject = document.getElementById('subject');
  if (contactSubject) {
    const params = new URLSearchParams(window.location.search);
    const product = params.get('product');
    if (product) {
      contactSubject.value = 'Quote Request: ' + product;
    }
  }

});
