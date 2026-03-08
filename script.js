/* ============================================================
   Sweet Cafe — script.js
   All interactive behaviour: scroll animations, navbar,
   hamburger, testimonial carousel, newsletter, back-to-top
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------
     0. LOADING SCREEN
  -------------------------------------------------- */
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 600);
    });
    // Fallback if load already fired
    if (document.readyState === 'complete') {
      setTimeout(() => loader.classList.add('hidden'), 600);
    }
  }

  /* --------------------------------------------------
     1. INTERSECTION OBSERVER — Scroll Animations
  -------------------------------------------------- */
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document
    .querySelectorAll('.animate-on-scroll, .animate-left, .animate-right, .testimonial-card')
    .forEach((el) => observer.observe(el));

  /* --------------------------------------------------
     2. NAVBAR — Scroll-Aware Background
  -------------------------------------------------- */
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* --------------------------------------------------
     3. HAMBURGER (mobile)
  -------------------------------------------------- */
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileDrawer = document.querySelector('.navbar__mobile-drawer');

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
    });

    // Close drawer when a link is clicked
    mobileDrawer.querySelectorAll('.navbar__link').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileDrawer.classList.remove('open');
      });
    });
  }

  /* --------------------------------------------------
     4. TESTIMONIAL CAROUSEL
  -------------------------------------------------- */
  const track = document.querySelector('.feedback__track');
  const dots = document.querySelectorAll('.feedback__dot');

  if (track && dots.length) {
    let currentSlide = 0;
    let slidesPerView = getSlidesPerView();
    const totalSlides = document.querySelectorAll('.feedback__slide').length;

    function getSlidesPerView() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function maxSlide() {
      return Math.max(0, totalSlides - slidesPerView);
    }

    function goTo(index) {
      currentSlide = Math.min(index, maxSlide());
      const pct = (currentSlide / totalSlides) * 100;
      track.style.transform = `translateX(-${pct}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    // Auto-advance
    let autoPlay = setInterval(() => {
      goTo(currentSlide >= maxSlide() ? 0 : currentSlide + 1);
    }, 5000);

    const carousel = document.querySelector('.feedback__carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
      carousel.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
          goTo(currentSlide >= maxSlide() ? 0 : currentSlide + 1);
        }, 5000);
      });
    }

    // Touch / swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    if (carousel) {
      carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0 && currentSlide < maxSlide()) goTo(currentSlide + 1);
          else if (diff < 0 && currentSlide > 0) goTo(currentSlide - 1);
        }
      }, { passive: true });
    }

    window.addEventListener('resize', () => {
      slidesPerView = getSlidesPerView();
      goTo(Math.min(currentSlide, maxSlide()));
    });

    goTo(0);
  }

  /* --------------------------------------------------
     5. NEWSLETTER FORM
  -------------------------------------------------- */
  const form = document.querySelector('.footer__form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.footer__input');
      const btn = form.querySelector('.footer__btn');
      const value = input.value.trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRe.test(value)) {
        input.classList.add('shake');
        input.focus();
        setTimeout(() => input.classList.remove('shake'), 400);
        return;
      }

      // Ripple on button
      btn.classList.add('ripple');
      setTimeout(() => btn.classList.remove('ripple'), 600);

      // Success feedback
      const original = btn.textContent;
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#4CAF50';
      input.value = '';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
      }, 2500);
    });
  }

  /* --------------------------------------------------
     6. BACK TO TOP BUTTON
  -------------------------------------------------- */
  const topBtn = document.querySelector('.back-to-top');

  if (topBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        topBtn.classList.add('visible');
      } else {
        topBtn.classList.remove('visible');
      }
    }, { passive: true });

    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------
     7. SMOOTH ANCHOR SCROLLING
  -------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight + 10 : 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  /* --------------------------------------------------
     8. COUNTER ANIMATION (About stats)
  -------------------------------------------------- */
  const counters = document.querySelectorAll('.about__stat-number[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => counterObserver.observe(c));
});
