/* The Fig Crew — motion + interaction engine */
{
const html = document.documentElement;
const R = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const store = {
  get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} }
};
if (G && ST) G.registerPlugin(ST);

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!R && window.Lenis && G) {
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ST.update);
  G.ticker.add(t => lenis.raf(t * 1000));
  G.ticker.lagSmoothing(0);
}
const scrollToEl = (el) => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: -90, duration: 1.4 }) : el.scrollIntoView({ behavior: R ? 'auto' : 'smooth' }); };
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href').slice(1); const t = id && document.getElementById(id);
  if (t) { e.preventDefault(); scrollToEl(t); }
}));

/* ---------- Text splitting ---------- */
function splitWords(el){
  const out = [];
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w';
        const i = document.createElement('span'); i.textContent = p; w.append(i); frag.append(w); out.push(i);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== 'BR') {
      const w = document.createElement('span'); w.className = 'w';
      const i = document.createElement('span'); n.replaceWith(w); i.append(n); w.append(i); out.push(i);
    }
  });
  return out;
}
function litWords(el){
  const out = [];
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.append(p); return; }
        const s = document.createElement('span'); s.className = 'wd'; s.textContent = p; frag.append(s); out.push(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el); return out;
}

/* ---------- Nav ---------- */
const nav = $('.nav');
const darkSecs = $$('[data-nav="dark"]');
let lastY = 0;
function navTick(){
  const y = window.scrollY;
  if (!nav) return;
  nav.classList.toggle('solid', y > 24);
  if (!html.classList.contains('menu-open')) nav.classList.toggle('hide', y > 260 && y > lastY + 2);
  if (y < lastY - 2) nav.classList.remove('hide');
  lastY = y;
  const probe = 42;
  nav.classList.toggle('on-dark', darkSecs.some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; }));
}
let navQ = false;
window.addEventListener('scroll', () => { if (!navQ) { navQ = true; requestAnimationFrame(() => { navTick(); navQ = false; }); } }, { passive: true });
navTick();
const burger = $('.burger');
if (burger) burger.addEventListener('click', () => {
  const open = !html.classList.contains('menu-open');
  html.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  if (lenis) open ? lenis.stop() : lenis.start();
  $$('.drawer a.big').forEach((a, i) => a.style.transitionDelay = open ? (0.18 + i * 0.06) + 's' : '0s');
});

/* ---------- Page transitions ---------- */
const curtain = $('.curtain');
function isInternal(a){
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
  const href = a.getAttribute('href') || '';
  if (!href || href.startsWith('#') || /^(mailto|tel|https?:|\/\/)/i.test(href)) return false;
  return true;
}
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || !isInternal(a)) return;
  const href = a.getAttribute('href');
  if (R || !G || !curtain) return;
  e.preventDefault();
  if (lenis) lenis.stop();
  html.classList.remove('menu-open');
  G.fromTo(curtain, { yPercent: 101 }, { yPercent: 0, duration: .75, ease: 'expo.inOut', onComplete: () => { store.set('tfc-nav', '1'); location.href = href; } });
});
window.addEventListener('pageshow', e => { if (e.persisted && curtain && G) { G.set(curtain, { yPercent: 101 }); if (lenis) lenis.start(); } });

/* ---------- Intro (preloader or curtain lift) ---------- */
function intro(done){
  const first = html.classList.contains('first');
  const arriving = html.classList.contains('arriving');
  store.set('tfc-seen', '1'); store.set('tfc-nav', '');
  if (!G || R) { html.classList.remove('first', 'arriving'); const l = $('.loader'); if (l) l.remove(); done(); return; }
  if (curtain) { G.set(curtain, { yPercent: arriving ? 0 : 101 }); html.classList.remove('arriving'); }
  if (first) {
    const l = $('.loader'); const pts = $$('.loader .lp'); const n = $('.loader b');
    const dirs = [[0,-60],[60,0],[0,60],[-60,0]];
    pts.forEach((p, i) => G.set(p, { x: dirs[i][0], y: dirs[i][1], rotation: -90, opacity: 0, transformOrigin: '50% 50%' }));
    const o = { v: 0 };
    const tl = G.timeline({ onComplete: () => { l.remove(); html.classList.remove('first'); } });
    tl.to(pts, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .09 }, 0)
      .to(o, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { if (n) n.textContent = String(Math.round(o.v)).padStart(3, '0'); } }, 0)
      .to('.loader svg', { rotation: 90, scale: .85, duration: .6, ease: 'power3.in' }, 1.25)
      .to(l, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, 1.55)
      .add(done, 1.75);
    G.set(l, { clipPath: 'inset(0 0 0% 0)' });
  } else if (arriving && curtain) {
    G.to(curtain, { yPercent: -101, duration: .9, ease: 'expo.inOut', delay: .05 });
    G.delayedCall(.35, done);
  } else done();
}

