/* ===== EDIT THESE once your Google Voice number and business email are set up ===== */
const CONTACT = { phone: "", email: "" };   // e.g. phone: "(970) 555-1234", email: "gallacherdigitalsolutions@gmail.com"
const FOUNDING_SPOTS_LEFT = 5;              // lower this each time you sign a client; 0 hides the offer

const $ = id => document.getElementById(id);
const telOf = p => 'tel:+1' + p.replace(/\D/g, '').slice(-10);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Contact lines (preview page) and "call or text me" line (home)
if (CONTACT.phone) {
  $('cl')?.insertAdjacentHTML('beforeend', `<a class="cl" href="${telOf(CONTACT.phone)}"><svg class="ic"><use href="#i-phone"/></svg>Call or text ${CONTACT.phone}</a>`);
  const dp = $('directPhone');
  if (dp) { dp.textContent = CONTACT.phone; dp.href = telOf(CONTACT.phone); $('direct').hidden = false; }
}
if (CONTACT.email) $('cl')?.insertAdjacentHTML('beforeend', `<a class="cl" href="mailto:${CONTACT.email}"><svg class="ic"><use href="#i-mail"/></svg>${CONTACT.email}</a>`);
if ($('found')) { if (FOUNDING_SPOTS_LEFT > 0) $('spots').textContent = `${FOUNDING_SPOTS_LEFT} of 5 spots left.`; else $('found').remove(); }
$('y').textContent = new Date().getFullYear();

// Preview page: prefill from the home page box (?q=...)
const q = new URLSearchParams(location.search).get('q');
const lead = document.querySelector('form.lead');
if (q && lead) {
  const isUrl = /\.[a-z]{2,}(\/|$)/i.test(q) && !/\s/.test(q);
  lead.elements[isUrl ? 'website' : 'business'].value = q;
  lead.elements.name.focus();
}

// Grid wave + mobile sticky button, both driven by scroll
const grid = document.querySelector('.grid-bg'), sticky = $('sticky');
let raf = 0;
addEventListener('scroll', () => {
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    if (!reduce) grid.style.setProperty('--wy', (scrollY * .6 % (innerHeight * 1.6) / innerHeight * 100 - 30) + '%');
    sticky?.classList.toggle('show', scrollY > 400);
  });
}, { passive: true });

// Scale live site previews to fit their frames
const fit = () => document.querySelectorAll('[data-w]').forEach(s => {
  const w = +(innerWidth < 920 && s.dataset.wm || s.dataset.w), k = s.clientWidth / w, i = s.querySelector('iframe');
  i.style.width = w + 'px'; i.style.height = (s.clientHeight / k) + 'px'; i.style.transform = `scale(${k})`;
});
addEventListener('resize', fit); addEventListener('load', fit); fit();

// Before/after slider
const ba = $('ba');
if (ba) { const r = ba.querySelector('input'); r.addEventListener('input', () => ba.style.setProperty('--x', r.value + '%')); }

// Hero demo: rotate through example businesses (fictional)
const ds = $('ds');
if (ds) {
  const ICONS = {
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    cup: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>',
    leaf: '<path d="M5 21c0-9 6-15 16-16-1 10-7 16-16 16zm0 0 8-8"/>'
  };
  const DEMOS = [
    { name: 'Summit Plumbing', url: 'summitplumbing.com', tag: 'Local plumber', head: 'Fixed right the first time', btn: 'Call now', cta: 'Get a quote', c: '#2b5f8f', t: '#edf2f7', icon: 'wrench' },
    { name: 'Juniper Coffee', url: 'junipercoffee.com', tag: 'Café and bakery', head: 'Your new morning ritual', btn: 'Order ahead', cta: 'See the menu', c: '#8a5a3b', t: '#f7efe6', icon: 'cup' },
    { name: 'Willow Hair Studio', url: 'willowhairstudio.com', tag: 'Hair salon', head: 'Look good, feel better', btn: 'Book now', cta: 'Book online', c: '#8e4a66', t: '#f8eef2', icon: 'scissors' },
    { name: 'Greenline Landscaping', url: 'greenlinelandscaping.com', tag: 'Landscaping and lawn care', head: 'Love your yard again', btn: 'Call now', cta: 'Free estimate', c: '#2f5d46', t: '#edf3ee', icon: 'leaf' }
  ];
  const tabs = [...document.querySelectorAll('#tabs button')];
  let di = 0, auto = !reduce;
  const show = i => {
    const d = DEMOS[i];
    ds.style.setProperty('--c', d.c); ds.style.setProperty('--t', d.t);
    $('dname').textContent = d.name; $('durl').textContent = d.url; $('dtag').textContent = d.tag;
    $('dhead').textContent = d.head; $('dbtn').textContent = d.btn; $('dcta').textContent = d.cta; $('dicon').innerHTML = ICONS[d.icon];
    tabs.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i); });
  };
  const go = i => { di = i; ds.classList.add('swap'); setTimeout(() => { show(di); ds.classList.remove('swap'); }, 300); };
  show(0);
  tabs.forEach((b, j) => b.addEventListener('click', () => { auto = false; go(j); }));
  setInterval(() => { if (auto && !document.hidden) go((di + 1) % DEMOS.length); }, 4000);
}
