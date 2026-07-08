/* ==========================================================================
   LUMEN STUDIO — script.js
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------------
     0. Page loader
  --------------------------------------------------------------------- */
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('is-hidden'), 250);
  });

  /* ---------------------------------------------------------------------
     1. Footer year
  --------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------------
     2. Sticky nav + mobile menu
  --------------------------------------------------------------------- */
  const nav = document.getElementById('siteNav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });

  /* ---------------------------------------------------------------------
     3. Scroll-reveal animations (IntersectionObserver)
  --------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  // Hero content reveals immediately with a short stagger
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('is-visible'), 300 + i * 140);
  });

  /* ---------------------------------------------------------------------
     4. Animated counters (About stats)
  --------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ---------------------------------------------------------------------
     5. Gallery — data, render, filter, lightbox
  --------------------------------------------------------------------- */
  const galleryData = [
    { cat: 'wedding',   src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop', title: 'Anjali & Karthik — Coimbatore' },
    { cat: 'portrait',  src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=900&auto=format&fit=crop', title: 'Studio Portrait Series' },
    { cat: 'maternity', src: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=900&auto=format&fit=crop', title: 'Maternity — Meera' },
    { cat: 'events',    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=900&auto=format&fit=crop', title: 'Engagement Function' },
    { cat: 'wedding',   src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=900&auto=format&fit=crop', title: 'Reception Details' },
    { cat: 'portrait',  src: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=900&auto=format&fit=crop', title: 'Family Portrait' },
    { cat: 'maternity', src: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=900&auto=format&fit=crop', title: 'Baby Shoot — Divya' },
    { cat: 'events',    src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=900&auto=format&fit=crop', title: 'Corporate Gathering' },
    { cat: 'wedding',   src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=900&auto=format&fit=crop', title: 'Pre-Wedding — Ooty' },
    { cat: 'portrait',  src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900&auto=format&fit=crop', title: 'Portrait Study' },
    { cat: 'events',    src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=900&auto=format&fit=crop', title: 'Birthday Celebration' },
    { cat: 'wedding',   src: 'https://images.unsplash.com/photo-1583939411023-30fd0feb04c9?q=80&w=900&auto=format&fit=crop', title: 'Ceremony Moment' },
  ];

  const galleryEl = document.getElementById('gallery');
  const filterBar = document.getElementById('filterBar');

  galleryEl.innerHTML = galleryData.map((item, i) => `
    <figure class="gallery-item" data-cat="${item.cat}" data-index="${i}">
      <span class="frame-num">No. ${String(i + 1).padStart(2, '0')}</span>
      <img src="${item.src}" alt="${item.title}" loading="lazy">
    </figure>
  `).join('');

  const galleryItems = () => Array.from(galleryEl.querySelectorAll('.gallery-item'));

  // Stagger the initial reveal of gallery items
  const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), i * 40);
        galleryObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  galleryItems().forEach(el => galleryObserver.observe(el));

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    galleryItems().forEach(item => {
      const match = filter === 'all' || item.dataset.cat === filter;
      item.classList.toggle('is-hidden', !match);
      if (match) item.classList.add('is-visible');
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  let currentIndex = 0;

  const visibleIndices = () => galleryItems()
    .filter(item => !item.classList.contains('is-hidden'))
    .map(item => parseInt(item.dataset.index, 10));

  const openLightbox = (index) => {
    currentIndex = index;
    const item = galleryData[index];
    lightboxImg.src = item.src.replace('w=900', 'w=1600');
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.title;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const stepLightbox = (dir) => {
    const indices = visibleIndices();
    const pos = indices.indexOf(currentIndex);
    const nextPos = (pos + dir + indices.length) % indices.length;
    openLightbox(indices[nextPos]);
  };

  galleryEl.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item || item.classList.contains('is-hidden')) return;
    openLightbox(parseInt(item.dataset.index, 10));
  });

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightboxNext').addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------------------------------------------------------------------
     6. Testimonial slider
  --------------------------------------------------------------------- */
  const testiTrack = document.getElementById('testiTrack');
  const testiCards = Array.from(testiTrack.children);
  const testiDots = document.getElementById('testiDots');
  const testiPrev = document.getElementById('testiPrev');
  const testiNext = document.getElementById('testiNext');
  let testiIndex = 0;
  let testiTimer;

  testiCards.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTesti(i));
    testiDots.appendChild(dot);
  });
  const dots = Array.from(testiDots.children);

  function renderTesti() {
    testiTrack.style.transform = `translateX(-${testiIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === testiIndex));
  }

  function goToTesti(i) {
    testiIndex = (i + testiCards.length) % testiCards.length;
    renderTesti();
    resetTestiTimer();
  }

  function resetTestiTimer() {
    clearInterval(testiTimer);
    testiTimer = setInterval(() => goToTesti(testiIndex + 1), 6000);
  }

  testiPrev.addEventListener('click', () => goToTesti(testiIndex - 1));
  testiNext.addEventListener('click', () => goToTesti(testiIndex + 1));
  renderTesti();
  resetTestiTimer();

  /* ---------------------------------------------------------------------
     7. Enquiry form — validation + submission
     ------------------------------------------------------------------
     This is a static front-end site with no server, so actually emailing
     the shop owner needs a third-party delivery service. This form is
     wired for EmailJS (https://www.emailjs.com), which sends email
     directly from client-side JavaScript on their free tier.

     TO ACTIVATE EMAIL DELIVERY:
       1. Create a free account at https://www.emailjs.com
       2. Add an Email Service (e.g. Gmail) and an Email Template
       3. Replace the three placeholder values below with your own:
            EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID
       4. Uncomment the emailjs <script> tag in index.html <head>

     Until configured, the form falls back to opening the visitor's email
     client via a pre-filled mailto: link, so nothing is ever silently lost.
  --------------------------------------------------------------------- */
  const EMAILJS_PUBLIC_KEY   = 'YOUR_EMAILJS_PUBLIC_KEY';
  const EMAILJS_SERVICE_ID   = 'YOUR_EMAILJS_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID  = 'YOUR_EMAILJS_TEMPLATE_ID';
  const SHOP_OWNER_EMAIL     = 'hello@lumenstudio.in';

  const form = document.getElementById('enquiryForm');
  const submitBtn = document.getElementById('formSubmit');
  const statusEl = document.getElementById('formStatus');

  const validators = {
    fullName: v => v.trim().length >= 2,
    phone: v => /^[+]?[\d\s-]{7,15}$/.test(v.trim()),
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    service: v => v.trim().length > 0,
  };

  function validateField(field) {
    const input = field.querySelector('input, select, textarea');
    if (!input || !validators[input.name]) return true;
    const valid = validators[input.name](input.value);
    field.classList.toggle('has-error', !valid);
    return valid;
  }

  form.querySelectorAll('.field').forEach(field => {
    const input = field.querySelector('input, select, textarea');
    if (!input) return;
    input.addEventListener('blur', () => validateField(field));
    input.addEventListener('input', () => field.classList.remove('has-error'));
  });

  function buildMailtoFallback(data) {
    const subject = encodeURIComponent(`New enquiry — ${data.service} (${data.fullName})`);
    const body = encodeURIComponent(
      `Name: ${data.fullName}\n` +
      `Phone: ${data.phone}\n` +
      `Email: ${data.email}\n` +
      `Service: ${data.service}\n` +
      `Event date: ${data.eventDate || 'Not specified'}\n` +
      `Budget: ${data.budget || 'Not specified'}\n\n` +
      `Message:\n${data.message || '(no message provided)'}`
    );
    return `mailto:${SHOP_OWNER_EMAIL}?subject=${subject}&body=${body}`;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fields = Array.from(form.querySelectorAll('.field'));
    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) {
      statusEl.textContent = 'Please check the highlighted fields above.';
      statusEl.className = 'form-status error';
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());

    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const isConfigured = window.emailjs && EMAILJS_PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY';

    try {
      if (isConfigured) {
        await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          to_email: SHOP_OWNER_EMAIL,
          from_name: data.fullName,
          from_phone: data.phone,
          from_email: data.email,
          service: data.service,
          event_date: data.eventDate || 'Not specified',
          budget: data.budget || 'Not specified',
          message: data.message || '(no message provided)',
        }, EMAILJS_PUBLIC_KEY);

        statusEl.textContent = 'Thank you — your enquiry has been sent. We\'ll reply within 24 hours.';
        statusEl.className = 'form-status success';
        form.reset();
      } else {
        // Fallback: open a pre-filled email in the visitor's mail client
        window.location.href = buildMailtoFallback(data);
        statusEl.textContent = 'Opening your email app to send this enquiry directly — please hit send there. (Email delivery isn\'t fully configured yet — see script.js.)';
        statusEl.className = 'form-status success';
      }
    } catch (err) {
      console.error('Enquiry send failed:', err);
      statusEl.textContent = 'Something went wrong sending your enquiry. Please email us directly at ' + SHOP_OWNER_EMAIL + '.';
      statusEl.className = 'form-status error';
    } finally {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
    }
  });

  /* ---------------------------------------------------------------------
     8. Back to top
  --------------------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});