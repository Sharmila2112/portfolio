// ============ Header border on scroll ============
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ============ Mobile menu ============
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navMenu.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  })
);

// ============ Theme ============
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// ============ Project filters ============
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('#projects [data-cat]');
filters.forEach((btn) =>
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    items.forEach((el) => {
      const show = f === 'all' || el.dataset.cat.split(' ').includes(f);
      el.classList.toggle('is-hidden', !show);
    });
  })
);

// ============ Reveal on scroll (progressive enhancement) ============
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll(
  '.section h2, .about-body, .flagship, .card, .role, .panel, .skill-group, .contact-form, .contact-list'
);
const chart = document.querySelector('.flagship-chart');

if ('IntersectionObserver' in window && !reduceMotion) {
  revealTargets.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => io.observe(el));
  if (chart) io.observe(chart);
} else if (chart) {
  chart.classList.add('in-view');
}

// ============ Contact form (Formspree, no page reload) ============
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';
  status.textContent = '';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(String(res.status));
    form.reset();
    status.textContent = 'Thanks, your message was sent. I’ll reply by email.';
  } catch {
    status.textContent = 'Sorry, that didn’t send. Please email me directly at sharmila949231@gmail.com.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send message';
  }
});

// ============ Footer year ============
document.getElementById('year').textContent = new Date().getFullYear();
