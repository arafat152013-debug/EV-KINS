/* EV King site script. Shop info and scooties live in data.js. */
(function(){
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const intl = n => { n = String(n).replace(/\D/g, ''); return n.startsWith('0') ? '880' + n.slice(1) : n; };
const TEL  = 'tel:+' + intl(SHOP.phone);
const wa   = t => 'https://wa.me/' + intl(SHOP.whatsapp) + '?text=' + encodeURIComponent(t);
const sms  = t => 'sms:+' + intl(SHOP.phone) + '?&body=' + encodeURIComponent(t);
const mail = (s, b) => 'mailto:' + SHOP.email + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
const money = p => typeof p === 'number' ? SHOP.currency + ' ' + p.toLocaleString('en-IN') : p;
const MAP = SHOP.mapLink || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('EV King ' + SHOP.address);
const hello = 'Hello EV King, I want to know about your electric scooty.';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGE = document.body.dataset.page;
document.documentElement.classList.add('js');

/* ---------- contact links ---------- */
$$('[data-tel]').forEach(a => a.href = TEL);
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || hello); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-sms]').forEach(a => a.href = sms(hello));
$$('[data-mail]').forEach(a => a.href = mail('Enquiry about electric scooty', hello));
$$('[data-map]').forEach(a => { a.href = MAP; a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-shop]').forEach(el => { el.textContent = SHOP[el.dataset.shop]; });
$$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

/* ---------- header ---------- */
const hdr = $('header.site'), charge = $('#charge');
function onScroll() {
  hdr.classList.toggle('stuck', scrollY > 8);
  const h = document.documentElement.scrollHeight - innerHeight;
  if (charge) charge.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h) : 0);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const menu = $('#menu'), menuBtn = $('#menuBtn');
if (menuBtn) menuBtn.addEventListener('click', () => {
  const o = menu.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o);
});

/* ---------- search ---------- */
const hay = p => [p.name, p.color || '', p.desc, p.tag, p.status, typeof p.price === 'number' ? p.price : p.price, p.range || '',
  ...Object.entries(p.specs || {}).flat()].join(' ').toLowerCase();
const HAY = PRODUCTS.map(hay);
const find = q => {
  const t = q.toLowerCase().split(/\s+/).filter(Boolean);
  return PRODUCTS.map((p, i) => i).filter(i => t.every(w => HAY[i].includes(w)));
};
const panel = $('#srch'), sin = $('#sq'), sres = $('#sres');
function drawResults() {
  const q = sin.value.trim();
  if (!q) {
    sres.innerHTML = PRODUCTS.map((p, i) => row(p, i)).join('') ;
    return;
  }
  const r = find(q);
  sres.innerHTML = r.length
    ? r.map(i => row(PRODUCTS[i], i)).join('') + `<a class="all" href="scooties.html?q=${encodeURIComponent(q)}">See all results for “${esc(q)}”</a>`
    : `<div class="none">No scooty found for “${esc(q)}”. Try “Red”, “Grey” or “70 km/h”.</div>`;
}
const row = (p, i) => `<a href="scooty.html?i=${i}"><img src="${esc(p.image)}" alt=""><div><b>${esc(p.name)}</b><span>${esc(money(p.price))}${p.range ? ' · ' + esc(p.range) : ''}</span></div></a>`;
function openSearch() { if (!panel) return; panel.classList.add('open'); drawResults(); setTimeout(() => sin.focus(), 30); }
function closeSearch() { panel && panel.classList.remove('open'); }
$$('[data-search]').forEach(b => b.addEventListener('click', openSearch));
if (panel) {
  sin.addEventListener('input', drawResults);
  panel.addEventListener('click', e => { if (e.target === panel || e.target.id === 'sx') closeSearch(); });
  $('#sform').addEventListener('submit', e => {
    e.preventDefault(); const q = sin.value.trim();
    location.href = 'scooties.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
}
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSearch(); closeLb(); }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});

/* ---------- motion helpers ---------- */
function countUp(el, to) {
  if (REDUCED) { el.textContent = money(to); return; }
  const t0 = performance.now(), dur = 1100;
  (function f(t) {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = money(k < 1 ? Math.round(to * e) : to);
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
  es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    $$('[data-count]', en.target).forEach(c => countUp(c, +c.dataset.count));
    io.unobserve(en.target);
  });
}, { threshold: .12 }) : null;
const watch = el => { if (io) io.observe(el); else el.classList.add('in'); };
const watchAll = root => $$('.reveal', root || document).forEach(watch);

/* sparks behind the hero logo */
const sp = $('#sparks');
if (sp && !REDUCED) {
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('i');
    s.className = 'spark' + (i % 3 === 0 ? ' g' : '');
    s.style.left = (4 + Math.random() * 92) + '%';
    s.style.setProperty('--t', (7 + Math.random() * 7).toFixed(1) + 's');
    s.style.setProperty('--dl', (-Math.random() * 12).toFixed(1) + 's');
    sp.appendChild(s);
  }
}

