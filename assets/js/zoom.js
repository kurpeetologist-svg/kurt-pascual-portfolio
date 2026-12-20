/* v8: the spiral gallery drives the case studies. Scrolling turns the orbit until a project's cover is at
   the front, then that cover slowly zooms and flips open into the case study. Scroll to read, and it
   zooms back into the orbit; the orbit turns to the next cover. After the last one: Experience and the rest. */
(() => {
  const projects = window.PROJECTS || [];
  const wrap = document.querySelector('.orb');
  const O = window.KPOrbit;
  if (!wrap || !projects.length || !window.KP || !O) return;
  const { h, deep } = window.KP;
  const N = projects.length;
  const $ = (id) => document.getElementById(id);
  const hero = wrap.querySelector('.hero'), copy = wrap.querySelector('.hero-copy'), stackEl = $('deck-stack'), nav = wrap.querySelector('.deck-nav');
  const hint = $('orb-hint'), pos = $('deck-pos');
  const num = (i) => String(i + 1).padStart(2, '0');
  const ext = (u) => /^https?:/.test(u) || /\.pdf$/.test(u);
  const ease = (x) => x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;
  const seg01 = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));
  const TAU = Math.PI * 2;
  const norm = (a) => ((a % TAU) + TAU) % TAU;
  const shortest = (d) => { d = norm(d); return d > Math.PI ? d - TAU : d; };

  /* which orbit card carries each project's cover, and the angle that brings it to the front */
  const slot = projects.map((p, i) => {
    let k = O.order.findIndex((e) => e.i === i && e.img === p.cover);
    if (k < 0) k = O.order.findIndex((e) => e.i === i);
    return k;
  });
  const target = slot.map((k) => norm(O.frontAngle(k)));

  /* ---------- case-study cards ---------- */
  const media = (g) => {
    const box = h('figure', { class: 'd-shot' });
    if (g.type === 'video') box.append(h('video', { src: g.src, poster: g.poster || null, muted: '', playsinline: '', loop: '', preload: 'metadata', controls: '' }));
    else box.append(h('img', { src: g.src, alt: g.caption || '', decoding: 'async' }));
    box.append(h('figcaption', {}, h('b', { text: g.caption || '' }), g.note ? h('span', { text: ` ${g.note}` }) : null));
    return box;
  };
  const cards = projects.map((p, i) => {
    const content = h('div', { class: 'd-content' },
      h('div', { class: 'd-top' },
        h('p', { class: 'xv-mono d-kick' }, `Case ${num(i)} / ${num(N - 1)} · ${p.kicker}`),
        h('h2', { text: p.title }),
        h('p', { class: 'd-lede', text: p.summary }),
        p.status ? h('span', { class: 'status', text: p.status }) : null,
        h('dl', { class: 'd-meta' },
          h('div', {}, h('dt', { text: 'Client' }), h('dd', { text: p.client })),
          h('div', {}, h('dt', { text: 'Role' }), h('dd', { text: p.role })),
          h('div', {}, h('dt', { text: 'Year' }), h('dd', { text: p.year })),
          h('div', {}, h('dt', { text: 'Tools' }), h('dd', { text: p.tools.join(', ') })))),
      h('div', { class: 'd-metrics' }, p.metrics.map(([v, l]) => h('div', {}, h('strong', { text: v }), h('span', { text: l })))),
      h('div', { class: 'd-shots' + (p.gallery.length === 1 ? ' one' : '') }, p.gallery.slice(0, 4).map(media)),
      h('div', { class: 'p-story d-story' },
        h('div', {}, h('h3', { text: 'The challenge' }), h('p', { text: p.challenge })),
        h('div', {}, h('h3', { text: 'What I did' }), h('ul', {}, p.approach.map((a) => h('li', { text: a })))),
        h('div', {}, h('h3', { text: 'What happened' }), h('ul', {}, p.results.map((a) => h('li', { text: a }))))),
      ...deep(p),
      h('div', { class: 'd-links' },
        h('a', { class: 'btn solid', href: `project.html?p=${p.slug}` }, 'Full case study and gallery ', h('span', { class: 'arr' }, '→')),
        ...p.links.map(([l, u]) => h('a', { class: 'btn ghost', href: u, target: ext(u) ? '_blank' : null, rel: 'noopener' }, l, ' ', h('span', { class: 'arr' }, '↗')))),
      h('p', { class: 'xv-mono d-end' }, i < N - 1 ? `End of case ${num(i)} · it zooms back into the orbit, then ${projects[i + 1].title}` : 'End of case studies · Experience next'));
    const cover = h('img', { src: p.cover, alt: '', decoding: 'async', style: p.coverFit ? `object-fit:${p.coverFit};background:${p.coverBg || '#0f1424'}` : null });
    const card = h('article', { class: 'd-card', id: `case-${p.slug}`, 'aria-label': p.title, inert: '' },
      h('div', { class: 'd-face d-front' }, content),
      h('div', { class: 'd-face d-back d-cover', 'aria-hidden': 'true' }, cover));
    stackEl.append(card);
    return { card, content };
  });

  /* index */
  $('deck-total').textContent = num(N - 1);
  const links = projects.map((p, i) => {
    const a = h('a', { href: `#case-${p.slug}` }, h('span', { class: 'n', text: num(i) }), h('span', { class: 't', text: p.title }));
    a.addEventListener('click', (e) => { e.preventDefault(); go(i); });
    $('deck-index').append(h('li', {}, a));
    return a;
  });
  // clicking a cover in the orbit opens its case in place
  O.cards.forEach((c, k) => c.addEventListener('click', (ev) => {
    if (isStatic) return;
    ev.stopImmediatePropagation(); go(O.order[k].i);
  }, true));

  /* ---------- timeline ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, cardW, cardH, segs = [], total = 0, isStatic = null, state = { seg: null, t: 0 };
  const list = h('div', { class: 'zoom-list' });
  wrap.after(list);
  const layout = () => {
    W = innerWidth; H = innerHeight;
    const st = reduce || W < 860 || H < 560;
    if (st !== isStatic) {
      isStatic = st;
      wrap.classList.toggle('static', st);
      cards.forEach((c) => { (st ? list : stackEl).append(c.card); c.card.style.cssText = ''; c.content.style.transform = ''; c.card.inert = !st; });
      window.KPOrbitCtl = st ? {} : ctl;
    }
    if (isStatic) { wrap.style.height = ''; $('work').style.top = '100%'; return; }
    cardW = stackEl.clientWidth; cardH = stackEl.clientHeight;
    segs = []; let s = 0;
    const add = (type, len, i) => segs.push({ type, i, a: s, b: s += len });
    add('intro', H * .25);
    cards.forEach((c, i) => {
      const travel = Math.max(0, c.content.scrollHeight - cardH);
      add('turn', H * (i ? .9 : .7), i);
      add('in', H * 1.5, i);
      segs.push({ type: 'read', i, travel, a: s, b: s += travel + H * .4 });
      add('out', H * 1.3, i);
    });
    add('tail', H * .7);
    total = s;
    wrap.style.height = `${Math.round(total + H)}px`;
    $('work').style.top = `${Math.round(segs.find((g) => g.type === 'read').a + 2)}px`;
  };

  // the orbit asks for its angle every frame; tFree is its own free-spinning angle
  const ctl = {
    angle(tFree) {
      const { seg, t } = state;
      if (!seg || seg.type === 'intro') return null;
      if (seg.type === 'turn') {
        const from = seg.i === 0 ? tFree : target[seg.i - 1];
        let d = seg.i === 0 ? shortest(target[0] - tFree) : norm(target[seg.i] - from);
        if (seg.i && d < .4) d += TAU;                    // always keep turning the same way
        return from + d * ease(t);
      }
      if (seg.type === 'tail') return target[N - 1] + shortest(tFree - target[N - 1]) * ease(t);
      return target[seg.i];
    },
    copy: 1, dim: 0, hide: -1
  };
  window.KPOrbitCtl = ctl;
  ctl.angle = ((fn) => (tFree) => { const a = fn(tFree); return a == null ? tFree : a; })(ctl.angle);

  const go = (i) => {
    if (isStatic) { cards[i].card.scrollIntoView({ behavior: 'smooth' }); return; }
    const sg = segs.find((g) => g.type === 'read' && g.i === i);
    const top = wrap.getBoundingClientRect().top + scrollY + sg.a + 2;
    scrollTo({ top, behavior: Math.abs(top - scrollY) > H * 8 ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#case-${projects[i].slug}`);
  };
  window.KPDeck = { go };

  const frame = () => {
    if (isStatic) return;
    const s = Math.min(total, Math.max(0, cur - (wrap.getBoundingClientRect().top + scrollY)));
    const seg = segs.find((g) => s >= g.a && s < g.b) || segs[segs.length - 1];
    const t = Math.min(1, (s - seg.a) / (seg.b - seg.a));
    state = { seg, t };
    ctl.locked = seg.type !== 'intro' && seg.type !== 'tail';
    const caseSeg = ['in', 'read', 'out'].includes(seg.type);
    const A = caseSeg ? seg.i : -1;
    const tt = seg.type === 'in' ? t : seg.type === 'read' ? 1 : seg.type === 'out' ? 1 - t : 0;

    // headline fades as the first cover comes round, and returns at the end
    const c = seg.type === 'intro' ? 1 : seg.type === 'turn' && seg.i === 0 ? 1 - ease(seg01(t, 0, .8)) : seg.type === 'tail' ? ease(seg01(t, .3, 1)) : 0;
    copy.style.opacity = c.toFixed(3);
    copy.style.pointerEvents = c > .5 ? '' : 'none';
    ctl.copy = c;
    const dim = caseSeg ? ease(seg01(tt, .15, .9)) : 0;
    ctl.dim = dim;
    ctl.hide = A >= 0 ? slot[A] : -1;

    // the open card: starts exactly on the orbit cover, lifts, flips and slowly grows into the reader
    cards.forEach((cd, j) => {
      const st = cd.card.style;
      if (j !== A) { if (st.visibility !== 'hidden') st.visibility = 'hidden'; cd.card.inert = true; return; }
      st.visibility = 'visible';
      cd.card.inert = seg.type !== 'read';
      const q = O.cards[slot[j]].getBoundingClientRect(), cr = stackEl.getBoundingClientRect();
      const sx0 = q.width / cardW, sy0 = q.height / cardH;
      const go = ease(seg01(tt, 0, .8)), flip = ease(seg01(tt, .14, .74)), grow = ease(seg01(tt, .3, 1));
      const lift = Math.sin(Math.PI * seg01(tt, 0, .92));
      const dx = (q.left + q.width / 2 - (cr.left + cr.width / 2)) * (1 - go);
      const dy = (q.top + q.height / 2 - (cr.top + cr.height / 2)) * (1 - go) - lift * H * .05;
      const bump = 1 + .07 * lift * (1 - grow);
      const sx = (sx0 + (1 - sx0) * grow) * bump, sy = (sy0 + (1 - sy0) * grow) * bump;
      st.transform = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) perspective(2200px) rotateX(${(180 * (1 - flip)).toFixed(3)}deg) rotateZ(${(-3 * lift * (1 - grow)).toFixed(3)}deg) scale(${sx.toFixed(5)},${sy.toFixed(5)})`;
      st.setProperty('--rr', `${((18) / Math.max(.05, Math.min(sx, sy))).toFixed(2)}px`);
      const rs = segs.find((g) => g.type === 'read' && g.i === j);
      const read = seg.type === 'read' ? Math.min(rs.travel, Math.max(0, s - seg.a - H * .12)) : seg.type === 'out' ? rs.travel * (1 - ease(seg01(t, 0, .3))) : 0;
      cd.content.style.transform = `translateY(${(-read).toFixed(2)}px)`;
    });

    nav.style.opacity = dim.toFixed(3); nav.style.pointerEvents = dim > .5 ? 'auto' : 'none';
    const active = A >= 0 ? A : seg.type === 'turn' ? seg.i : 0;
    pos.textContent = num(active);
    links.forEach((l, i) => l.classList.toggle('on', i === active && caseSeg));
    if (seg.type === 'intro') hint.textContent = 'Scroll to open the work · drag to spin';
    else if (seg.type === 'turn') hint.textContent = `Next: ${projects[seg.i].title}`;
    else if (seg.type === 'read') { const rs = segs.find((g) => g.type === 'read' && g.i === A); hint.textContent = s - seg.a > rs.travel + H * .1 ? 'Keep scrolling' : 'Scroll to read'; }
    else if (seg.type === 'tail') hint.textContent = 'Experience next';
    else hint.textContent = '';
  };

  // ease toward the real scroll position, so the motion stays smooth with a notched wheel
  let raf = 0, cur = scrollY, last = 0;
  const tick = (now) => {
    const dt = Math.min(64, now - last || 16); last = now;
    cur += (scrollY - cur) * (1 - Math.exp(-dt / 70));
    if (Math.abs(scrollY - cur) < .4) cur = scrollY;
    frame();
    raf = cur === scrollY ? 0 : requestAnimationFrame(tick);
  };
  const req = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const relayout = () => { layout(); cur = scrollY; frame(); };
  relayout();
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', relayout);
  addEventListener('load', () => {
    relayout();
    const m = location.hash.match(/^#case-(.+)$/);
    if (m) { const i = projects.findIndex((p) => p.slug === m[1]); if (i >= 0) go(i); }
  });
  if (window.ResizeObserver) { let tm; const ro = new ResizeObserver(() => { clearTimeout(tm); tm = setTimeout(relayout, 150); }); ro.observe(stackEl); cards.forEach((c) => ro.observe(c.content)); }
})();
