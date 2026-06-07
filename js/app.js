/**
 * ========================================================================
 *   EMILY LIM - PROFESSIONAL PORTFOLIO
 *   Interactive Client Logic
 *   Pure ES6+ Vanilla JavaScript - Zero Dependencies
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- 1. MOBILE RESPONSIVE HAMBURGER MENU ---
  const mobileToggle = document.querySelector('.header__mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

  function toggleMobileMenu() {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', !isExpanded);
    mobileNav.setAttribute('aria-hidden', isExpanded);
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when a navigation anchor is clicked
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileNav.classList.contains('active')) {
          toggleMobileMenu();
        }
      });
    });
  }

  // --- 2. HEADER TRANSITIONS ON SCROLL ---
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  function handleHeaderScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // Call once initially in case of refresh

  // --- 3. SKILLS MATRIX FILTER SYSTEM ---
  const filterButtons = document.querySelectorAll('.skills__filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  function filterSkills(category) {
    skillCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      
      // Determine if card should be shown
      if (category === 'all' || cardCategory === category) {
        card.classList.remove('hidden');
        // Let CSS grid layout apply smoothly
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px) scale(0.95)';
        // Wait for fade-out transition before adding display hidden
        setTimeout(() => {
          card.classList.add('hidden');
        }, 300);
      }
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Deactivate all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Activate clicked button
      button.classList.add('active');
      
      // Run filtering logic
      const selectedFilter = button.getAttribute('data-filter');
      filterSkills(selectedFilter);
    });
  });

  // --- 4. FORM VALIDATION & SUCCESS DIALOG ---
  const form = document.getElementById('inquiry-form');
  const successMessage = document.getElementById('form-success');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectSelect = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const resetButton = document.getElementById('form-reset-btn');

  // Input Error Visual Helpers
  function showError(input, errorElementId) {
    const errorEl = document.getElementById(errorElementId);
    input.classList.add('input-error');
    if (errorEl) errorEl.style.display = 'block';
  }

  function clearError(input, errorElementId) {
    const errorEl = document.getElementById(errorElementId);
    input.classList.remove('input-error');
    if (errorEl) errorEl.style.display = 'none';
  }

  // Real-time Email Validator (RFC 5322 Compliant check)
  function isValidEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // Individual Validators
  function validateName() {
    if (nameInput.value.trim() === '') {
      showError(nameInput, 'error-name');
      return false;
    }
    clearError(nameInput, 'error-name');
    return true;
  }

  function validateEmail() {
    if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'error-email');
      return false;
    }
    clearError(emailInput, 'error-email');
    return true;
  }

  function validateSubject() {
    if (subjectSelect.value === '') {
      showError(subjectSelect, 'error-subject');
      return false;
    }
    clearError(subjectSelect, 'error-subject');
    return true;
  }

  function validateMessage() {
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, 'error-message');
      return false;
    }
    clearError(messageInput, 'error-message');
    return true;
  }

  // Event Listeners for Live/Blur Validation
  if (form) {
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', validateName);
    
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', validateEmail);
    
    subjectSelect.addEventListener('change', validateSubject);
    
    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', validateMessage);

    // Form Submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Trigger all validation
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isSubjectValid = validateSubject();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
        // Prepare submit state (loading visual)
        const submitBtn = document.getElementById('form-submit-btn');
        const submitBtnText = submitBtn.querySelector('span');
        const originalText = submitBtnText.textContent;
        
        submitBtn.disabled = true;
        submitBtnText.textContent = 'Securing Connection...';

        // Mock formal API processing delay
        setTimeout(() => {
          // Fade form out, fade Success Toast/Dialog in
          form.style.opacity = '0';
          setTimeout(() => {
            form.style.display = 'none';
            successMessage.style.display = 'flex';
            setTimeout(() => {
              successMessage.style.opacity = '1';
              successMessage.style.transform = 'translateY(0)';
            }, 50);
          }, 400);

          // Reset submit button state
          submitBtn.disabled = false;
          submitBtnText.textContent = originalText;
        }, 1200);
      }
    });
  }

  // Success Reset handler
  if (resetButton) {
    resetButton.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Reset success state
      successMessage.style.opacity = '0';
      successMessage.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        successMessage.style.display = 'none';
        form.reset();
        
        // Remove error classes
        [nameInput, emailInput, subjectSelect, messageInput].forEach(input => {
          input.classList.remove('input-error');
        });
        
        form.style.display = 'block';
        setTimeout(() => {
          form.style.opacity = '1';
        }, 50);
      }, 400);
    });
  }

  // --- 5. FADE-IN ON SCROLL OBSERVER (Micro-Animations) ---
  const fadeElements = document.querySelectorAll('.timeline-card, .skill-card, .education__card, .education__context, .contact__info, .contact__form-wrapper, .emblem');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before element is fully in view
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target); // Trigger animation only once
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => {
    // Add base initial style rules programmatically if needed or let CSS handle it
    el.classList.add('scroll-fade-initial');
    scrollObserver.observe(el);
  });
});
