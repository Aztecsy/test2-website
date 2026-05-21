/* ============================================================
   RIYADH AIR — script.js
   ============================================================ */

'use strict';

/* ---------- Toast ---------- */
function showToast(msg, type = 'default', icon = '') {
  const tc = document.getElementById('toast-container');
  if (!tc) return;
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `${icon ? `<span>${icon}</span>` : ''}<span>${msg}</span>`;
  tc.appendChild(t);
  setTimeout(() => { t.style.animation = 'slideOut .3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3500);
}

/* ---------- Theme ---------- */
function initTheme() {
  const saved = localStorage.getItem('ra-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ra-theme', next);
    showToast(next === 'dark' ? 'Dark mode on' : 'Light mode on', 'default', next === 'dark' ? '🌙' : '☀️');
  });
}

/* ---------- Loader ---------- */
function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 500);
    }, 800);
  });
}

/* ---------- Navbar ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  function openMenu() {
    mobileMenu?.classList.add('open');
    overlay?.classList.add('open');
    hamburger?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu?.classList.remove('open');
    overlay?.classList.remove('open');
    hamburger?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', openMenu);
  mobileClose?.addEventListener('click', closeMenu);
  overlay?.addEventListener('click', closeMenu);
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Fade In ---------- */
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ---------- Cookie Banner ---------- */
function initCookies() {
  const banner = document.getElementById('cookie-banner');
  if (!banner || localStorage.getItem('ra-cookies')) return;
  setTimeout(() => banner.classList.add('visible'), 1200);
  document.getElementById('cookie-accept')?.addEventListener('click', () => {
    localStorage.setItem('ra-cookies', '1');
    banner.style.transform = 'translateY(100%)';
  });
  document.getElementById('cookie-decline')?.addEventListener('click', () => {
    banner.style.transform = 'translateY(100%)';
  });
}

/* ---------- Search Tabs ---------- */
function initSearchTabs() {
  const tabs = document.querySelectorAll('.search-tab');
  tabs.forEach(t => {
    t.addEventListener('click', () => {
      tabs.forEach(x => x.classList.remove('active'));
      t.classList.add('active');
    });
  });
}

/* ---------- Swap Button ---------- */
function initSwap() {
  const btn = document.getElementById('swap-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const from = document.getElementById('origin-input');
    const to   = document.getElementById('dest-input');
    if (!from || !to) return;
    [from.value, to.value] = [to.value, from.value];
  });
}

/* ---------- Passenger Picker ---------- */
function initPassengers() {
  const btn = document.getElementById('passengers-btn');
  const popup = document.getElementById('passengers-popup');
  if (!btn || !popup) return;

  btn.addEventListener('click', e => {
    e.stopPropagation();
    popup.style.display = popup.style.display === 'none' ? 'block' : 'none';
  });
  document.addEventListener('click', e => {
    if (!popup.contains(e.target) && e.target !== btn) popup.style.display = 'none';
  });

  const counts = { adults: 1, children: 0, infants: 0 };

  function updateBtn() {
    const total = counts.adults + counts.children + counts.infants;
    btn.textContent = `${total} Passenger${total > 1 ? 's' : ''}`;
  }

  document.querySelectorAll('.pax-minus, .pax-plus').forEach(b => {
    b.addEventListener('click', e => {
      e.stopPropagation();
      const type = b.dataset.type;
      const delta = b.classList.contains('pax-plus') ? 1 : -1;
      const min = type === 'adults' ? 1 : 0;
      const max = 9;
      counts[type] = Math.max(min, Math.min(max, counts[type] + delta));
      document.getElementById(`count-${type}`).textContent = counts[type];
      updateBtn();
    });
  });
}

/* ---------- Search Submit ---------- */
function initSearchSubmit() {
  const form = document.getElementById('flight-search-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const from = document.getElementById('origin-input')?.value?.trim();
    const to   = document.getElementById('dest-input')?.value?.trim();
    if (!from || !to) { showToast('Please enter origin and destination', 'error', '✈️'); return; }
    showToast(`Searching flights ${from} → ${to}…`, 'default', '🔍');
  });
}

