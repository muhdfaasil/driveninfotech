/* ============================================================
   DRIVEN INFOTECH SOLUTIONS — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     STICKY HEADER
     ---------------------------------------------------------- */
  const header = document.getElementById('site-header');

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ----------------------------------------------------------
     MOBILE NAV TOGGLE
     ---------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close on outside click */
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navMobile.contains(e.target)) {
        navMobile.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    /* Close on Escape */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMobile.classList.contains('open')) {
        navMobile.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }

  /* Mobile sub-nav accordion */
  document.querySelectorAll('.mobile-nav-toggle-sub').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling;
      if (!sub) return;
      const isOpen = sub.style.display === 'flex';
      sub.style.display = isOpen ? 'none' : 'flex';
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ----------------------------------------------------------
     ACTIVE NAV LINK
     ---------------------------------------------------------- */
  (function setActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-list a, .nav-mobile-list a').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const linkPath = new URL(href, window.location.href).pathname;
      if (path === linkPath || (path.endsWith('/') && linkPath === '/index.html')) {
        link.classList.add('active');
      }
    });
  })();

  /* ----------------------------------------------------------
     SCROLL REVEAL (IntersectionObserver)
     ---------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ----------------------------------------------------------
     SMOOTH SCROLL for anchor links
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ----------------------------------------------------------
     PORTFOLIO FILTER
     ---------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        portfolioItems.forEach((item) => {
          const cat = item.dataset.category || '';
          const show = filter === 'all' || cat === filter;
          if (show) {
            item.classList.remove('hidden');
            item.style.opacity = '0';
            item.style.transform = 'translateY(12px)';
            requestAnimationFrame(() => {
              item.style.transition = 'opacity 300ms ease, transform 300ms ease';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            });
          } else {
            item.classList.add('hidden');
            item.style.opacity = '';
            item.style.transform = '';
            item.style.transition = '';
          }
        });
      });
    });
  }

  /* ----------------------------------------------------------
     WHATSAPP CHAT WIDGET
     ---------------------------------------------------------- */
  const waBtn = document.getElementById('wa-btn');
  const waPanel = document.getElementById('wa-panel');
  const waClose = document.getElementById('wa-close');
  const waForm = document.getElementById('wa-form');

  if (waBtn && waPanel) {
    waBtn.addEventListener('click', () => {
      const isOpen = waPanel.classList.toggle('open');
      waBtn.setAttribute('aria-expanded', String(isOpen));
    });

    if (waClose) {
      waClose.addEventListener('click', () => {
        waPanel.classList.remove('open');
        waBtn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = waForm.querySelector('[name="wa-name"]')?.value?.trim() || '';
      const service = waForm.querySelector('[name="wa-service"]')?.value?.trim() || '';
      const message = waForm.querySelector('[name="wa-message"]')?.value?.trim() || '';

      const text = `Hi Driven Infotech! 👋\n\nName: ${name}\nService: ${service}\nMessage: ${message}`;
      const url = `https://wa.me/919846583115?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ----------------------------------------------------------
     CONTACT FORM (mailto)
     ---------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const name    = data.get('name') || '';
      const email   = data.get('email') || '';
      const phone   = data.get('phone') || '';
      const subject = data.get('subject') || 'Enquiry from Website';
      const message = data.get('message') || '';

      const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
      const mailto = `mailto:info@driveninfotech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }

  /* ----------------------------------------------------------
     CAREERS FORM (mailto)
     ---------------------------------------------------------- */
  const careersForm = document.getElementById('careers-form');

  if (careersForm) {
    careersForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(careersForm);
      const name     = data.get('name') || '';
      const email    = data.get('email') || '';
      const phone    = data.get('phone') || '';
      const position = data.get('position') || '';
      const portfolio = data.get('portfolio') || '';
      const cover    = data.get('cover') || '';

      const subject = `Job Application — ${position || 'Open Position'}`;
      const body = `Applicant Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nPosition: ${position}\nPortfolio/LinkedIn: ${portfolio}\n\nCover Letter:\n${cover}`;
      const mailto = `mailto:info@driveninfotech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }

  /* ----------------------------------------------------------
     DUPLICATE MARQUEE TRACK (ensure seamless loop)
     ---------------------------------------------------------- */
  document.querySelectorAll('.marquee-track').forEach((track) => {
    const clone = track.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.parentElement.appendChild(clone);
  });

})();