/* ---------- Reveals ---------- */
function reveals(){
  if (!G || R) return;
  SPLITS.forEach(([el, ws]) => {
    ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => G.to(ws, { yPercent: 0, duration: 1.15, ease: 'expo.out', stagger: .045, delay: +(el.dataset.delay || 0) }) });
  });
  ST.batch('[data-reveal]', { start: 'top 90%', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08, overwrite: true }) });
  $$('[data-lit]').forEach(el => {
    el.classList.add('lit'); const ws = litWords(el);
    G.to(ws, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: .6 } });
  });
  $$('[data-count]').forEach(el => {
    const to = +el.dataset.count, o = { v: 0 };
    el.textContent = '0';
    ST.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => G.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) }) });
  });
  $$('[data-speed]').forEach(el => G.to(el, { yPercent: -10 * (+el.dataset.speed), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('[data-img]').forEach(el => G.fromTo(el, { clipPath: 'inset(18% 10% 18% 10% round 32px)', scale: 1.06 }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 40%', scrub: .6 } }));
  const arcLine = $('#arc .line i');
  if (arcLine) G.to(arcLine, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#arc', start: 'top 60%', end: 'bottom 60%', scrub: .6 } });
  const stairs = $$('#stairs .stair');
  if (stairs.length) G.from(stairs, { scaleY: 0, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '#stairs', start: 'top 80%', once: true } });
  $$('[data-pop]').forEach(el => G.from(el, { scale: .6, rotation: -12, opacity: 0, duration: 1.2, ease: 'elastic.out(1,.6)', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));
  $$('.spark').forEach((el, i) => G.to(el, { rotation: 90, scale: .82, duration: 2.6 + (i % 3) * .7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .3 }));
  $$('[data-ring]').forEach(el => {
    const c = $('circle', el); const len = 2 * Math.PI * 80;
    G.set(c, { strokeDasharray: len, strokeDashoffset: len });
    G.to(c, { strokeDashoffset: 0, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    G.to(el, { rotation: el.dataset.ring === 'ccw' ? -120 : 120, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Hero bloom ---------- */
function heroBloom(){
  const b = $('#heroBloom'); if (!b || !G || R) return;
  const pts = $$('.pt', b);
  const dirs = [[0,-1],[1,0],[0,1],[-1,0]];
  G.from(b, { scale: .55, rotation: -120, opacity: 0, duration: 1.8, ease: 'expo.out', onComplete: () => {
    G.fromTo(b, { rotation: 0, scale: 1 }, { rotation: 135, scale: 1.25, ease: 'none', scrollTrigger: { trigger: b.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  } });
  pts.forEach((p, i) => G.to(p, { x: dirs[i][0] * 4, y: dirs[i][1] * 4, duration: 2.4 + i * .3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .2 }));
  if (FINE) {
    const rx = G.quickTo(b.parentElement, 'x', { duration: 1.2, ease: 'power3' }), ry = G.quickTo(b.parentElement, 'y', { duration: 1.2, ease: 'power3' });
    window.addEventListener('mousemove', e => { rx((e.clientX / innerWidth - .5) * 40); ry((e.clientY / innerHeight - .5) * 40); });
  }
}

/* ---------- Four petals, one centre (pinned story) ---------- */
function bloomStory(){
  const s = $('#story'); if (!s || !G || R) return;
  const pts = $$('.sp', s), labs = $$('.lab>span', s), svg = $('.stage svg', s);
  const dirs = [[0,-1],[1,0],[0,1],[-1,0]];
  const mm = G.matchMedia();
  mm.add({ d: '(min-width: 760px)', m: '(max-width: 759px)' }, c => {
    const k = c.conditions.d ? 62 : 44;
    pts.forEach((p, i) => G.set(p, { x: dirs[i][0] * k, y: dirs[i][1] * k, rotation: [-50, 40, -40, 50][i], scale: .78, transformOrigin: '50% 50%' }));
    const tl = G.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: '+=230%', pin: true, scrub: 1, anticipatePin: 1, onToggle: st => nav && nav.classList.toggle('story-hide', st.isActive) } });
    tl.from(labs, { opacity: 0, y: 20, stagger: .05, duration: .25 }, 0)
      .to(pts, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'power2.inOut', stagger: .04 }, .35)
      .to(labs, { opacity: 0, scale: .9, duration: .3, stagger: .03 }, .75)
      .to('.st1', { opacity: 0, y: -30, duration: .3 }, .7)
      .to(svg, { rotation: 90, scale: 1.12, duration: .8, ease: 'power2.inOut' }, 1.25)
      .to('.halo', { opacity: 1, scale: 1, duration: .8 }, 1.25)
      .fromTo('.st2', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .4 }, 1.45)
      .to({}, { duration: .4 });
    return () => G.set(pts, { clearProps: 'all' });
  });
}

/* ---------- Stacking cards ---------- */
function stackCards(){
  if (!G || R) return;
  $$('.stack-cards').forEach(w => {
    const cards = $$('.scard', w);
    cards.forEach((c, i) => { if (i === cards.length - 1) return;
      G.to(c, { scale: .94 + i * .01, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } });
    });
  });
}

/* ---------- Horizontal process ---------- */
function hScroll(){
  $$('.hscroll').forEach(sec => {
    if (!G || R) return;
    const tr = $('.htrack', sec), bar = $('.hbar i', sec);
    const mm = G.matchMedia();
    mm.add('(min-width: 1000px)', () => {
      const dist = () => tr.scrollWidth - tr.parentElement.clientWidth;
      const tw = G.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, onUpdate: s => bar && G.set(bar, { scaleX: s.progress }) } });
      $$('.hstep', tr).forEach(st => G.from($$('.hs-in', st), { y: 60, opacity: 0, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: st, containerAnimation: tw, start: 'left 85%', end: 'left 45%', scrub: true } }));
    });
  });
}

/* ---------- Cursor + magnetic ---------- */
function cursor(){
  if (!FINE || R || !G) return;
  const c = document.createElement('div'); c.className = 'cursor'; c.innerHTML = '<span></span>'; document.body.append(c);
  const lab = c.firstChild;
  const qx = G.quickTo(c, 'x', { duration: .45, ease: 'power3' }), qy = G.quickTo(c, 'y', { duration: .45, ease: 'power3' });
  let shown = false;
  window.addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); if (!shown) { shown = true; G.to(c, { opacity: 1, duration: .3 }); } });
  document.addEventListener('mouseleave', () => { shown = false; G.to(c, { opacity: 0, duration: .3 }); });
  document.addEventListener('mouseover', e => {
    const v = e.target.closest('[data-cursor]'); const a = e.target.closest('a,button,summary,label,select,input,textarea');
    c.classList.toggle('big', !!v); lab.textContent = v ? v.dataset.cursor : '';
    c.classList.toggle('ring', !v && !!a);
  });
  $$('[data-magnetic]').forEach(m => {
    const mx = G.quickTo(m, 'x', { duration: .6, ease: 'elastic.out(1,.4)' }), my = G.quickTo(m, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
    m.addEventListener('mousemove', e => { const r = m.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .28); my((e.clientY - r.top - r.height / 2) * .35); });
    m.addEventListener('mouseleave', () => { mx(0); my(0); });
  });
  $$('[data-tilt]').forEach(t => {
    const rx = G.quickTo(t, 'rotationY', { duration: .8, ease: 'power3' }), ry = G.quickTo(t, 'rotationX', { duration: .8, ease: 'power3' });
    G.set(t, { transformPerspective: 1000 });
    t.addEventListener('mousemove', e => { const r = t.getBoundingClientRect(); rx(((e.clientX - r.left) / r.width - .5) * 8); ry(-((e.clientY - r.top) / r.height - .5) * 8); });
    t.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
}

/* ---------- Diagnostic ("Where's your growth stuck?") ---------- */
const SYMPTOMS = [
  ['flat', 'Sales have been flat for two quarters', { offer: 3, own: 1 }],
  ['spend', 'We spend more on ads. Revenue doesn’t move.', { measure: 2, convert: 2 }],
  ['leads', 'Leads come in, but few turn into customers', { convert: 3, auto: 1 }],
  ['silos', 'Our agencies and teams don’t talk to each other', { own: 3 }],
  ['manual', 'Too much runs on spreadsheets and manual follow-ups', { auto: 3 }],
  ['site', 'The website looks fine but doesn’t sell', { convert: 3 }],
  ['blind', 'We can’t tell which marketing actually works', { measure: 3 }],
  ['owner', 'Nobody owns growth from strategy to execution', { own: 3, offer: 1 }],
  ['me', 'Everything still runs through me', { auto: 2, own: 2 }]
];
const CONSTRAINTS = {
  offer: { t: 'Your offer, not your effort.', d: 'When sales stall after early traction, it’s usually positioning: who it’s for, why now, why you. More traffic just shows more people an offer that isn’t landing.', m: 'Sharpen the offer before you buy more reach.', p: 'Strategy' },
  measure: { t: 'You’re flying without instruments.', d: 'If spend can’t be traced to revenue, every decision is a guess and every agency report looks like a win.', m: 'Connect spend to revenue on one dashboard everyone trusts.', p: 'Marketing' },
  convert: { t: 'Traffic isn’t the problem. What happens after the click is.', d: 'Interest is leaking between the ad, the page, the form and the follow-up. Small fixes in that path compound fast.', m: 'Fix the first step of the journey: page, form, follow-up.', p: 'Technology' },
  own: { t: 'Four teams, four plans, no single owner.', d: 'Strategy, marketing, tech and ops are each doing their job, just not the same job. Growth falls in the gaps between them.', m: 'Put everything on one plan, with one owner for every move.', p: 'Strategy' },
  auto: { t: 'Growth is stuck behind manual work.', d: 'Your team’s time goes into routing leads, chasing follow-ups and building reports by hand. That caps how far you can scale.', m: 'Automate the boring middle: routing, follow-ups, reporting.', p: 'Automation' }
};
function chipHTML(sel){ return SYMPTOMS.map(([id, label]) => `<button type="button" class="chip" data-id="${id}" aria-pressed="${sel.includes(id)}"><span class="dot"></span>${label}</button>`).join(''); }
function diag(){
  const d = $('#diag'); if (!d) return;
  const box = $('.chips', d), out = $('.dres', d), go = $('.dgo', d), cnt = $('.dcount', d);
  let sel = [];
  box.innerHTML = chipHTML(sel);
  const render = () => {
    cnt.textContent = sel.length ? `${sel.length} selected` : 'Pick one or more';
    go.disabled = !sel.length;
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const id = b.dataset.id; sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id];
    b.setAttribute('aria-pressed', sel.includes(id));
    if (G && !R) G.fromTo(b, { scale: .94 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
    render();
  });
  go.addEventListener('click', () => {
    const score = {};
    sel.forEach(id => { const s = SYMPTOMS.find(x => x[0] === id); Object.entries(s[2]).forEach(([k, v]) => score[k] = (score[k] || 0) + v); });
    const ranked = Object.entries(score).sort((a, b) => b[1] - a[1]);
    const top = CONSTRAINTS[ranked[0][0]], nxt = ranked[1] && CONSTRAINTS[ranked[1][0]];
    store.set('tfc-diag', JSON.stringify(sel));
    $('.r-t', out).textContent = top.t; $('.r-d', out).textContent = top.d; $('.r-m', out).textContent = top.m; $('.r-p', out).textContent = top.p;
    const n = $('.r-n', out);
    n.hidden = !nxt; if (nxt) $('b', n).textContent = nxt.t;
    out.hidden = false;
    if (G && !R) {
      G.fromTo(out, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .9, ease: 'expo.out' });
      ST.refresh();
    }
    scrollToEl(out);
  });
  $('.dreset', d).addEventListener('click', () => { sel = []; box.innerHTML = chipHTML(sel); out.hidden = true; render(); scrollToEl(d); });
  render();
}

/* ---------- Booking form ---------- */
const FORM_ENDPOINT = ''; // ← paste your form service URL (Formspree, HubSpot, Make, etc.) to receive submissions directly.
const EMAIL = 'hello@thefigcrew.com';
function booking(){
  const f = $('#book'); if (!f) return;
  const steps = $$('.step', f), bar = $('.fbar i', f), lbl = $('.fstep', f);
  let i = 0, sel = [];
  try { sel = JSON.parse(store.get('tfc-diag') || '[]'); } catch(e){}
  $('.chips', f).innerHTML = chipHTML(sel);
  $('.chips', f).addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const id = b.dataset.id; sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]; b.setAttribute('aria-pressed', sel.includes(id)); });
  const show = n => {
    const prev = steps[i]; i = n; const cur = steps[i];
    steps.forEach(s => s.hidden = s !== cur);
    if (G && !R) G.fromTo(cur, { opacity: 0, x: n > steps.indexOf(prev) ? 40 : -40 }, { opacity: 1, x: 0, duration: .7, ease: 'expo.out' });
    if (bar) bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
    if (lbl) lbl.textContent = `Step ${i + 1} of ${steps.length}`;
    const fi = cur.querySelector('input,select,textarea'); if (fi && FINE) fi.focus({ preventScroll: true });
  };
  const valid = s => {
    let ok = true;
    $$('[required]', s).forEach(inp => {
      const e = inp.closest('.field').querySelector('.err');
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
      if (e) e.textContent = bad ? (inp.type === 'email' ? 'Add an email we can reply to.' : 'This one’s needed.') : '';
      if (bad && ok) { inp.focus(); ok = false; }
    });
    return ok;
  };
  f.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) { if (valid(steps[i])) show(i + 1); }
    if (e.target.closest('[data-back]')) show(i - 1);
  });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!valid(steps[i])) return;
    const data = Object.fromEntries(new FormData(f).entries());
    data.stuck = sel.map(id => SYMPTOMS.find(s => s[0] === id)[1]).join('; ');
    const lines = [`Name: ${data.name}`, `Company: ${data.company}`, `Website: ${data.site || '-'}`, `Role: ${data.role || '-'}`, `Monthly revenue: ${data.rev || '-'}`, `Where growth is stuck: ${data.stuck || '-'}`, `Notes: ${data.note || '-'}`, `Email: ${data.email}`, `Phone: ${data.phone || '-'}`, `Best time: ${data.time || '-'}`, `Marketing emails OK: ${data.consent_marketing ? 'Yes' : 'No'}`];
    let sent = false;
    if (FORM_ENDPOINT) { try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }); sent = r.ok; } catch(err){} }
    const done = $('.done'); f.hidden = true; done.hidden = false;
    $('.d-name', done).textContent = (data.name || '').split(' ')[0] || 'there';
    $('.d-sent', done).hidden = !sent; $('.d-mail', done).hidden = sent;
    const mail = $('.d-mail a', done);
    mail.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Discovery call: ' + (data.company || data.name))}&body=${encodeURIComponent(lines.join('\n'))}`;
    $('.d-copy', done).onclick = async () => { try { await navigator.clipboard.writeText(lines.join('\n')); $('.d-copy', done).textContent = 'Copied'; } catch(err){ $('.d-copy', done).textContent = 'Copy blocked here'; } };
    if (G && !R) { G.fromTo(done, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }); G.fromTo($('.burst', done), { scale: .3, rotation: -90 }, { scale: 1, rotation: 0, duration: 1.4, ease: 'elastic.out(1,.5)' }); }
  });
  show(0);
}

