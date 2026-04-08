/* ══════════════════════════════════════════════════════════
   CASAMENTO · Lucas & Mariana · 15.11.2026
   script.js – IntersectionObserver · Lightbox · Smooth UX
   ══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Scroll Reveal ─────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Observe section-level reveals
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Observe children with stagger (trigger when parent is close to viewport)
  const childObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('.reveal-child');
          children.forEach((child) => child.classList.add('is-visible'));
          childObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  // Observe parent containers that hold reveal-child elements
  document.querySelectorAll('.details__grid, .gallery__grid, .details__map-btn-wrap').forEach(
    (el) => childObserver.observe(el)
  );

  /* ── Lightbox ──────────────────────────────────────────── */
  const lightbox     = document.getElementById('lightbox');
  const lightboxBg   = document.getElementById('lightboxBg');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const galleryItems = Array.from(document.querySelectorAll('.gallery__item'));
  let currentIndex = 0;

  function getImages() {
    return galleryItems.map((item) => ({
      src: item.dataset.src || item.querySelector('img').src,
      alt: item.querySelector('img').alt,
    }));
  }

  function openLightbox(index) {
    const images = getImages();
    currentIndex = index;
    const img = images[currentIndex];

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

    lightbox.hidden = false;
    lightboxBg.hidden = false;

    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxBg.hidden = true;
    document.body.style.overflow = '';
  }

  function showNext() {
    const images = getImages();
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = images[currentIndex].src;
      lightboxImg.alt = images[currentIndex].alt;
      lightboxImg.style.opacity = '1';
    }, 150);
  }

  function showPrev() {
    const images = getImages();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = images[currentIndex].src;
      lightboxImg.alt = images[currentIndex].alt;
      lightboxImg.style.opacity = '1';
    }, 150);
  }

  // Transition on img
  lightboxImg.style.transition = 'opacity 0.2s ease';

  // Bind gallery clicks
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Ver foto ${index + 1}`);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBg.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNext);
  lightboxPrev.addEventListener('click', showPrev);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });

  // Touch/swipe support for lightbox
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? showNext() : showPrev();
    }
  }, { passive: true });

  /* ── Smooth scroll for anchor links ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Countdown (optional enhancement) ─────────────────── */
  const weddingDate = new Date('2026-11-15T16:30:00');

  function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;
    if (diff <= 0) return;

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    // Inject into page title as a subtle easter egg
    document.title = `${days}d · Lucas & Mariana`;
  }

  updateCountdown();
  setInterval(updateCountdown, 60000);

})();
