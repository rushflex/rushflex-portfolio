/* ============================================================
   RushFlex Portfolio — etkileşimler
   Bağımlılık yok · saf JavaScript
   ============================================================ */
(() => {
  'use strict';

  const $ = (selector, ctx = document) => ctx.querySelector(selector);
  const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Yıl ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobil menü ---------- */
  const toggle = $('.nav__toggle');
  const menu = $('#menu');

  const closeMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (menu.classList.contains('is-open') && !event.target.closest('.nav')) closeMenu();
    });

    const desktop = window.matchMedia('(min-width: 821px)');
    const onChange = (event) => { if (event.matches) closeMenu(); };
    if (typeof desktop.addEventListener === 'function') desktop.addEventListener('change', onChange);
  }

  /* ---------- Header kaydırma durumu ---------- */
  const header = $('.site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Görünüme girince ortaya çıkma ---------- */
  const revealEls = $$('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Daktilo efekti ---------- */
  const typedEl = $('#typewriter');
  const phrases = [
    'Junior Front End Developer',
    'Neon arayüz tasarımcısı',
    'Corenya ekosistemi geliştiricisi',
    'Açık kaynak gönüllüsü',
    'Minecraft eklenti ustası'
  ];

  if (typedEl) {
    if (prefersReduced) {
      typedEl.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = phrases[0].length;
      let deleting = false;

      const typeLoop = () => {
        const full = phrases[phraseIndex];
        charIndex += deleting ? -1 : 1;
        typedEl.textContent = full.slice(0, Math.max(0, Math.min(charIndex, full.length)));

        let delay = deleting ? 34 : 68;
        if (!deleting && charIndex >= full.length) {
          deleting = true;
          delay = 2000;
        } else if (deleting && charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          charIndex = 0;
          delay = 380;
        }
        window.setTimeout(typeLoop, delay);
      };

      window.setTimeout(typeLoop, 1400);
    }
  }

  /* ---------- Terminal komut rotasyonu ---------- */
  const termEl = $('#term-line');
  const commands = ['npm run build', 'git push origin main', 'npm test', 'echo "hadi kodlayalım"'];
  if (termEl && !prefersReduced) {
    let cmdIndex = 0;
    window.setInterval(() => {
      cmdIndex = (cmdIndex + 1) % commands.length;
      termEl.textContent = commands[cmdIndex];
    }, 2800);
  }

  /* ---------- Proje filtreleri ---------- */
  const filterButtons = $$('.filter-btn');
  const projectCards = $$('.project');
  const countEl = $('#project-count');

  const applyFilter = (filter) => {
    let visible = 0;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      card.classList.remove('is-entering');
      if (match) {
        visible += 1;
        card.classList.add('is-visible');
        void card.offsetWidth; // animasyonu yeniden başlat
        card.classList.add('is-entering');
      }
    });

    if (countEl) countEl.textContent = String(visible);
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  };

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
    });
    if (countEl) countEl.textContent = String(projectCards.length);
  }

  /* ---------- Aktif menü bağlantısı ---------- */
  const navLinks = $$('.nav__link');
  if ('IntersectionObserver' in window && navLinks.length) {
    const linkById = new Map(navLinks.map((link) => [link.getAttribute('href').slice(1), link]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.remove('is-active'));
        const activeLink = linkById.get(entry.target.id);
        if (activeLink) activeLink.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    linkById.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  /* ---------- Kart üzerinde neon ışık takibi ---------- */
  const glowCards = $$('.glow-card');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && !prefersReduced) {
    glowCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }
})();