/* ---------- Newsletter modal ---------- */
function newsletter(){
  const m = $('#nl-modal'); if (!m) return;
  const box = $('.nl-box', m), form = $('#nl-form', m), input = $('#nl-email', m), err = $('.field .err', form), fallback = $('#nl-mailto', m);
  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    box.classList.remove('sent', 'fallback');
    form.hidden = false; form.reset(); if (err) err.textContent = '';
    m.hidden = false;
    if (FINE) input.focus({ preventScroll: true });
  };
  const close = () => {
    m.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-open="nl-modal"]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
  $$('[data-close]', m).forEach(b => b.addEventListener('click', close));
  m.addEventListener('click', e => { if (e.target === m) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) close(); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = input.value.trim();
    const bad = !/^\S+@\S+\.\S+$/.test(email);
    if (err) err.textContent = bad ? 'Add a valid email address.' : '';
    if (bad) { input.focus(); return; }
    let sent = false;
    if (FORM_ENDPOINT) { try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, source: 'founder-notes' }) }); sent = r.ok; } catch (err2) {} }
    if (sent) {
      box.classList.add('sent');
      if (G && !R) G.fromTo('.nl-done', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, ease: 'expo.out' });
    } else {
      box.classList.add('fallback');
      fallback.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Subscribe to Founder Notes')}&body=${encodeURIComponent('Please add this email to the Founder Notes list: ' + email)}`;
    }
  });
}