/* ---------- Destinations Carousel ---------- */
const DESTINATIONS = [
  { city: 'Dubai', country: 'UAE', code: 'DXB', price: 249, img: 'dubai' },
  { city: 'London', country: 'United Kingdom', code: 'LHR', price: 649, img: 'london' },
  { city: 'Paris', country: 'France', code: 'CDG', price: 699, img: 'paris' },
  { city: 'New York', country: 'United States', code: 'JFK', price: 1099, img: 'newyork' },
  { city: 'Cairo', country: 'Egypt', code: 'CAI', price: 199, img: 'cairo' },
  { city: 'Istanbul', country: 'Turkey', code: 'IST', price: 349, img: 'istanbul' },
  { city: 'Singapore', country: 'Singapore', code: 'SIN', price: 899, img: 'singapore' },
  { city: 'Tokyo', country: 'Japan', code: 'NRT', price: 1149, img: 'tokyo' },
];

function initDestinations() {
  const track = document.getElementById('dest-track');
  if (!track) return;

  track.innerHTML = DESTINATIONS.map(d => `
    <div class="dest-card fade-in" onclick="showToast('Explore ${d.city}!','default','✈️')">
      <img class="dest-card-img" src="https://picsum.photos/seed/${d.img}/400/533" alt="${d.city}" loading="lazy">
      <div class="dest-card-info">
        <div class="dest-city">${d.city}</div>
        <div class="dest-country">${d.country}</div>
        <div class="dest-from">From <strong>SAR ${(d.price * 3.75).toFixed(0)}</strong></div>
      </div>
    </div>
  `).join('');

  const prevBtn = document.getElementById('dest-prev');
  const nextBtn = document.getElementById('dest-next');
  const scrollAmt = 240;

  prevBtn?.addEventListener('click', () => track.scrollBy({ left: -scrollAmt * 2, behavior: 'smooth' }));
  nextBtn?.addEventListener('click', () => track.scrollBy({ left: scrollAmt * 2, behavior: 'smooth' }));
}

/* ---------- Flight Status ---------- */
const MOCK_FLIGHTS = {
  'RX101': { dest: 'Dubai (DXB)', dep: '10:45', arr: '12:55', status: 'on-time', label: 'On Time', gate: 'A12', aircraft: 'Boeing 787' },
  'RX202': { dest: 'London (LHR)', dep: '13:20', arr: '19:05', status: 'boarding', label: 'Boarding', gate: 'B7', aircraft: 'Airbus A350' },
  'RX315': { dest: 'Cairo (CAI)', dep: '08:00', arr: '10:30', status: 'delayed', label: 'Delayed +35min', gate: 'C4', aircraft: 'Boeing 737' },
  'RX440': { dest: 'Istanbul (IST)', dep: '16:50', arr: '21:10', status: 'on-time', label: 'On Time', gate: 'A3', aircraft: 'Airbus A321' },
  'RX512': { dest: 'Paris (CDG)', dep: '22:15', arr: '05:30', status: 'on-time', label: 'On Time', gate: 'D9', aircraft: 'Airbus A350' },
  'RX620': { dest: 'New York (JFK)', dep: '02:30', arr: '10:20', status: 'delayed', label: 'Delayed +1h', gate: 'B2', aircraft: 'Boeing 777' },
};

function initFlightStatus() {
  const searchBtn = document.getElementById('status-search-btn');
  const input = document.getElementById('status-input');
  const result = document.getElementById('status-result');
  if (!searchBtn) return;

  function doSearch() {
    const q = input?.value?.toUpperCase().trim().replace(/\s/g, '');
    if (!q) { showToast('Enter a flight number (e.g. RX101)', 'error', '✈️'); return; }

    const flight = MOCK_FLIGHTS[q];
    if (!flight) {
      showToast(`Flight ${q} not found`, 'error', '✈️');
      result.style.display = 'none';
      return;
    }

    const statusClass = { 'on-time': 'status-on-time', 'delayed': 'status-delayed', 'boarding': 'status-boarding' }[flight.status] || 'status-on-time';
    const icon = { 'on-time': '✓', 'delayed': '⚠', 'boarding': '🚶' }[flight.status] || '✓';

    result.style.display = 'block';
    result.innerHTML = `
      <div class="status-result-header">
        <span class="status-flight-no">Flight ${q}</span>
        <span class="status-badge ${statusClass}">${icon} ${flight.label}</span>
      </div>
      <div class="status-info-grid">
        <div class="status-info-item"><label>Destination</label><span>${flight.dest}</span></div>
        <div class="status-info-item"><label>Departure</label><span>${flight.dep}</span></div>
        <div class="status-info-item"><label>Arrival (local)</label><span>${flight.arr}</span></div>
        <div class="status-info-item"><label>Gate</label><span>${flight.gate}</span></div>
        <div class="status-info-item"><label>Aircraft</label><span>${flight.aircraft}</span></div>
        <div class="status-info-item"><label>Terminal</label><span>T1 — King Khalid</span></div>
      </div>
    `;
  }

  searchBtn.addEventListener('click', doSearch);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
}