/* ---------- scooty cards ---------- */
function card(p, i, delay) {
  const price = typeof p.price === 'number'
    ? `<div class="price" data-count="${p.price}">${esc(money(p.price))}</div>`
    : `<div class="price txt">${esc(p.price)}</div>`;
  const specs = Object.entries(p.specs || {}).slice(0, 2).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  const out = /out/i.test(p.status);
  return `<article class="card reveal" style="--d:${delay || 0}s">
    <a class="ph" href="scooty.html?i=${i}" aria-label="View ${esc(p.name)}"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></a>
    <div class="body">
      <div class="meta"><span class="badge${out ? ' out' : ''}">${esc(p.status || 'Available')}</span>${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}</div>
      <h3><a href="scooty.html?i=${i}">${esc(p.name)}</a></h3>
      ${p.color ? `<div class="colour"><i class="sw sw-${esc(p.color.toLowerCase())}"></i>Colour: ${esc(p.color)}</div>` : ''}
      ${price}${p.range ? `<div class="pnote">Range ${esc(p.range)}</div>` : ''}
      <dl class="specs">${specs}</dl>
      <div class="actions">
        <a class="btn btn-line small" href="scooty.html?i=${i}">Details</a>
        <a class="btn btn-solid small" target="_blank" rel="noopener" href="${esc(wa('Hello EV King, I want to know about the ' + p.name + ' (' + money(p.price) + ').'))}"><svg class="ic fill"><use href="#i-wa"/></svg>WhatsApp</a>
      </div>
    </div></article>`;
}
const startPrice = p => typeof p.price === 'number' ? p.price : (parseFloat((String(p.range || '').match(/[\d.]+/) || [0])[0]) * 1000 || 1e12);

/* ---------- page: home ---------- */
if (PAGE === 'home') {
  $('#featured').innerHTML = PRODUCTS.slice(0, 3).map((p, i) => card(p, i, i * .1)).join('');
  $('#chips').innerHTML = [...new Set(PRODUCTS.map(p => p.color).filter(Boolean))].map(c => `<a class="chip" href="scooties.html?q=${encodeURIComponent(c)}">${esc(c)} scooter</a>`).join('')
    + '<a class="chip" href="scooties.html?q=70%20km%2Fh">70 km/h</a>';
  const n = PRODUCTS.filter(p => typeof p.price === 'number');
  const lowest = n.length ? Math.min(...n.map(p => p.price)) : null;
  const hs = $('#heroSub');
  if (hs) hs.textContent = 'Find your scooty at EV King, ' + SHOP.address + '. See prices and details, then call or message us. There is no online payment.';
}
$$('#features').forEach(el => el.innerHTML = FEATURES.map((f, i) =>
  `<div class="why-item reveal" style="--d:${(i * .08).toFixed(2)}s"><div class="ring"><svg class="ic"><use href="#i-bolt"/></svg></div><b>${esc(f.title)}</b><span>${esc(f.text)}</span></div>`).join(''));

