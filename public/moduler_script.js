document.addEventListener("DOMContentLoaded", () => {
  const btnHamb = document.getElementById('btnHamb');
  const btnClose = document.getElementById('btnClose');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const desktopNav = document.getElementById('desktopNav');
  const mobileNav = document.getElementById('mobileNav');

  // DRY: clone desktop nav into mobile nav
  mobileNav.innerHTML = desktopNav.innerHTML;

  setupAccordion(document);
  setupAccordion(mobileNav);

  btnHamb.addEventListener('click', toggleSidebar);
  btnClose.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  window.addEventListener('resize', () => { if (window.innerWidth >= 821) closeSidebar(); });

  // theme toggle
  setupTheme();

  // Example: Generate cards dynamically
  generateCards();
});

/* ------- Accordion -------- */
function setupAccordion(root) {
  root.querySelectorAll('.submenu-toggle').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.classList.toggle('open', !isOpen);
    });
  });
}

/* ------- Sidebar open/close + focus trap -------- */
let trap;
function toggleSidebar() { sidebar.classList.contains('open') ? closeSidebar() : openSidebar(); }
function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('show');
  if (window.createFocusTrap) {
    trap = window.createFocusTrap(sidebar, { escapeDeactivates: false });
    trap.activate();
  }
}
function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  if (trap) trap.deactivate();
}

/* ------- Theme toggle -------- */
function setupTheme() {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    document.documentElement.dataset.theme = dark ? '' : 'dark';
    btn.setAttribute('aria-pressed', String(!dark));
  });
}

/* ------- Generate Cards (demo) -------- */
function generateCards() {
  const container = document.getElementById('cards');
  for (let i = 1; i <= 8; i++) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<strong>Card ${i}</strong><p>This is card content.</p>`;
    container.appendChild(card);
  }
}
