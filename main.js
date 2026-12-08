/* ==========================================================================
   Portfolio interactions
   1. Mobile menu toggle
   2. Navbar border on scroll
   3. Active nav link while scrolling (scroll-spy)
   4. Scroll-reveal animations
   5. Copy-email button
   6. Footer year
   ========================================================================== */
{
  document.documentElement.classList.add('js');

  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const links = [...document.querySelectorAll('.nav__link')];

  /* ---------- 1. Mobile menu ---------- */
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (menu.classList.contains('is-open') && !nav.contains(e.target)) setMenu(false);
  });

  /* ---------- 2. Navbar border once the page scrolls ---------- */
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Scroll-spy: highlight the section in view ---------- */
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => {
          const active = l.getAttribute('href') === '#' + entry.target.id;
          l.classList.toggle('is-active', active);
          if (active) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));

    /* ---------- 4. Reveal on scroll ---------- */
    const revealTargets = document.querySelectorAll(
      '.hero__text, .hero__visual, .service, .about__content, .project, .contact__inner'
    );
    const revealer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      revealer.observe(el);
    });
  }

  /* ---------- 5. Copy email ---------- */
  const copyBtn = document.getElementById('copyEmail');
  const status = document.getElementById('copyStatus');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      status.textContent = 'Copied!';
    } catch {
      status.textContent = 'Select the address to copy';
    }
    setTimeout(() => { status.textContent = ''; }, 2500);
  });

  /* ---------- 6. Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Resume button: warn gently while the placeholder link is still in place */
  const resume = document.getElementById('resumeBtn');
  if (resume.getAttribute('href') === '#') {
    resume.removeAttribute('target');
    resume.title = 'Resume link coming soon';
    resume.addEventListener('click', (e) => e.preventDefault());
  }
}
