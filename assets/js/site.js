/* Kurt Pascual portfolio v6
   - Orbit: projects circle the headline on a spiral path (homepage hero)
   - Depth carousel: centre card sharp, side cards shrink and blur
   - Stage: every project / resume / contact click opens a depth carousel prompt */
(() => {
  'use strict';
  const RESUME_URL = 'assets/docs/kurt-pascual-resume.pdf'; // swap in the new combined resume here
  const EMAIL = 'kurpeetologist@gmail.com';
  const LINKEDIN = 'https://www.linkedin.com/in/kurt-pascual';
  const BOOKING = 'https://calendar.app.google/nYdseRYQQqyMZGnj6';

  const projects = window.PROJECTS || [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach((c) => c != null && el.append(c.nodeType ? c : document.createTextNode(c)));
    return el;
  };
  const track = (name, params) => { try { window.gtag && gtag('event', name, params); } catch (_) {} };

  /* ---------- Header ---------- */
  const top = $('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 24);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const menu = $('.menu'), nav = $('.nav');
  menu && menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav && $$('a,button', nav).forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); menu && menu.setAttribute('aria-expanded', 'false'); }));
  $$('[data-year]').forEach((n) => (n.textContent = new Date().getFullYear()));

  /* ---------- Reveal ---------- */
  const io = 'IntersectionObserver' in window && new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  /* ---------- Depth carousel ---------- */
  class Depth {
    constructor(root, items, render, opts = {}) {
      this.root = root; this.items = items; this.render = render; this.opts = opts;
      this.i = Math.max(0, Math.min(items.length - 1, opts.start || 0));
      root.classList.add('depth');
      root.setAttribute('role', 'region');
      root.setAttribute('aria-roledescription', 'carousel');
      this.trackEl = h('div', { class: 'depth-track' });
      root.innerHTML = ''; root.append(this.trackEl);
      this.cards = items.map((it, idx) => {
        const c = render(it, idx, this);
        c.classList.add('dcard');
        c.setAttribute('aria-roledescription', 'slide');
        c.addEventListener('click', (e) => {
          if (idx !== this.i) { e.preventDefault(); e.stopPropagation(); this.go(idx); }
          else if (opts.onCenter && !e.target.closest('a,button,video')) opts.onCenter(it, idx, this);
        });
        this.trackEl.append(c); return c;
      });
      if (opts.ui !== false && items.length > 1) this.buildUI(opts.uiHost || root.parentElement);
      this.bindSwipe();
      this.root.tabIndex = 0;
      this.root.addEventListener('keydown', (e) => this.key(e));
      this.resize = () => this.layout(); addEventListener('resize', this.resize);
      this.layout();
    }
    buildUI(host) {
      const prev = h('button', { class: 'arrow', 'aria-label': 'Previous', onclick: () => this.go(this.i - 1) }, '←');
      const next = h('button', { class: 'arrow', 'aria-label': 'Next', onclick: () => this.go(this.i + 1) }, '→');
      this.count = h('span', { class: 'depth-count', 'aria-live': 'polite' });
      this.dots = h('div', { class: 'depth-dots', 'aria-hidden': 'true' }, this.items.length <= 14 ? this.items.map(() => h('i')) : []);
      this.ui = h('div', { class: 'depth-ui' }, prev, this.count, next);
      if (this.items.length <= 14) this.ui.insertBefore(this.dots, next);
      host.append(this.ui);
    }
    key(e) {
      if (e.key === 'ArrowRight') { this.go(this.i + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { this.go(this.i - 1); e.preventDefault(); }
    }
    go(n) {
      const len = this.items.length;
      this.i = ((n % len) + len) % len;
      this.layout();
      this.opts.onChange && this.opts.onChange(this.items[this.i], this.i);
    }
    layout() {
      const len = this.items.length;
      const w = this.cards[0] ? this.cards[0].offsetWidth : 400;
      const gap = w * (innerWidth < 720 ? .5 : .62);
      this.cards.forEach((c, idx) => {
        let d = idx - this.i;
        if (len > 2) { if (d > len / 2) d -= len; if (d < -len / 2) d += len; }
        const a = Math.abs(d);
        const s = Math.max(.5, 1 - a * .17);
        const x = Math.sign(d) * (a === 0 ? 0 : gap * (1 + (a - 1) * .72));
        c.style.transform = `translate(-50%,-50%) translateX(${x}px) translateZ(${-a * 140}px) scale(${s})`;
        c.style.filter = a ? `blur(${Math.min(a * 5, 14)}px) brightness(${1 - a * .18})` : 'none';
        c.style.opacity = a > 2.5 ? 0 : 1 - a * .12;
        c.style.zIndex = 100 - a;
        c.style.pointerEvents = a > 2.5 ? 'none' : 'auto';
        c.classList.toggle('is-center', a === 0);
        c.setAttribute('aria-hidden', a ? 'true' : 'false');
        $$('a,button', c).forEach((el) => (el.tabIndex = a ? -1 : 0));
        const v = $('video', c);
        if (v) { if (a === 0 && !reduce) { v.play().catch(() => {}); } else v.pause(); }
      });
      if (this.count) this.count.textContent = `${String(this.i + 1).padStart(2, '0')} / ${String(len).padStart(2, '0')}`;
      if (this.dots) $$('i', this.dots).forEach((d, k) => d.classList.toggle('on', k === this.i));
      const cur = this.cards[this.i];
      if (cur) this.root.style.setProperty('--h', `${cur.offsetHeight + 60}px`);
    }
    bindSwipe() {
      let x0 = null, y0 = 0, moved = false;
      this.root.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; moved = false; });
      this.root.addEventListener('pointerup', (e) => {
        if (x0 == null) return;
        const dx = e.clientX - x0, dy = e.clientY - y0;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { moved = true; this.go(this.i + (dx < 0 ? 1 : -1)); }
        x0 = null;
      });
      this.root.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    }
    destroy() { removeEventListener('resize', this.resize); this.cards.forEach((c) => { const v = $('video', c); v && v.pause(); }); }
  }
  window.Depth = Depth;

  /* ---------- Card renderers ---------- */
  const projectUrl = (p) => `project.html?p=${p.slug}`;
  const projectCard = (p, idx, ctl) => h('article', { class: 'pc', style: `--pc:${p.color}` },
    h('div', { class: 'media', style: p.coverBg ? `background:${p.coverBg}` : null }, h('img', { src: p.cover, alt: '', loading: idx < 3 ? 'eager' : 'lazy', decoding: 'async', style: p.coverFit ? `object-fit:${p.coverFit}` : null })),
    h('div', { class: 'body' },
      h('div', { class: 'kick', text: `${String(idx + 1).padStart(2, '0')} · ${p.kicker}` }),
      h('h3', { text: p.title }),
      h('p', { text: p.summary }),
      h('div', { class: 'chips' }, p.metrics.slice(0, 3).map(([v, l]) => h('span', { class: 'chip' }, h('b', { text: v }), l))),
      h('div', { class: 'actions' },
        h('a', { class: 'btn solid', href: projectUrl(p), onclick: () => track('open_project', { project: p.slug }) }, 'Open case study ', h('span', { class: 'arr' }, '→')),
        p.gallery && p.gallery.length > 1 ? h('button', { class: 'btn ghost', type: 'button', onclick: (e) => { e.stopPropagation(); openGallery(p); } }, `See the work (${p.gallery.length})`) : null)));

  const mediaCard = (g, idx) => {
    const tall = /beaubello\/post|ad-0/.test(g.src);
    const media = g.type === 'video'
      ? h('video', { src: g.src, poster: g.poster, muted: true, loop: true, playsinline: true, controls: true, preload: 'metadata' })
      : h('img', { src: g.src, alt: g.caption || '', loading: idx < 3 ? 'eager' : 'lazy', decoding: 'async' });
    if (media.tagName === 'VIDEO') media.muted = true;
    return h('figure', { class: `mc ${tall || g.type === 'video' ? 'tall contain' : 'contain'}`, style: tall || g.type === 'video' ? '--cw:min(420px,74vw)' : '--cw:min(860px,84vw)' },
      h('div', { class: 'media' }, media, g.caption && !g.note ? h('figcaption', { class: 'cap', text: g.caption }) : null),
      g.note ? h('figcaption', { class: 'body' }, h('div', { class: 'kick', text: g.caption }), h('p', { class: 'note', text: g.note })) : null);
  };

  const promptCard = (c) => h('article', { class: 'pcard', style: '--cw:min(380px,76vw)' },
    h('div', { class: 'big', text: c.icon }),
    h('div', { class: 'kick', text: c.kick }),
    h('h3', { text: c.title }),
    h('p', { text: c.text }),
    h('div', { class: 'actions' }, h('a', { class: 'btn solid', href: c.href, target: c.ext ? '_blank' : null, rel: c.ext ? 'noopener' : null, download: c.download || null, onclick: () => track('prompt_click', { item: c.title }) }, c.cta, ' ', h('span', { class: 'arr' }, '→'))));

  /* ---------- Stage (modal depth carousel) ---------- */
  let stage, stageCtl, lastFocus;
  const buildStage = () => {
    stage = h('div', { class: 'stage', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Gallery' },
      h('div', { class: 'stage-bg', onclick: closeStage }),
      h('div', { class: 'stage-top' }, h('div', { class: 'wrap' }, h('span', { class: 'stage-title' }), h('button', { class: 'stage-close', 'aria-label': 'Close', onclick: closeStage }, '×'))),
      h('div', { class: 'stage-depth' }),
      h('div', { class: 'stage-bottom' }));
    document.body.append(stage);
    document.addEventListener('keydown', (e) => {
      if (!stage.classList.contains('open')) return;
      if (e.key === 'Escape') closeStage();
      else stageCtl && stageCtl.key(e);
    });
  };
  function openStage(title, items, render, start = 0, onCenter) {
    if (!stage) buildStage();
    lastFocus = document.activeElement;
    stageCtl && stageCtl.destroy();
    $('.stage-title', stage).textContent = title;
    const bottom = $('.stage-bottom', stage); bottom.innerHTML = '';
    const host = $('.stage-depth', stage);
    stage.style.gridTemplateRows = 'auto 1fr auto';
    host.style.position = 'relative'; host.style.zIndex = 1;
    stage.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    stageCtl = new Depth(host, items, render, { start, uiHost: bottom, onCenter });
    requestAnimationFrame(() => { stageCtl.layout(); $('.stage-close', stage).focus(); });
  }
  function closeStage() {
    if (!stage) return;
    stage.classList.remove('open');
    document.documentElement.style.overflow = '';
    stageCtl && stageCtl.destroy();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  const openProjects = (start = 0) => { track('open_stage', { kind: 'projects' }); openStage('Selected work · use ← → to browse', projects, projectCard, start, (p) => (location.href = projectUrl(p))); };
  function openGallery(p, start = 0) { track('open_gallery', { project: p.slug }); openStage(`${p.title} · ${p.gallery.length} pieces`, p.gallery, mediaCard, start); }
  window.openGallery = openGallery;

  const resumeCards = [
    { icon: '↓', kick: 'Resume · PDF', title: 'Download my resume', text: 'One page. Growth, product marketing and marketing ops across B2B, DTC and education.', cta: 'Download PDF', href: RESUME_URL, download: 'Kurt-Pascual-Resume.pdf' },
    { icon: '◎', kick: 'Resume · Online', title: 'Read it here', text: 'Experience, skills and credentials, right on this page.', cta: 'Jump to experience', href: 'index.html#experience' },
    { icon: 'in', kick: 'LinkedIn', title: 'Let’s connect', text: 'Recommendations, posts and the long version of my background.', cta: 'Open LinkedIn', href: LINKEDIN, ext: true }
  ];
  const contactCards = [
    { icon: '◷', kick: 'Calendar', title: 'Book 30 minutes', text: 'Pick a time that works for you. A quick call is the fastest way to see if we fit.', cta: 'Book 30 minutes', href: BOOKING, ext: true },
    { icon: '@', kick: 'Email', title: 'Start a conversation', text: 'The fastest way to reach me. I reply within a day.', cta: 'Email Kurt', href: `mailto:${EMAIL}?subject=Hello%20Kurt` },
    { icon: 'in', kick: 'LinkedIn', title: 'Let’s connect', text: 'Say hi, or send a role you think I’d be good for.', cta: 'Open LinkedIn', href: LINKEDIN, ext: true },
    { icon: '↓', kick: 'Resume', title: 'Take my resume', text: 'One-page PDF for your hiring team.', cta: 'Download PDF', href: RESUME_URL, download: 'Kurt-Pascual-Resume.pdf' }
  ];
  $$('[data-open="resume"]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openStage('Resume', resumeCards, promptCard, 0); }));
  $$('[data-open="contact"]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openStage('Get in touch', contactCards, promptCard, 0); }));
  $$('[data-open="work"]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openProjects(+b.dataset.index || 0); }));
  $$('[data-resume]').forEach((a) => (a.href = RESUME_URL));
  $$('[data-book]').forEach((a) => { a.href = BOOKING; a.target = '_blank'; a.rel = 'noopener'; a.addEventListener('click', () => track('book_call', {})); });

  /* ---------- Orbit hero ---------- */
  const orbit = $('#orbit');
  if (orbit && projects.length) {
    const ring = h('div', { class: 'orbit-ring' });
    orbit.append(ring);
    // a few projects appear twice (different artwork) so the spiral feels full
    const extra = [
      { p: 'beaubello', img: 'assets/work/beaubello/post-14.jpg' },
      { p: 'nad-webinar', img: 'assets/work/webinar-ads/ad-02.jpg' },
      { p: 'nxt-campaign-os', img: 'assets/images/nxt/ziegler-expert-insights.jpg' },
      { p: 'beaubello', img: 'assets/work/beaubello/post-08.jpg' },
      { p: 'nad-webinar', img: 'assets/work/covers/nxt-analytics.jpg' },
      { p: 'wealthos', img: 'assets/images/wealthos/wealthos-brand-showcase.jpg' },
      { p: 'nxt-campaign-os', img: 'assets/work/linkedin-report/slide-05.jpg' },
      { p: 'signal-to-slack', img: 'assets/work/signal-to-slack/clay-scoring.jpg' }
    ];
    const entries = projects.map((p, i) => ({ p, i, img: p.cover }))
      .concat(extra.map((e) => { const i = projects.findIndex((x) => x.slug === e.p); return { p: projects[i], i, img: e.img }; }));
    // interleave so duplicates are not neighbours
    const order = []; const half = Math.ceil(entries.length / 2);
    for (let k = 0; k < half; k++) { order.push(entries[k]); if (entries[k + half]) order.push(entries[k + half]); }
    const N = order.length;
    const cards = order.map((e, k) => {
      const c = h('figure', { class: 'ocard', tabindex: '0', role: 'button', 'aria-label': `Open ${e.p.title}` },
        h('img', { src: e.img, alt: '', loading: k < 6 ? 'eager' : 'lazy', decoding: 'async', style: e.img === e.p.cover && e.p.coverFit ? `object-fit:${e.p.coverFit};background:${e.p.coverBg}` : null }),
        h('figcaption', {}, e.p.kicker, h('b', { text: e.p.title })));
      const open = () => { track('orbit_click', { project: e.p.slug }); openProjects(e.i); };
      c.addEventListener('click', () => { if (!dragged) open(); });
      c.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); } });
      c.addEventListener('pointerenter', () => (hover = true));
      c.addEventListener('pointerleave', () => (hover = false));
      ring.append(c); return c;
    });
    let t = 0, vel = 0, hover = false, dragged = false, running = true, last = performance.now();
    let W, H, R, cw, A, box = null; const small = () => W < 720;
    const D = 2400;
    // screen position of a card (relative to the hero center) for angle a and arm position f
    const pos = (a, f) => {
      const r = R * (.8 + .3 * f);                      // spiral: radius grows along the arm
      const x = Math.cos(a) * r, z = Math.sin(a) * r * .75;
      const y = Math.sin(a) * H * A + (f - .5) * H * .12; // tilt + helix rise
      const s = D / (D - z);
      return { X: x * s, Y: y * s, z, s };
    };
    const size = () => {
      W = orbit.clientWidth; H = orbit.clientHeight;
      cw = Math.round(Math.max(small() ? 116 : 150, Math.min(small() ? 150 : 240, Math.min(W * .155, H * .25))));
      orbit.style.setProperty('--w', `${cw}px`);
      const ch = cw * 11 / 16;
      R = small() ? W * .5 : Math.min(W * .4, 640); A = small() ? .3 : .34;
      // shrink the spiral until every card stays fully on screen (clear of the header and footer line)
      const maxX = W / 2 - 16, maxTop = H / 2 - 76, maxBot = H / 2 - 64;
      for (let tries = 0; tries < 60; tries++) {
        let wide = false, tall = false;
        for (let i = 0; i < 48; i++) for (const f of [0, 1]) {
          const p = pos((i / 48) * Math.PI * 2, f);
          const hw = (cw / 2) * p.s * 1.04, hh = (ch / 2) * p.s * 1.1;
          if (Math.abs(p.X) + hw > maxX) wide = true;
          if (p.Y + hh > maxBot || -p.Y + hh > maxTop) tall = true;
        }
        if (!wide && !tall) break;
        if (wide) R *= .97;
        if (tall) A *= .97;
      }
      // the headline block: cards passing behind it fade so the text stays readable
      const copy = document.querySelector('.hero-copy > div');
      if (copy) {
        const o = orbit.getBoundingClientRect(), c = copy.getBoundingClientRect();
        box = { l: c.left - o.left - W / 2, r: c.right - o.left - W / 2, t: c.top - o.top - H / 2, b: c.bottom - o.top - H / 2 };
      }
    };
    window.KPOrbit = { order, cards, N, frontAngle: (k) => Math.PI / 2 - (k / N) * Math.PI * 2 };
    size(); addEventListener('resize', size); addEventListener('load', size);
    if (document.fonts) document.fonts.ready.then(size);
    const place = () => {
      const ch = cw * 11 / 16;
      const ctl = window.KPOrbitCtl || {};
      const T = ctl.angle ? ctl.angle(t) : t;            // the case-study scroll can steer the orbit
      const show = ctl.copy == null ? 1 : ctl.copy, dim = ctl.dim || 0;
      for (let k = 0; k < N; k++) {
        const f = k / (N - 1);
        const a = T + (k / N) * Math.PI * 2;
        const { X, Y, z, s } = pos(a, f);
        const depth = (z / (R * .75 * 1.1) + 1) / 2;   // 0 back → 1 front
        let ov = 0;                                      // share of the card behind the text block
        if (box) {
          const hw = cw / 2 * s, hh = ch / 2 * s;
          const ix = Math.max(0, Math.min(X + hw, box.r) - Math.max(X - hw, box.l));
          const iy = Math.max(0, Math.min(Y + hh, box.b) - Math.max(Y - hh, box.t));
          ov = (ix * iy) / (4 * hw * hh) * show;
        }
        const blur = Math.max(ov * 3, dim * 7);          // soften behind the text, and behind an open case
        const c = cards[k].style;
        c.transform = `translate3d(${X}px,${Y}px,0) scale(${s}) rotate(${Math.cos(a) * -4}deg)`;
        c.filter = blur > .2 ? `blur(${blur.toFixed(1)}px) brightness(${(1 - ov * .25).toFixed(2)})` : 'none';
        c.opacity = k === ctl.hide ? '0' : ((.8 + depth * .2) * (1 - ov * .45) * (1 - .8 * dim)).toFixed(2);
        c.zIndex = 1000 + Math.round(z);
      }
    };
    const loop = (now) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const base = hover ? 0 : .09;
      vel *= .94;
      t += (base + vel) * dt;
      place();
      if (running) requestAnimationFrame(loop);
    };
    if (reduce) { t = .3; place(); }
    else {
      requestAnimationFrame(loop);
      if (false) new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) { last = performance.now(); requestAnimationFrame(loop); } }).observe(orbit);
      // drag to spin
      let px = null, startX = 0;
      orbit.parentElement.addEventListener('pointerdown', (e) => { if (e.target.closest('a,button,.d-card,.deck-nav') || (window.KPOrbitCtl && window.KPOrbitCtl.locked)) return; px = e.clientX; startX = e.clientX; dragged = false; });
      addEventListener('pointermove', (e) => { if (px == null) return; const dx = e.clientX - px; px = e.clientX; vel += dx * .004; if (Math.abs(e.clientX - startX) > 6) dragged = true; });
      addEventListener('pointerup', () => { px = null; setTimeout(() => (dragged = false), 0); });
    }
  }

  /* ---------- Inline work carousel + index ---------- */
  const workHost = $('#work-depth');
  if (workHost && projects.length) {
    new Depth(workHost, projects, projectCard, { start: 0, onCenter: (p) => (location.href = projectUrl(p)) });
  }
  const index = $('#work-index');
  if (index) projects.forEach((p, i) => index.append(
    h('button', { class: 'irow', type: 'button', onclick: () => openProjects(i) },
      h('span', { class: 'n', text: String(i + 1).padStart(2, '0') }),
      h('h4', { text: p.title }),
      h('span', { class: 'k', text: p.kicker }),
      h('span', { class: 'y', text: p.year }),
      h('span', { class: 'go', 'aria-hidden': 'true' }, '→'))));

  /* ---------- Deep case-study sections (optional fields in projects.js) ---------- */
  const sec = (eyebrow, title, ...kids) => h('div', { class: 'deep rv in' }, h('p', { class: 'eyebrow', text: eyebrow }), title ? h('h3', { class: 'deep-title', text: title }) : null, ...kids);
  function deep(p) {
    const out = [];
    if (p.funnel) {
      const max = p.funnel.steps[0][1];
      out.push(sec('Funnel', p.funnel.title,
        h('div', { class: 'funnel' }, p.funnel.steps.map(([l, v], i) => {
          const w = Math.max(3, Math.sqrt(v / max) * 100);
          return h('div', { class: 'frow' }, h('span', { class: 'fl', text: l }), h('div', { class: 'fbar' }, h('i', { style: `width:${w}%` })), h('b', { text: v.toLocaleString('en-US') }));
        })),
        h('div', { class: 'callouts' }, p.funnel.callouts.map(([v, l]) => h('div', {}, h('strong', { text: v }), h('span', { text: l })))),
        p.funnel.note ? h('p', { class: 'deep-note', text: p.funnel.note }) : null));
    }
    if (p.spend) out.push(sec('Spend', p.spend.title,
      h('div', { class: 'tscroll' }, h('table', { class: 'spend' },
        h('thead', {}, h('tr', {}, p.spend.cols.map((c) => h('th', { text: c })))),
        h('tbody', {}, p.spend.rows.map((r) => h('tr', {}, r.map((c, i) => h('td', { text: c, 'data-l': p.spend.cols[i] }))))))),
      p.spend.note ? h('p', { class: 'deep-note', text: p.spend.note }) : null));
    if (p.timeline) out.push(sec('Timeline', 'How it unfolded',
      h('ol', { class: 'tl' }, p.timeline.map(([d, t, x]) => h('li', {}, h('span', { class: 'd', text: d }), h('div', {}, h('b', { text: t }), h('p', { text: x })))))));
    if (p.system) out.push(sec('System design', p.system.title,
      h('ol', { class: 'sys' }, p.system.steps.map(([t, x], i) => h('li', {}, h('span', { class: 'n', text: String(i + 1).padStart(2, '0') }), h('div', {}, h('b', { text: t }), h('p', { text: x })))))));
    if (p.guardrails) out.push(sec('Guardrails', 'What it will never do on its own',
      h('div', { class: 'chips big' }, p.guardrails.map((g) => h('span', { class: 'chip', text: g })))));
    if (p.measures) out.push(sec('Measurement', 'How success is measured',
      h('div', { class: 'chips big' }, p.measures.map((g) => h('span', { class: 'chip', text: g }))),
      p.measuresNote ? h('p', { class: 'deep-note', text: p.measuresNote }) : null));
    if (p.lessons) out.push(sec(p.lessonsTitle || 'What I learned', null,
      h('div', { class: 'lessons' }, p.lessons.map(([t, x]) => h('div', {}, h('b', { text: t }), h('p', { text: x }))))));
    return out;
  }

  /* ---------- Project page ---------- */
  const pRoot = $('#project');
  if (pRoot) {
    const slug = new URLSearchParams(location.search).get('p');
    const idx = Math.max(0, projects.findIndex((p) => p.slug === slug));
    const p = projects[idx]; const next = projects[(idx + 1) % projects.length];
    document.title = `${p.title} | Kurt Pascual`;
    document.body.style.setProperty('--pc', p.color);
    track('view_project', { project: p.slug });
    const ext = (u) => /^https?:/.test(u);
    pRoot.append(
      h('section', { class: 'p-hero' }, h('div', { class: 'wrap' },
        h('a', { class: 'eyebrow', href: 'index.html#work' }, `← All work  ·  ${String(idx + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`),
        h('h1', { text: p.title }),
        h('p', { class: 'lede', text: p.summary }),
        p.status ? h('span', { class: 'status', text: p.status }) : null,
        h('dl', { class: 'p-meta' },
          h('div', {}, h('dt', { text: 'Client' }), h('dd', { text: p.client })),
          h('div', {}, h('dt', { text: 'Role' }), h('dd', { text: p.role })),
          h('div', {}, h('dt', { text: 'Year' }), h('dd', { text: p.year })),
          h('div', {}, h('dt', { text: 'Tools' }), h('dd', { text: p.tools.join(', ') }))),
        h('div', { class: 'p-metrics' }, p.metrics.map(([v, l]) => h('div', {}, h('strong', { text: v }), h('span', { text: l })))))),
      h('section', { class: 'block', style: 'padding-top:40px' }, h('div', { class: 'wrap' },
        h('div', { class: 'head' }, h('div', {}, h('p', { class: 'eyebrow', text: 'The work' }), h('h2', { text: p.gallery.length > 1 ? `${p.gallery.length} highlights, center stage.` : 'At a glance.' })), h('p', { text: p.gallery.length > 1 ? 'Use the arrows, swipe, or click a side card. Click the center card to view it full screen.' : 'Click to view it full screen.' })),
        h('div', { id: 'p-depth' }))),
      h('section', { class: 'block', style: 'padding-top:0' }, h('div', { class: 'wrap' },
        h('div', { class: 'p-story' },
          h('div', {}, h('h3', { text: 'The challenge' }), h('p', { text: p.challenge })),
          h('div', {}, h('h3', { text: 'What I did' }), h('ul', {}, p.approach.map((a) => h('li', { text: a })))),
          h('div', {}, h('h3', { text: 'What happened' }), h('ul', {}, p.results.map((a) => h('li', { text: a }))))),
        ...deep(p),
        p.links.length ? h('div', { class: 'p-links' }, p.links.map(([l, u]) => h('a', { class: 'btn ghost', href: u, target: ext(u) || /\.pdf$/.test(u) ? '_blank' : null, rel: 'noopener' }, l, ' ', h('span', { class: 'arr' }, '↗')))) : null)),
      h('div', { class: 'wrap' }, h('a', { class: 'p-next', href: projectUrl(next) },
        h('div', {}, h('p', { class: 'eyebrow', text: 'Next project' }), h('h3', { text: next.title })),
        h('span', { class: 'btn solid' }, 'Next ', h('span', { class: 'arr' }, '→')))));
    new Depth($('#p-depth'), p.gallery, mediaCard, { onCenter: (g, i) => openGallery(p, i) });
  }
  window.KP = { h, deep };
})();