/* ---------- Departure Board ---------- */
const DEPARTURES = [
  { flight: 'RX101', dest: 'Dubai', code: 'DXB', time: '10:45', gate: 'A12', status: 'boarding', aircraft: 'B787' },
  { flight: 'RX202', dest: 'London', code: 'LHR', time: '13:20', gate: 'B7', status: 'on-time', aircraft: 'A350' },
  { flight: 'RX315', dest: 'Cairo', code: 'CAI', time: '14:05', gate: 'C4', status: 'delayed', aircraft: 'B737' },
  { flight: 'RX440', dest: 'Istanbul', code: 'IST', time: '16:50', gate: 'A3', status: 'on-time', aircraft: 'A321' },
  { flight: 'RX512', dest: 'Paris', code: 'CDG', time: '22:15', gate: 'D9', status: 'scheduled', aircraft: 'A350' },
  { flight: 'RX620', dest: 'New York', code: 'JFK', time: '02:30', gate: 'B2', status: 'delayed', aircraft: 'B777' },
];

function initDepartures() {
  const tbody = document.getElementById('dep-body');
  if (!tbody) return;

  const statusInfo = {
    'boarding':  { cls: 'dep-boarding',  label: 'Boarding' },
    'on-time':   { cls: 'dep-on-time',   label: 'On Time' },
    'delayed':   { cls: 'dep-delayed',   label: 'Delayed' },
    'scheduled': { cls: 'dep-scheduled', label: 'Scheduled' },
  };

  tbody.innerHTML = DEPARTURES.map(d => {
    const s = statusInfo[d.status];
    return `
      <div class="dep-row">
        <div class="dep-flight">${d.flight}</div>
        <div><div class="dep-dest">${d.dest}</div><div class="dep-dest-code">${d.code}</div></div>
        <div class="dep-time">${d.time}</div>
        <div class="dep-gate">Gate ${d.gate}</div>
        <div><span class="dep-status-badge ${s.cls}">${s.label}</span></div>
        <div class="dep-aircraft">${d.aircraft}</div>
      </div>
    `;
  }).join('');
}

/* ---------- Accordion (FAQ) ---------- */
function initAccordions() {
  document.querySelectorAll('.acc-header').forEach(h => {
    h.addEventListener('click', () => {
      const item = h.closest('.acc-item');
      const body = item.querySelector('.acc-body');
      const icon = h.querySelector('.acc-icon');
      const open = item.classList.contains('open');

      document.querySelectorAll('.acc-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.acc-body').style.maxHeight = '0';
        o.querySelector('.acc-icon').textContent = '+';
      });

      if (!open) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
        if (icon) icon.textContent = '−';
      }
    });
  });
}

/* ---------- Offer card clicks ---------- */
function initOffers() {
  document.querySelectorAll('.offer-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('h3')?.textContent;
      showToast(`Viewing deal: ${name}`, 'default', '✈️');
    });
  });
}

/* ---------- Newsletter ---------- */
function initNewsletter() {
  document.querySelectorAll('.footer-nl-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input?.value?.includes('@')) {
        showToast('You\'re subscribed! Welcome aboard.', 'success', '✉️');
        input.value = '';
      } else {
        showToast('Please enter a valid email.', 'error', '📧');
      }
    });
  });
}

/* ---------- Sfeer Join ---------- */
function initSfeer() {
  document.getElementById('sfeer-join-btn')?.addEventListener('click', () => {
    showToast('Redirecting to Sfeer registration…', 'default', '⭐');
  });
}

/* ---------- Store Buttons ---------- */
function initStore() {
  document.querySelectorAll('.store-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const name = btn.querySelector('.store-btn-name')?.textContent;
      showToast(`Opening ${name}…`, 'default', '📱');
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initNavbar();
  initBackToTop();
  initFadeIn();
  initCookies();
  initSearchTabs();
  initSwap();
  initPassengers();
  initSearchSubmit();
  initDestinations();
  initFadeIn(); // re-run after destinations injected
  initFlightStatus();
  initDepartures();
  initAccordions();
  initOffers();
  initNewsletter();
  initSfeer();
  initStore();

  // Re-observe new fade-in elements after dynamic content
  setTimeout(initFadeIn, 100);
});