/* ---------- Careers modal ---------- */
function careers(){
  const m = $('#careers-modal'); if (!m) return;
  const box = $('.nl-box', m), form = $('#careers-form', m), fallback = $('#careers-mailto', m);
  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    box.classList.remove('sent', 'fallback');
    form.hidden = false; form.reset();
    $$('.err', form).forEach(e => e.textContent = '');
    m.hidden = false;
    if (FINE) $('#c-name', form).focus({ preventScroll: true });
  };
  const close = () => {
    m.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-open="careers-modal"]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
  $$('[data-close]', m).forEach(b => b.addEventListener('click', close));
  m.addEventListener('click', e => { if (e.target === m) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) close(); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const emailInp = $('#c-email', form);
    const bad = !/^\S+@\S+\.\S+$/.test(emailInp.value.trim());
    const emailErr = emailInp.closest('.field').querySelector('.err');
    if (emailErr) emailErr.textContent = bad ? 'Add an email we can reply to.' : '';
    if (bad) { emailInp.focus(); return; }
    const name = $('#c-name', form).value.trim(), role = $('#c-role', form).value, location = $('#c-location', form).value.trim();
    const data = new FormData(form);
    let sent = false;
    if (FORM_ENDPOINT) { try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: data }); sent = r.ok; } catch (err) {} }
    if (sent) {
      box.classList.add('sent');
      if (G && !R) G.fromTo('.nl-done', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, ease: 'expo.out' });
    } else {
      box.classList.add('fallback');
      const body = `Name: ${name}\nRole interested in: ${role || '-'}\nLocation: ${location || '-'}\n\nPlease attach your CV to this email before sending \u2014 it couldn\u2019t be picked up automatically.`;
      fallback.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Joining The Fig Crew: ' + name)}&body=${encodeURIComponent(body)}`;
    }
  });
}

