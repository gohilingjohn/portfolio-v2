document.documentElement.classList.add('js');

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Footer year
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scroll progress bar
const progress = $('#progress');
const updateProgress = () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
  if (progress) progress.style.width = pct + '%';
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal on scroll
const revealEls = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// Cursor-follow glow on cards
$$('.card[data-glow]').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - rect.left + 'px');
    card.style.setProperty('--my', e.clientY - rect.top + 'px');
  });
});

// Mobile nav
const toggle = $('#navToggle');
const menu = $('#navMenu');

const closeMenu = () => {
  menu.classList.remove('open');
  toggle.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
};

const openMenu = () => {
  menu.classList.add('open');
  toggle.classList.add('open');
  toggle.setAttribute('aria-expanded', 'true');
};

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    menu.classList.contains('open') ? closeMenu() : openMenu();
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });

  document.addEventListener('click', (e) => {
    if (menu.classList.contains('open') && !toggle.contains(e.target) && !menu.contains(e.target)) {
      closeMenu();
    }
  });
}

// Live status
const STATUS_URL = 'https://noypinews.blog/office-status.json';
const STATUS_INTERVAL = 60000;
const statusText = $('#statusText');
const statusDot = $('#statusDot');

const extractCounts = (data) => {
  const bots = data && data.bots ? data.bots : null;
  if (!bots) return null;
  const n = Number(bots.online);
  const m = Number(bots.total);
  if (Number.isFinite(n) && Number.isFinite(m)) return { n, m };
  return null;
};

const setStatusText = (text) => {
  if (statusText) statusText.textContent = text;
};

const updateStatus = async () => {
  try {
    const res = await fetch(STATUS_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error('status request failed');
    const data = await res.json();
    const counts = extractCounts(data);
    const running = data && data.gateway && data.gateway.state === 'running';

    if (running) {
      setStatusText(`My systems are running right now · ${counts ? counts.n : '...'} of ${counts ? counts.m : '...'} bots online`);
      if (statusDot) statusDot.classList.remove('idle');
    } else {
      setStatusText(counts ? `Systems idle right now · ${counts.n} of ${counts.m} bots online` : 'Systems idle right now · ...');
      if (statusDot) statusDot.classList.add('idle');
    }
  } catch (err) {
    // Graceful fallback: keep the default static text, never break the page.
  }
};

updateStatus();
setInterval(updateStatus, STATUS_INTERVAL);