/* ---------- page: all scooties ---------- */
if (PAGE === 'scooties') {
  const box = $('#products'), cnt = $('#count'), q = $('#tq'), sort = $('#sort');
  let filter = 'all';
  const params = new URLSearchParams(location.search);
  q.value = params.get('q') || '';
  const tags = [...new Set(PRODUCTS.map(p => p.color).filter(Boolean))];
  $('#fchips').innerHTML = ['All', 'Available', ...tags].map(t => `<button type="button" class="chip" data-f="${esc(t.toLowerCase())}" aria-pressed="${t === 'All'}">${esc(t)}</button>`).join('');
  function draw() {
    let ids = find(q.value.trim());
    if (filter === 'available') ids = ids.filter(i => !/out/i.test(PRODUCTS[i].status));
    else if (filter !== 'all') ids = ids.filter(i => (PRODUCTS[i].color || '').toLowerCase() === filter);
    if (sort.value === 'low') ids.sort((a, b) => startPrice(PRODUCTS[a]) - startPrice(PRODUCTS[b]));
    if (sort.value === 'high') ids.sort((a, b) => startPrice(PRODUCTS[b]) - startPrice(PRODUCTS[a]));
    cnt.textContent = ids.length + (ids.length === 1 ? ' scooty' : ' scooties') + (q.value.trim() ? ' for “' + q.value.trim() + '”' : '');
    box.innerHTML = ids.length ? ids.map((i, k) => card(PRODUCTS[i], i, k * .08)).join('')
      : `<div class="empty" style="grid-column:1/-1"><b>No scooty found</b>Try a different word, like “Red”, “Grey” or “battery”.<div class="cta"><button class="btn btn-solid" id="clear" type="button">Show all scooties</button></div></div>`;
    watchAll(box);
    const c = $('#clear'); if (c) c.onclick = () => { q.value = ''; filter = 'all'; $$('#fchips .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === 'all')); draw(); };
  }
  q.addEventListener('input', draw); sort.addEventListener('change', draw);
  $('#fchips').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f; $$('#fchips .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw();
  });
  draw();
}

/* ---------- page: one scooty ---------- */
if (PAGE === 'scooty') {
  const i = parseInt(new URLSearchParams(location.search).get('i'), 10), p = PRODUCTS[i], root = $('#detail');
  if (!p) {
    root.innerHTML = `<div class="empty"><b>We could not find that scooty</b>It may have been removed.<div class="cta"><a class="btn btn-solid" href="scooties.html">See all scooties</a></div></div>`;
  } else {
    document.title = p.name + ' | EV King';
    $('#crumbName').textContent = p.name;
    const out = /out/i.test(p.status);
    const specs = [...(p.color ? [['Colour', p.color]] : []), ...Object.entries(p.specs || {})].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const msg = 'Hello EV King, I want to know about the ' + p.name + ' (' + money(p.price) + ').';
    root.innerHTML = `<button class="bigph rise" id="bigph" type="button" aria-label="Open photo bigger"><img src="${esc(p.image)}" alt="${esc(p.name)}"></button>
      <div class="dinfo rise" style="--d:.1s">
        <div class="meta"><span class="badge${out ? ' out' : ''}">${esc(p.status || 'Available')}</span>${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}</div>
        <h1>${esc(p.name)}</h1>
        ${typeof p.price === 'number' ? `<div class="price" data-count="${p.price}">${esc(money(p.price))}</div>` : `<div class="price txt">${esc(p.price)}</div>`}
        ${p.range ? `<div class="pnote">Price range ${esc(p.range)}</div>` : ''}
        <p class="desc">${esc(p.desc || '')}</p>
        ${specs ? `<dl class="specs">${specs}</dl>` : ''}
        <div class="dact">
          <a class="btn btn-solid full" target="_blank" rel="noopener" href="${esc(wa(msg))}"><svg class="ic fill"><use href="#i-wa"/></svg>Ask on WhatsApp</a>
          <a class="btn btn-line" href="${TEL}"><svg class="ic"><use href="#i-phone"/></svg>Call</a>
          <a class="btn btn-line" href="${esc(sms(msg))}"><svg class="ic"><use href="#i-sms"/></svg>SMS</a>
          <a class="btn btn-line full" href="${esc(mail('Enquiry about ' + p.name, msg))}"><svg class="ic"><use href="#i-mail"/></svg>Email us</a>
        </div>
        <p class="desc" style="font-size:15px">There is no online payment. Call or message us, then visit the shop.</p>
      </div>`;
    $$('[data-count]', root).forEach(c => countUp(c, +c.dataset.count));
    $('#bigph').addEventListener('click', () => openLb(p.image, p.name));
    const rel = PRODUCTS.map((q, k) => k).filter(k => k !== i);
    if (rel.length) { $('#related').innerHTML = rel.slice(0, 3).map((k, n) => card(PRODUCTS[k], k, n * .1)).join(''); $('#relsec').hidden = false; }
  }
}

/* ---------- page: contact ---------- */
if (PAGE === 'contact') {
  const sel = $('#model');
  sel.innerHTML = '<option value="">Not sure yet</option>' + PRODUCTS.map(p => `<option>${esc(p.name)}</option>`).join('');
  $('#enq').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target), how = e.submitter && e.submitter.value;
    const t = 'Hello EV King,\nName: ' + f.get('name') + '\nPhone: ' + f.get('phone') +
      (f.get('model') ? '\nScooty: ' + f.get('model') : '') + (f.get('msg') ? '\n' + f.get('msg') : '');
    if (how === 'sms') location.href = sms(t); else window.open(wa(t), '_blank', 'noopener');
  });
}

/* ---------- lightbox ---------- */
const lb = $('#lb');
function openLb(src, alt) { if (!lb) return; $('#lbImg').src = src; $('#lbImg').alt = alt || ''; lb.classList.add('open'); }
function closeLb() { lb && lb.classList.remove('open'); }
if (lb) lb.addEventListener('click', e => { if (e.target === lb || e.target.id === 'lbClose') closeLb(); });

/* ---------- soft tilt on the hero logo (mouse only) ---------- */
const hl = $('.hero-logo');
if (hl && !REDUCED && matchMedia('(hover:hover)').matches) {
  const h = $('.hero');
  h.addEventListener('pointermove', e => {
    const r = h.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    hl.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg)`;
  });
  h.addEventListener('pointerleave', () => hl.style.transform = '');
  hl.style.transition = 'transform .25s ease-out';
}

watchAll();
})();