/* ---------- Toggles, filters, accordions ---------- */
function toggles(){
  $$('[data-seg]').forEach(seg => {
    const btns = $$('button', seg), panes = $$(`[data-pane="${seg.dataset.seg}"]`), knob = $('.knob', seg);
    const set = n => {
      btns.forEach((b, k) => b.setAttribute('aria-selected', k === n));
      if (knob) { knob.style.width = btns[n].offsetWidth + 'px'; knob.style.transform = `translateX(${btns[n].offsetLeft - 6}px)`; }
      panes.forEach((p, k) => { p.hidden = k !== n; if (k === n && G && !R) G.fromTo($$('li', p), { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: .06, duration: .7, ease: 'expo.out' }); });
    };
    btns.forEach((b, k) => b.addEventListener('click', () => set(k)));
    set(0); window.addEventListener('resize', () => set(btns.findIndex(b => b.getAttribute('aria-selected') === 'true')));
  });
  $$('[data-filter]').forEach(fb => {
    const items = $$(`[data-tags]`, document.getElementById(fb.dataset.filter));
    fb.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      $$('.chip', fb).forEach(c => c.setAttribute('aria-pressed', c === b));
      const t = b.dataset.t;
      items.forEach(it => { const show = t === 'all' || it.dataset.tags.includes(t); it.hidden = !show; if (show && G && !R) G.fromTo(it, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .7, ease: 'expo.out' }); });
      if (ST) ST.refresh();
    });
  });
  $$('.acc details').forEach(d => {
    const s = $('summary', d), a = $('.ans', d);
    s.addEventListener('click', e => {
      if (!G || R) return; e.preventDefault();
      if (d.open) G.to(a, { height: 0, duration: .5, ease: 'expo.inOut', onComplete: () => { d.open = false; G.set(a, { clearProps: 'height' }); ST.refresh(); } });
      else { d.open = true; G.from(a, { height: 0, duration: .7, ease: 'expo.out', onComplete: () => ST.refresh() }); }
    });
  });
  const y = $('.yr'); if (y) y.textContent = new Date().getFullYear();
}

/* ---------- Videos: play only when on screen ---------- */
function videos(){
  const vs = $$('video[data-auto]'); if (!vs.length) return;
  if (R) { vs.forEach(v => v.removeAttribute('autoplay')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }), { threshold: .15 });
  vs.forEach(v => { v.muted = true; io.observe(v); });
}

/* ---------- Boot ---------- */
if (!G || !ST || R) html.classList.remove('js');
const SPLITS = (G && ST && !R) ? $$('[data-split]').map(el => { const ws = splitWords(el); G.set(ws, { y: 0, yPercent: 105 }); return [el, ws]; }) : [];
diag(); booking(); newsletter(); careers(); toggles(); videos();
intro(() => { reveals(); heroBloom(); bloomStory(); stackCards(); hScroll(); cursor(); if (ST) { ST.refresh(); } });
window.addEventListener('load', () => ST && ST.refresh());
}
