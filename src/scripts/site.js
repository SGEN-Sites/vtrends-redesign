/* site.js: Vision Trends. No dependencies. Every URL is read from HTML attributes or window.VT.base, so the
   same build works at "/" and under a GitHub Pages subpath. Motion is skipped under prefers-reduced-motion. */
(() => {
  'use strict';
  const VT = window.VT || { base: '/' };
  const d = document, html = d.documentElement;
  const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = { get: (k, s = sessionStorage) => { try { return s.getItem(k); } catch (e) { return null; } }, set: (k, v, s = sessionStorage) => { try { s.setItem(k, v); } catch (e) {} } };
  const push = (o) => { (window.dataLayer = window.dataLayer || []).push(o); };
  const raf = (fn) => { let q = false; return (...a) => { if (q) return; q = true; requestAnimationFrame(() => { q = false; fn(...a); }); }; };

  /* ---------- splash: any input skips it ---------- */
  if (html.classList.contains('splash-on')) {
    const end = () => { html.classList.remove('splash-on'); ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((e) => removeEventListener(e, end)); };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((e) => addEventListener(e, end, { passive: true, once: true }));
    setTimeout(end, 1700);
  }

  /* ---------- header ---------- */
  const hdr = $('[data-hdr]');
  const onScrollHdr = raf(() => hdr && hdr.classList.toggle('is-scrolled', scrollY > 24));
  addEventListener('scroll', onScrollHdr, { passive: true }); onScrollHdr();
  $$('.nav__more').forEach((b) => b.addEventListener('click', () => {
    const li = b.closest('.nav__item'); const open = !li.classList.contains('is-open');
    $$('.nav__item.is-open').forEach((x) => { x.classList.remove('is-open'); $('.nav__more', x).setAttribute('aria-expanded', 'false'); });
    li.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open));
  }));
  d.addEventListener('click', (e) => { if (!e.target.closest('.nav__item')) $$('.nav__item.is-open').forEach((x) => { x.classList.remove('is-open'); $('.nav__more', x).setAttribute('aria-expanded', 'false'); }); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $$('.nav__item.is-open').forEach((x) => { x.classList.remove('is-open'); const b = $('.nav__more', x); b.setAttribute('aria-expanded', 'false'); b.focus(); }); } });

  /* ---------- drawer ---------- */
  const drawer = $('[data-drawer]'), opener = $('[data-drawer-open]');
  const closeDrawer = () => { if (!drawer || drawer.hidden) return; drawer.hidden = true; html.style.overflow = ''; opener && opener.setAttribute('aria-expanded', 'false'); opener && opener.focus(); sbarUpdate(); };
  if (drawer && opener) {
    opener.addEventListener('click', () => { drawer.hidden = false; html.style.overflow = 'hidden'; opener.setAttribute('aria-expanded', 'true'); $('[data-drawer-close]', drawer).focus(); sbarUpdate(); });
    $('[data-drawer-close]', drawer).addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'Tab') { const f = $$('a,button,summary', drawer).filter((x) => x.offsetParent); const first = f[0], last = f[f.length - 1]; if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
  }

  /* ---------- sticky call bar: past the hero, hidden at the footer / drawer / while typing; x hides it for the session ---------- */
  const sbar = $('[data-sbar]'), ftr = $('[data-ftr]'), heroEl = $('[data-hero]');
  let typing = false, nearFooter = false;
  function sbarUpdate() {
    if (!sbar) return;
    const closed = store.get('vt.sbar') === 'x';
    const past = heroEl ? heroEl.getBoundingClientRect().bottom < innerHeight * .35 : scrollY > innerHeight * .6;
    const on = !closed && past && !nearFooter && !typing && (!drawer || drawer.hidden);
    sbar.hidden = false;
    sbar.classList.toggle('is-on', on);
    const h = on ? sbar.getBoundingClientRect().height : 0;
    html.style.setProperty('--sbar-h', (innerWidth <= 760 ? h : 0) + 'px');
    html.style.setProperty('--bottom-stack', h + 'px');
  }
  if (sbar) {
    addEventListener('scroll', raf(sbarUpdate), { passive: true }); addEventListener('resize', raf(sbarUpdate));
    if (ftr && 'IntersectionObserver' in window) new IntersectionObserver(([en]) => { nearFooter = en.isIntersecting; sbarUpdate(); }, { rootMargin: '0px 0px -10% 0px' }).observe(ftr);
    d.addEventListener('focusin', (e) => { if (e.target.matches('input,textarea,select')) { typing = true; sbarUpdate(); } });
    d.addEventListener('focusout', () => { typing = false; setTimeout(sbarUpdate, 50); });
    $('[data-sbar-close]', sbar).addEventListener('click', () => { store.set('vt.sbar', 'x'); sbarUpdate(); });
    sbarUpdate();
  }

  /* ---------- cookie bar + consent (GTM consent mode hook) ---------- */
  const cbar = $('[data-cbar]');
  const consent = (v) => { store.set('vt.consent', v, localStorage); push({ event: 'consent_update', analytics_storage: v, ad_storage: 'denied' }); if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: v }); if (cbar) cbar.hidden = true; };
  if (cbar) {
    if (!store.get('vt.consent', localStorage)) setTimeout(() => { cbar.hidden = false; }, 900);
    $$('[data-consent]', cbar).forEach((b) => b.addEventListener('click', () => consent(b.dataset.consent)));
    $$('[data-cookie-reopen]').forEach((b) => b.addEventListener('click', () => { cbar.hidden = false; $('.cbar__ok', cbar).focus(); }));
  }

  /* ---------- tracking hooks (GA4 events through dataLayer) ---------- */
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a,button'); if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('tel:')) push({ event: 'call_tap', link_location: a.dataset.loc || '', page_type: VT.pageType });
    else if (href.startsWith('mailto:')) push({ event: 'email_click', page_type: VT.pageType });
    if (a.dataset.tier) push({ event: 'tier_chosen', tier: a.dataset.tier, source: a.dataset.cta || '', page_type: VT.pageType });
    if (a.dataset.track === 'booking') push({ event: 'booking', page_type: VT.pageType });
    if (a.dataset.track === 'video_play') push({ event: 'video_play', video_title: a.dataset.videoTitle || '', provider: 'vimeo' });
  });
  $$('audio[data-ep]').forEach((au) => au.addEventListener('play', () => push({ event: 'video_play', media_type: 'podcast', episode: au.dataset.ep }), { once: true }));

  /* ---------- UTM capture (first touch, this visit) ---------- */
  const qs = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => { if (qs.get(k)) store.set('vt.' + k, qs.get(k)); });

  /* ---------- focus on scroll ---------- */
  if (!('IntersectionObserver' in window) || RM) html.classList.add('reveal-all');
  else {
    const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-focus', 'is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -22% 0px', threshold: .08 });
    $$('[data-focus],[data-focus-rows],.reimb__r,.bars').forEach((el) => io.observe(el));
    setTimeout(() => $$('[data-focus]').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-focus'); }), 2500);
  }

  /* ---------- the Snellen headline: lines come into focus, then a lens follows the cursor ---------- */
  const sn = $('[data-snellen]');
  if (sn) {
    const lines = $$('.snellen__l', sn);
    const start = html.classList.contains('splash-on') ? 900 : 150;
    if (RM) sn.classList.add('is-focused');
    else lines.forEach((l, i) => setTimeout(() => { l.classList.add('is-sharp'); if (i === lines.length - 1) sn.classList.add('is-focused'); }, start + i * 260));
    const loupe = $('[data-loupe]'), hero = sn.closest('[data-hero]');
    if (loupe && hero && FINE && !RM) {
      const clone = sn.cloneNode(true); clone.removeAttribute('data-snellen'); clone.removeAttribute('aria-label'); clone.classList.add('is-focused'); clone.setAttribute('aria-hidden', 'true');
      loupe.appendChild(clone);
      const Z = 1.45;
      const move = raf((x, y) => {
        const hb = hero.getBoundingClientRect(), sb = sn.getBoundingClientRect();
        const lx = x - hb.left, ly = y - hb.top;
        loupe.style.translate = `${lx}px ${ly}px`;
        clone.style.width = sb.width + 'px';
        clone.style.fontSize = getComputedStyle(sn).fontSize;
        clone.style.left = '85px'; clone.style.top = '85px';
        clone.style.transform = `scale(${Z}) translate(${-(x - sb.left)}px, ${-(y - sb.top)}px)`;
      });
      hero.addEventListener('pointermove', (e) => { const sb = sn.getBoundingClientRect(); const over = e.clientX > sb.left - 40 && e.clientX < sb.right + 40 && e.clientY > sb.top - 30 && e.clientY < sb.bottom + 30; loupe.classList.toggle('is-on', over); if (over) move(e.clientX, e.clientY); });
      hero.addEventListener('pointerleave', () => loupe.classList.remove('is-on'));
    }
  }

  /* ---------- the diamond collage comes into focus tile by tile (after the splash, if any) ---------- */
  const col = $('[data-collage]');
  if (col) { if (RM) col.classList.add('is-in'); else setTimeout(() => col.classList.add('is-in'), html.classList.contains('splash-on') ? 950 : 120); }

  /* ---------- tilt, glint, light sweep ---------- */
  $$('[data-sweep]').forEach((el) => { const s = d.createElement('span'); s.className = 'fx-sweep'; s.setAttribute('aria-hidden', 'true'); el.appendChild(s); });
  if (FINE && !RM) $$('[data-tilt]').forEach((el) => {
    const g = d.createElement('span'); g.className = 'fx-glint'; g.setAttribute('aria-hidden', 'true'); el.appendChild(g);
    const M = el.classList.contains('tier') ? 5 : 6;
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; el.style.setProperty('--ry', ((px - .5) * M * 2).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - py) * M * 2).toFixed(2) + 'deg'); el.style.setProperty('--mx', (px * 100).toFixed(1) + '%'); el.style.setProperty('--my', (py * 100).toFixed(1) + '%'); el.classList.add('is-tilting'); });
    el.addEventListener('pointerleave', () => { el.classList.remove('is-tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });

  /* ---------- parallax depth (desktop) ---------- */
  const deep = $$('[data-depth]');
  if (deep.length && !RM && innerWidth > 900) {
    const upd = raf(() => { const vh = innerHeight; deep.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; const c = r.top + r.height / 2 - vh / 2; el.style.setProperty('--py', (c * -(+el.dataset.depth || .1)).toFixed(1) + 'px'); }); });
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* ---------- count-up on figures ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((ens) => ens.forEach((en) => {
      if (!en.isIntersecting) return; cio.unobserve(en.target);
      const el = en.target, raw = el.textContent.trim(), m = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
      if (!m) return; const n = +m[2].replace(/,/g, ''); if (!n || (n >= 1900 && n <= 2099 && !m[2].includes(','))) return;
      const t0 = performance.now(), dur = 1300, fmt = (v) => m[1] + Math.round(v).toLocaleString('en-US') + m[3];
      const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(n * e); if (k < 1) requestAnimationFrame(step); else el.textContent = raw; };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    $$('[data-count]').forEach((el) => cio.observe(el));
  }

  /* ---------- forms: two steps, preselects, hidden tracking fields, honeypot, lazy spam check ---------- */
  const t0 = Date.now();
  let spamLoaded = false;
  const loadSpam = () => {
    if (spamLoaded) return; spamLoaded = true;
    const sc = VT.spamCheck || {}; if (!sc.siteKey) return;
    const s = d.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
    s.onload = () => $$('[data-spam-slot]').forEach((slot) => window.turnstile && window.turnstile.render(slot, { sitekey: sc.siteKey }));
    d.head.appendChild(s);
  };
  const ST = { TX: 'Texas' };
  const fillHidden = (f) => {
    const set = (n, v) => { const i = f.querySelector(`[name="${n}"]`); if (i && v != null && !i.value) i.value = v; };
    set('page_type', VT.pageType || ''); set('page_url', location.href.split('#')[0]);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => set(k, store.get('vt.' + k) || ''));
  };
  const validate = (scope) => {
    let ok = true, first = null;
    $$('input[required],select[required],textarea[required]', scope).forEach((i) => {
      const fld = i.closest('.fld'); const err = fld && $('[data-err]', fld);
      let msg = '';
      if (i.type === 'checkbox' ? !i.checked : !i.value.trim()) msg = 'Please fill this in.';
      else if (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())) msg = 'Please enter a valid email.';
      else if (i.type === 'tel' && i.value.replace(/\D/g, '').length < 10) msg = 'Please enter a 10-digit phone number.';
      if (fld) fld.classList.toggle('is-bad', !!msg); if (err) err.textContent = msg;
      i.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) { ok = false; first = first || i; }
    });
    if (first) first.focus();
    return ok;
  };
  $$('form[data-form]').forEach((f) => {
    fillHidden(f);
    if (!VT.formEndpoint) $$('[data-preview-note]', f).forEach((n) => (n.hidden = false));
    f.addEventListener('focusin', loadSpam, { once: true });
    const tier = qs.get('tier'), state = qs.get('state'), topic = qs.get('topic'), service = qs.get('service');
    const ts = $('[data-tier-select]', f); if (ts && tier && [...ts.options].some((o) => o.value === tier)) ts.value = tier;
    const ss = $('select[name="practice_state"]', f); if (ss && state && [...ss.options].some((o) => o.value === state)) ss.value = state;
    const tp = $('select[name="topic"]', f); if (tp && topic) { const map = { story: 'My member story', events: 'Events' }; if (map[topic]) tp.value = map[topic]; }
    if (service) { const msg = $('textarea[name="message"]', f); if (msg && !msg.value) msg.placeholder = 'Interested in: ' + service.replace(/-/g, ' '); }
    // two steps
    const steps = $$('[data-step]', f);
    const go = (n) => { steps.forEach((s) => (s.hidden = s.dataset.step !== String(n))); const c = $('[data-step-n]', f); if (c) c.textContent = n; const bar = $('[data-step-bar]', f); if (bar) bar.style.width = (n * 50) + '%'; const leg = $(`[data-step="${n}"] .fpa__legend`, f); if (leg) { leg.setAttribute('tabindex', '-1'); leg.focus({ preventScroll: true }); } };
    $$('[data-next]', f).forEach((b) => b.addEventListener('click', () => { if (validate(b.closest('[data-step]'))) { go(2); push({ event: 'form_step', form: f.dataset.form, step: 2 }); } }));
    $$('[data-back]', f).forEach((b) => b.addEventListener('click', () => go(1)));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const scope = steps.length ? steps.find((s) => !s.hidden) : f;
      if (!validate(scope)) return;
      if ($('[name="company_website"]', f).value || Date.now() - t0 < 2500) return; // honeypot or too fast: drop silently
      const data = Object.fromEntries(new FormData(f).entries());
      data.interests = new FormData(f).getAll('interests').join(', ');
      const kind = f.dataset.form;
      push({ event: kind === 'referral' ? 'referral' : 'lead', form: kind, tier: data.tier || '', page_type: VT.pageType, place_state: data.place_state || data.practice_state || '' });
      const btn = $('[type=submit]', f); if (btn) { btn.setAttribute('aria-disabled', 'true'); btn.firstChild && (btn.firstChild.textContent = 'Sending… '); }
      store.set('vt.lead', JSON.stringify({ first: data.first_name || data.name || data.your_name || '', tier: data.tier || '', kind }));
      try { if (VT.formEndpoint) await fetch(VT.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); } catch (err) { /* the thank-you page still shows; the endpoint logs failures */ }
      location.href = f.dataset.thanks;
    });
  });
  // thank-you personalisation + booking hook
  const th = $('[data-thanks-h]');
  if (th) { try { const l = JSON.parse(store.get('vt.lead') || 'null'); if (l && l.first) { const em = th.querySelector('em'); th.firstChild.textContent = `Thank you, ${l.first.replace(/[<>]/g, '')}. `; if (em && l.tier && /^(silver|gold|platinum)$/.test(l.tier)) em.textContent = `Your ${l.tier[0].toUpperCase() + l.tier.slice(1)} conversation is coming into focus.`; } } catch (e) {} }
  $$('[data-booking-slot]').forEach((s) => { if (!VT.bookingUrl) return; const a = d.createElement('a'); a.className = 'btn btn--ghost btn--light'; a.href = VT.bookingUrl; a.target = '_blank'; a.rel = 'noopener'; a.dataset.track = 'booking'; a.textContent = s.dataset.label || 'Pick a time'; s.replaceWith(a); });

  /* ---------- "Better one, or two?": the phoropter chooser ---------- */
  $$('[data-chooser]').forEach((ch) => {
    const tiers = JSON.parse($('[data-tiers]', ch).textContent), links = JSON.parse($('[data-links]', ch).textContent);
    const res = $('[data-result]', ch), nameEl = $('[data-tier-name]', ch), why = $('[data-why]', ch), ab = $('[data-ab]', ch), cta = $('[data-chooser-cta]', ch), extra = $('[data-extra]', ch), price = $('[data-tier-price]', ch);
    let ranked = [], pick = 0;
    const render = () => {
      const ans = Object.fromEntries($$('[data-dial]', ch).map((f) => [f.dataset.dial, ($('input:checked', f) || {}).value]));
      const n = Object.values(ans).filter(Boolean).length;
      ch.dataset.clicks = n; ch.style.setProperty('--clicks', n);
      res.style.setProperty('--b', [12, 7, 3, 0][n] + 'px');
      $$('[data-dial]', ch).forEach((f) => { const opts = $$('input', f); const i = opts.findIndex((o) => o.checked); f.classList.toggle('is-set', i > -1); $('.dial__knob', f).style.setProperty('--rot', (i < 0 ? -120 : -120 + (240 / Math.max(1, opts.length - 1)) * i) + 'deg'); });
      if (!n) return;
      const sc = { silver: 0, gold: 0, platinum: 0 };
      const W = { size: { start: { silver: 2 }, entry: { silver: 3 }, mid: { gold: 3 }, high: { platinum: 3 } }, loc: { one: { silver: 1, gold: 1 }, two: { gold: 2, platinum: 1 }, many: { platinum: 3 } }, need: { save: { silver: 2 }, lab: { gold: 3 }, ins: { silver: 1, gold: 1 }, grow: { platinum: 3 } } };
      Object.entries(ans).forEach(([dial, v]) => v && Object.entries(W[dial][v] || {}).forEach(([k, pts]) => (sc[k] += pts)));
      const order = ['platinum', 'gold', 'silver'];
      ranked = Object.keys(sc).sort((a, b) => sc[b] - sc[a] || order.indexOf(a) - order.indexOf(b));
      pick = 0; show();
      const notes = [];
      if (ans.size === 'start') notes.push(`Opening soon? See the <a href="${links.cold}">cold-start level</a>.`);
      if (ans.loc === 'many' || ans.loc === 'two') notes.push(`Several locations? See the <a href="${links.multi}">multi-location level</a>.`);
      extra.hidden = !notes.length; extra.innerHTML = notes.join(' ');
      if (n === 3) push({ event: 'tier_chosen', tier: ranked[0], source: 'chooser', page_type: VT.pageType });
    };
    const show = () => {
      const id = ranked[pick], t = tiers[id], n = +ch.dataset.clicks;
      nameEl.textContent = t.name; price.textContent = `$${t.price}/mo`; price.hidden = false;
      why.textContent = n < 3 ? `${3 - n} more dial${n === 2 ? '' : 's'} to bring it into focus.` : `${t.fit}. ${t.line}.`;
      ab.hidden = n < 3; cta.href = t.href; cta.dataset.tier = id; cta.removeAttribute('aria-disabled');
      cta.firstChild.textContent = `Choose ${t.name} `;
      $$('.phor__abbtn', ab).forEach((b, i) => b.classList.toggle('is-on', i === pick));
    };
    $$('input', ch).forEach((i) => i.addEventListener('change', render));
    $$('.phor__abbtn', ab).forEach((b, i) => b.addEventListener('click', () => { pick = i; show(); }));
  });

  /* ---------- the map of independents (SVG fetched on approach) ---------- */
  $$('[data-usmap]').forEach((m) => {
    const load = async () => {
      try {
        const svg = await (await fetch(m.dataset.src)).text();
        const box = $('[data-usmap-svg]', m); box.innerHTML = svg; m.classList.add('is-in');
        const panel = $('[data-usmap-panel]', m);
        $$('.st', box).forEach((p) => {
          p.setAttribute('tabindex', '0'); p.setAttribute('role', 'link');
          p.setAttribute('aria-label', p.dataset.name + (p.dataset.abbr === 'TX' ? ': Vision Trends home, open the Texas page' : ''));
          const act = () => {
            if (p.dataset.abbr === 'TX') { location.href = m.dataset.texas; return; }
            $$('.st.is-sel', box).forEach((x) => x.classList.remove('is-sel')); p.classList.add('is-sel');
            panel.innerHTML = `<button type="button" class="usmap__x" aria-label="Close">×</button><p class="kicker">State page</p><h3>${p.dataset.name}</h3><p>The ${p.dataset.name} page launches as its data block fills. Start with a Free Practice Analysis for your ${p.dataset.name} practice.</p><a class="btn btn--primary btn--sm" href="${m.dataset.fpa}?state=${p.dataset.abbr}#start" data-cta="map-${p.dataset.abbr}">Free Practice Analysis</a>`;
            panel.hidden = false; $('.usmap__x', panel).addEventListener('click', () => { panel.hidden = true; p.classList.remove('is-sel'); p.focus(); });
          };
          p.addEventListener('click', act); p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
        });
        if (FINE && !RM) { const stage = $('[data-usmap-stage]', m); stage.addEventListener('pointermove', raf((e) => { const r = stage.getBoundingClientRect(); m.style.setProperty('--tx', (((e.clientX - r.left) / r.width - .5) * 6).toFixed(2) + 'deg'); m.style.setProperty('--ty', (((e.clientY - r.top) / r.height - .5) * -6).toFixed(2) + 'deg'); })); stage.addEventListener('pointerleave', () => { m.style.setProperty('--tx', '0deg'); m.style.setProperty('--ty', '0deg'); }); }
      } catch (e) { /* the legend and the finder still work */ }
    };
    if ('IntersectionObserver' in window) { const o = new IntersectionObserver(([en]) => { if (en.isIntersecting) { o.disconnect(); load(); } }, { rootMargin: '400px' }); o.observe(m); } else load();
  });
  // state finder on the national directory
  $$('[data-finder]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const s = $('[data-finder-select]', f); const o = s.options[s.selectedIndex]; if (!s.value) { s.focus(); return; } location.href = o.dataset.href || `${f.action}?state=${s.value}#start`; }));

  /* ---------- vendor directory filter ---------- */
  const vf = $('[data-vfilter]');
  if (vf) {
    const q = $('[data-vsearch]', vf), cnt = $('[data-vcount]', vf); let cat = 'all';
    const apply = () => { const t = q.value.trim().toLowerCase(); let n = 0; $$('[data-vgroup]').forEach((g) => { const inCat = cat === 'all' || g.dataset.vgroup === cat; let shown = 0; $$('.vtile', g).forEach((v) => { const ok = inCat && (!t || v.dataset.vname.includes(t)); v.hidden = !ok; if (ok) shown++; }); g.hidden = !shown; n += shown; }); cnt.textContent = `${n} listing${n === 1 ? '' : 's'} shown`; };
    q.addEventListener('input', apply);
    $$('[data-vcat]', vf).forEach((b) => b.addEventListener('click', () => { cat = b.dataset.vcat; $$('[data-vcat]', vf).forEach((x) => x.classList.toggle('is-on', x === b)); apply(); }));
    apply();
  }

  /* ---------- click-to-load video (Vimeo) ---------- */
  $$('[data-video]').forEach((v) => { const b = $('[data-video-play]', v); b && b.addEventListener('click', () => { const f = d.createElement('iframe'); f.src = `https://player.vimeo.com/video/${v.dataset.vimeo}?autoplay=1&dnt=1`; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.title = 'Exhibitor Value (Vimeo)'; b.replaceWith(f); push({ event: 'video_play', video_title: 'Exhibitor Value', provider: 'vimeo' }); }); });

  /* ---------- phone rows: one whole card at a time (nothing cut off at the edge), with a counter and arrows ---------- */
  const chev = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  $$('.who__pillars, .beliefs, .events, .stories:not(.stories--full), .svcgrid').forEach((row) => {
    if (row.closest('.svcband')) return; // the Services page shows all ten as a grid
    const cards = [...row.children].filter((c) => !c.classList.contains('who__means'));
    if (cards.length < 2) return;
    const nav = document.createElement('div');
    nav.className = 'rownav';
    nav.innerHTML = `<button type="button" class="rownav__b" data-d="-1" aria-label="Previous card">${chev('M15 18l-6-6 6-6')}</button><span class="rownav__c" aria-live="polite">1 / ${cards.length}</span><button type="button" class="rownav__b" data-d="1" aria-label="Next card">${chev('M9 6l6 6-6 6')}</button>`;
    row.after(nav);
    const [prev, next] = $$('.rownav__b', nav), count = $('.rownav__c', nav);
    const step = () => cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(row).columnGap) || 0);
    let cur = -1, raf = 0;
    const upd = () => {
      const i = Math.max(0, Math.min(cards.length - 1, Math.round(row.scrollLeft / Math.max(1, step()))));
      if (i === cur) return;
      cur = i; count.textContent = `${i + 1} / ${cards.length}`; prev.disabled = i === 0; next.disabled = i === cards.length - 1;
    };
    row.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(upd); }, { passive: true });
    nav.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) row.scrollBy({ left: +b.dataset.d * step(), behavior: RM ? 'auto' : 'smooth' }); });
    upd();
  });

  /* ---------- Our Story: the eye exam aperture clicks lens by lens ---------- */
  const ap = $('[data-aperture]');
  if (ap && 'IntersectionObserver' in window) {
    const shots = $$('[data-shot]', ap), read = $('[data-aperture-read]', ap), ticks = $('.aperture__ticks', ap);
    const steps = $$('[data-exam-step]');
    const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (!en.isIntersecting) return; const id = en.target.dataset.examStep; const i = steps.indexOf(en.target); shots.forEach((s) => s.classList.toggle('is-on', s.dataset.shot === id)); steps.forEach((s) => s.classList.toggle('is-current', s === en.target)); if (read) read.textContent = `Lens ${i + 1}`; if (ticks) ticks.style.transform = `rotate(${i * 36}deg)`; }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => io.observe(s));
  }

  /* ---------- Compare: rows come into focus one by one ---------- */
  $$('[data-cmp]').forEach((w) => {
    const rows = $$('tbody tr', w);
    const run = () => { rows.forEach((r, i) => setTimeout(() => r.classList.add('is-in'), 200 + i * 260)); setTimeout(() => w.classList.add('is-done'), 400 + rows.length * 260); };
    if (RM || !('IntersectionObserver' in window)) { w.classList.add('is-done'); return; }
    const o = new IntersectionObserver(([en]) => { if (en.isIntersecting) { o.disconnect(); run(); } }, { threshold: .15 }); o.observe(w);
  });

})();
