/**
 * ========================================================================
 *   EMILY LIM - PROFESSIONAL PORTFOLIO
 *   Interactive Client Logic ("Editorial Luxe" redesign)
 *   Vanilla ES6+ + GSAP (core, ScrollTrigger, Flip, SplitText)
 *   All GSAP plugins are free. Motion is disabled under reduced-motion.
 * ========================================================================
 */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';

  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Flip) gsap.registerPlugin(Flip);
    if (window.SplitText) gsap.registerPlugin(SplitText);
  }

  /* ======================================================================
     1. THEME MANAGER (light / dark, persisted, system-aware)
     ====================================================================== */
  var themeToggle = document.getElementById('theme-toggle');
  var THEME_KEY = 'theme';

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function setStoredTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage unavailable */ }
  }

  if (themeToggle) {
    applyTheme(currentTheme());
    themeToggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      setStoredTheme(next);
    });
  }

  // Follow OS preference live while the user has not chosen explicitly.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (err) {}
    if (!stored) applyTheme(e.matches ? 'dark' : 'light');
  });

  /* ======================================================================
     2. MOBILE RESPONSIVE HAMBURGER MENU
     ====================================================================== */
  var mobileToggle = document.querySelector('.header__mobile-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

  function toggleMobileMenu() {
    var isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.setAttribute('aria-hidden', String(isExpanded));
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('no-scroll');

    // Move focus into the drawer on open, return it to the trigger on close.
    if (isExpanded) {
      mobileToggle.focus();
    } else {
      // The drawer transitions from visibility:hidden; the element is only
      // focusable once that transition has started, so defer one tick and
      // re-check that the drawer is still open.
      window.setTimeout(function () {
        if (!mobileNav.classList.contains('active')) return;
        var firstLink = mobileNav.querySelector('.mobile-nav__link');
        if (firstLink) firstLink.focus();
      }, 80);
    }
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (mobileNav.classList.contains('active')) toggleMobileMenu();
      });
    });

    // Escape closes the drawer; Tab is trapped inside it while open.
    document.addEventListener('keydown', function (e) {
      if (!mobileNav.classList.contains('active')) return;

      if (e.key === 'Escape') {
        toggleMobileMenu();
        return;
      }

      if (e.key !== 'Tab') return;

      var focusables = mobileNav.querySelectorAll('a[href]');
      if (!focusables.length) return;

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ======================================================================
     3. HEADER TRANSITIONS ON SCROLL
     ====================================================================== */
  var header = document.querySelector('.header');

  function handleHeaderScroll() {
    if (window.scrollY > 50) header.classList.add('header--scrolled');
    else header.classList.remove('header--scrolled');
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ======================================================================
     3b. SCROLLSPY — mark the section currently in view (aria-current)
     ====================================================================== */
  var navPairs = Array.prototype.slice.call(document.querySelectorAll('.header__nav-link'))
    .map(function (link) {
      var id = (link.getAttribute('href') || '').replace('#', '');
      return { link: link, section: id ? document.getElementById(id) : null };
    })
    .filter(function (pair) { return pair.section; });

  function updateScrollSpy() {
    var marker = 140;
    var current = null;

    navPairs.forEach(function (pair) {
      var rect = pair.section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) current = pair;
    });

    navPairs.forEach(function (pair) {
      if (pair === current) pair.link.setAttribute('aria-current', 'true');
      else pair.link.removeAttribute('aria-current');
    });
  }

  if (navPairs.length) {
    var spyQueued = false;
    window.addEventListener('scroll', function () {
      if (spyQueued) return;
      spyQueued = true;
      window.requestAnimationFrame(function () {
        updateScrollSpy();
        spyQueued = false;
      });
    }, { passive: true });
    window.addEventListener('resize', updateScrollSpy, { passive: true });
    updateScrollSpy();
  }

  /* ======================================================================
     4. GSAP MOTION LAYER
     ====================================================================== */
  function initMotion() {
    if (!hasGsap || prefersReducedMotion) return;

    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {

      /* ---- 4a. Hero entrance: split-text headline reveal ---- */
      var heroTitle = document.querySelector('.hero__title');
      if (heroTitle && window.SplitText) {
        document.fonts.ready.then(function () {
          var split = new SplitText(heroTitle, { type: 'lines,words,chars', linesClass: 'line' });
          var intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
          intro
            .from(split.chars, {
              yPercent: 115,
              opacity: 0,
              duration: 0.9,
              stagger: 0.018,
            })
            .from('.hero__subtitle', { y: 18, opacity: 0, duration: 0.6 }, '-=0.7')
            .from('.hero__description', { y: 22, opacity: 0, duration: 0.7 }, '-=0.5')
            .from('.hero__actions .btn', { y: 18, opacity: 0, duration: 0.55, stagger: 0.12 }, '-=0.45')
            .from('.hero__scroll-down', { opacity: 0, duration: 0.8 }, '-=0.2');
        });
      }

      /* ---- 4b. Section reveals (batch fade-up) ---- */
      var revealTargets = [
        '.section-title',
        '.about__para',
        '.about__highlights',
        '.portrait-frame',
        '.method__stage',
        '.education__card',
        '.education__context',
        '.contact__info',
        '.contact__form-wrapper',
        '.contact-method-card',
        '.legal-quote',
        '.skills__filter-bar'
      ].join(', ');

      if (window.ScrollTrigger) {
        ScrollTrigger.batch(revealTargets, {
          interval: 0.12,
          batchMax: 4,
          onEnter: function (batch) {
            gsap.from(batch, { y: 36, opacity: 0, duration: 0.85, ease: 'power3.out', stagger: 0.09, overwrite: true });
          },
          once: true
        });
      }

      /* ---- 4c. Timeline: scroll-drawn gold progress line ---- */
      var timelineContainer = document.querySelector('.timeline-container');
      var progress = document.querySelector('.timeline-progress');
      if (timelineContainer && progress && window.ScrollTrigger) {
        gsap.to(progress, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineContainer,
            start: 'top 55%',
            end: 'bottom 60%',
            scrub: 0.4
          }
        });

        document.querySelectorAll('.timeline-item').forEach(function (item) {
          ScrollTrigger.create({
            trigger: item,
            start: 'top 62%',
            end: 'bottom 30%',
            onEnter: function () { item.classList.add('is-active'); },
            onLeaveBack: function () { item.classList.remove('is-active'); }
          });
          gsap.from(item.querySelector('.timeline-card'), {
            y: 44,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 75%', once: true }
          });
        });
      }

      /* ---- 4d. Portrait parallax ---- */
      var portrait = document.querySelector('.portrait-frame__image');
      if (portrait && window.ScrollTrigger) {
        gsap.fromTo(portrait,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portrait-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      }

      /* ---- 4e. Magnetic buttons (fine pointers only) ---- */
      var finePointer = window.matchMedia('(pointer: fine)').matches;
      if (finePointer) {
        document.querySelectorAll('.hero__actions .btn, .btn--gold').forEach(function (btn) {
          var strength = 8;
          btn.addEventListener('pointermove', function (e) {
            var rect = btn.getBoundingClientRect();
            var relX = e.clientX - rect.left - rect.width / 2;
            var relY = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: relX / rect.width * strength * 2, y: relY / rect.height * strength * 2, duration: 0.4, ease: 'power2.out' });
          });
          btn.addEventListener('pointerleave', function () {
            gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.5)' });
          });
        });
      }
    });
  }

  initMotion();

  /* ======================================================================
     5. SKILLS MATRIX FILTER (Flip-animated reflow, graceful fallback)
     ====================================================================== */
  var filterButtons = document.querySelectorAll('.skills__filter-btn');
  var skillCards = Array.prototype.slice.call(document.querySelectorAll('.skill-card'));
  var canFlip = hasGsap && !!window.Flip && !prefersReducedMotion;

  function applyFilter(category) {
    var state = canFlip ? Flip.getState(skillCards, { props: 'opacity,transform' }) : null;

    skillCards.forEach(function (card) {
      var show = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('hidden', !show);
    });

    if (canFlip) {
      Flip.from(state, {
        duration: 0.55,
        ease: 'power2.inOut',
        stagger: 0.025,
        absolute: true,
        onEnter: function (targets) {
          return gsap.fromTo(targets, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.45 });
        },
        onLeave: function (targets) {
          return gsap.to(targets, { opacity: 0, scale: 0.92, duration: 0.35 });
        }
      });
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function (e) {
      e.preventDefault();
      filterButtons.forEach(function (btn) { btn.classList.remove('active'); });
      button.classList.add('active');
      applyFilter(button.getAttribute('data-filter'));
    });
  });

  /* ======================================================================
     6. FORM VALIDATION & SUCCESS DIALOG
     ====================================================================== */
  var form = document.getElementById('inquiry-form');
  var successMessage = document.getElementById('form-success');
  var nameInput = document.getElementById('contact-name');
  var emailInput = document.getElementById('contact-email');
  var subjectSelect = document.getElementById('contact-subject');
  var messageInput = document.getElementById('contact-message');
  var resetButton = document.getElementById('form-reset-btn');

  function showError(input, errorElementId) {
    var errorEl = document.getElementById(errorElementId);
    input.classList.add('input-error');
    if (errorEl) errorEl.style.display = 'block';
  }

  function clearError(input, errorElementId) {
    var errorEl = document.getElementById(errorElementId);
    input.classList.remove('input-error');
    if (errorEl) errorEl.style.display = 'none';
  }

  function isValidEmail(email) {
    var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  function validateName() {
    if (nameInput.value.trim() === '') { showError(nameInput, 'error-name'); return false; }
    clearError(nameInput, 'error-name');
    return true;
  }

  function validateEmail() {
    if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'error-email'); return false;
    }
    clearError(emailInput, 'error-email');
    return true;
  }

  function validateSubject() {
    if (subjectSelect.value === '') { showError(subjectSelect, 'error-subject'); return false; }
    clearError(subjectSelect, 'error-subject');
    return true;
  }

  function validateMessage() {
    if (messageInput.value.trim().length < 10) { showError(messageInput, 'error-message'); return false; }
    clearError(messageInput, 'error-message');
    return true;
  }

  if (form) {
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', validateEmail);
    subjectSelect.addEventListener('change', validateSubject);
    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', validateMessage);

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var valid = validateName() && validateEmail() && validateSubject() && validateMessage();
      if (!valid) return;

      var submitBtn = document.getElementById('form-submit-btn');
      var submitBtnText = submitBtn.querySelector('span');
      var originalText = submitBtnText.textContent;

      submitBtn.disabled = true;
      submitBtnText.textContent = 'Securing Connection...';

      setTimeout(function () {
        form.style.opacity = '0';
        setTimeout(function () {
          form.style.display = 'none';
          successMessage.style.display = 'flex';
          setTimeout(function () {
            successMessage.style.opacity = '1';
            successMessage.style.transform = 'translateY(0)';
          }, 50);
        }, 400);

        submitBtn.disabled = false;
        submitBtnText.textContent = originalText;
      }, 1200);
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', function (e) {
      e.preventDefault();
      successMessage.style.opacity = '0';
      successMessage.style.transform = 'translateY(20px)';
      setTimeout(function () {
        successMessage.style.display = 'none';
        form.reset();
        [nameInput, emailInput, subjectSelect, messageInput].forEach(function (input) {
          input.classList.remove('input-error');
        });
        form.style.display = 'block';
        setTimeout(function () { form.style.opacity = '1'; }, 50);
      }, 400);
    });
  }
})();
