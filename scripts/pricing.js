// Renders pricing.html from pricing.json, the one place prices live.
//
// Every branchdiff version and this page read the same file, so the rules below match how the CLI and the app
// read it (they share one parser there; this site has no build step, so it keeps its own small copy):
// - only major 1 of "v" is read; any other major shows the error state with request links;
// - unknown keys, groups, periods, tabs and compare columns are skipped, hidden plans are not shown;
// - every price is a display string; plain numbers ("n") are used only for the team seat total;
// - data is written with textContent only, never as HTML, and only https links become buttons
//   (a link still holding an unfinished "<...>" part is dropped).
(function () {
  'use strict';

  const PERIODS = ['month', 'quarter', 'year', 'once'];
  const PERIOD_LABEL = { month: 'Monthly', quarter: 'Quarterly', year: 'Yearly', once: 'Once' };
  const PER = { month: '/ month', quarter: '/ quarter per seat', year: '/ year', once: 'once' };
  const CUR_LABEL = { bdt: '৳ BDT', usd: '$ USD' };
  const CUR_SYMBOL = { bdt: '৳', usd: '$' };
  const FALLBACK_ISSUE = 'https://github.com/encryptioner/branchdiff-releases/issues/new?template=plan-request.yml';

  // ---- reading the file ------------------------------------------------------------------------------------------
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const arr = (v) => (Array.isArray(v) ? v : []);
  const text = (v) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
  const texts = (v) => arr(v).map(text).filter(Boolean);
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);
  const isPeriod = (p) => PERIODS.includes(p);

  function safeUrl(v) {
    const s = text(v);
    if (!s || /[<>"'\s]/.test(s)) return undefined;
    try { return new URL(s).protocol === 'https:' ? s : undefined; } catch { return undefined; }
  }

  function priceTag(v) {
    if (!isObj(v)) return undefined;
    const t = { bdt: text(v.bdt), usd: text(v.usd), anchor: text(v.anchor), note: text(v.note) };
    if (isObj(v.n)) t.n = { bdt: num(v.n.bdt), usd: num(v.n.usd) };
    return t.bdt || t.usd ? t : undefined;
  }

  function prices(v) {
    const out = {};
    if (isObj(v)) for (const [k, raw] of Object.entries(v)) { const t = isPeriod(k) && priceTag(raw); if (t) out[k] = t; }
    return out;
  }

  function parse(raw) {
    if (!isObj(raw) || Math.floor(num(raw.v) ?? -1) !== 1 || !Array.isArray(raw.plans)) return null;
    const groups = arr(raw.groups).filter((g) => isObj(g) && text(g.id)).map((g) => ({ id: text(g.id), periods: arr(g.periods).filter(isPeriod) }));
    let team;
    if (isObj(raw.team)) {
      const tiers = arr(raw.team.tiers).filter((t) => isObj(t) && text(t.seats) && num(t.min) !== undefined)
        .map((t) => ({ seats: text(t.seats), min: num(t.min), max: num(t.max), contact: t.contact === true, prices: prices(t) }))
        .filter((t) => t.contact || Object.keys(t.prices).length);
      if (tiers.length) team = { minSeats: num(raw.team.minSeats) ?? tiers[0].min, periods: arr(raw.team.periods).filter(isPeriod), includes: text(raw.team.includes), tiers, notes: texts(raw.team.notes) };
    }
    const known = new Set([...groups.map((g) => g.id), ...(team ? ['team'] : [])]);
    const plans = arr(raw.plans).filter((p) => isObj(p) && p.hidden !== true)
      .map((p) => ({ id: text(p.id), name: text(p.name), group: text(p.group), badge: text(p.badge), bestFor: text(p.bestFor), prices: prices(p.prices), features: texts(p.features), request: p.request === true }))
      .filter((p) => p.id && p.name && Object.keys(p.prices).length && (!p.group || known.has(p.group)));
    const tabs = arr(raw.tabs).filter(isObj).map((t) => ({ id: text(t.id), label: text(t.label), groups: texts(t.groups).filter((g) => known.has(g)), default: t.default === true }))
      .filter((t) => t.id && t.label && t.groups.length);
    const ids = new Set(plans.map((p) => p.id));
    let compare;
    if (isObj(raw.compare)) {
      const cols = texts(raw.compare.columns);
      const keep = cols.map((c) => c === 'free' || (c === 'team' && !!team) || ids.has(c));
      const columns = cols.filter((_, i) => keep[i]);
      const rows = arr(raw.compare.rows).filter(isObj).map((r) => ({ label: text(r.label), values: arr(r.values).map((x) => text(x) ?? '').filter((_, i) => keep[i]) }))
        .filter((r) => r.label && r.values.length === columns.length);
      if (columns.length && rows.length) compare = { columns, rows, footnote: text(raw.compare.footnote) };
    }
    const req = isObj(raw.request) ? raw.request : {};
    return {
      notice: text(raw.notice),
      hero: isObj(raw.hero) ? { title: text(raw.hero.title), subtitle: text(raw.hero.subtitle), audience: text(raw.hero.audience) } : {},
      free: isObj(raw.free) ? { title: text(raw.free.title), text: text(raw.free.text) } : undefined,
      tabs, groups, plans, team, compare,
      notes: arr(raw.notes).filter((n) => isObj(n) && text(n.title) && text(n.text)).map((n) => ({ title: text(n.title), text: text(n.text) })),
      howToBuy: texts(raw.howToBuy),
      request: { issueUrl: safeUrl(req.issueUrl), formUrl: safeUrl(req.formUrl) },
      payment: arr(raw.payment).filter((p) => isObj(p) && text(p.id) && text(p.title)).map((p) => ({ title: text(p.title), detail: text(p.detail) })),
      refund: isObj(raw.refund) ? { summary: text(raw.refund.summary), url: safeUrl(raw.refund.url) } : undefined,
      faq: arr(raw.faq).filter((f) => isObj(f) && text(f.q) && text(f.a)).map((f) => ({ q: text(f.q), a: text(f.a) })),
    };
  }

  function fillLink(template, values, kind) {
    if (!template) return undefined;
    const enc = (s) => encodeURIComponent(s || '');
    return safeUrl(template.replaceAll('{account}', enc(values.account)).replaceAll('{plan}', enc(values.plan))
      .replaceAll('{handle}', kind === 'form' ? enc(values.handle) : ''));
  }

  // ---- DOM helpers: text only ------------------------------------------------------------------------------------
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'onclick') node.addEventListener('click', v);
      else node.setAttribute(k, v === true ? '' : String(v));
    }
    for (const c of children.flat(Infinity)) if (c !== undefined && c !== null && c !== false) node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    return node;
  }
  const $ = (id) => document.getElementById(id);
  // Price text comes from pricing.json as plain text; the payment service's name in it becomes a link.
  const linked = (text) => String(text).split('SupportKori').flatMap((part, i) => (i
    ? [el('a', { href: SPONSOR_URL, 'data-link': 'sponsor', target: '_blank', rel: 'noopener', class: 'text-emerald-700 underline' }, 'SupportKori'), part]
    : [part]));
  const show = (node) => node && node.classList.remove('hidden');
  const track = (name, params) => { try { if (typeof trackEvent === 'function') trackEvent({ name, params }); } catch { /* analytics never breaks the page */ } };

  // ---- state (in the URL hash, e.g. #team,year,usd) --------------------------------------------------------------
  const query = new URLSearchParams(location.search);
  const who = { account: query.get('account') || undefined, handle: query.get('handle') || undefined };
  let data;
  const state = { tab: undefined, period: undefined, cur: undefined, seats: 0 };

  function defaultCurrency() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Dhaka' ? 'bdt' : 'usd'; } catch { return 'usd'; }
  }

  function periodsFor(tab) {
    if (tab.groups.includes('team')) return data.team ? data.team.periods : [];
    // A group's own periods first; a group that lists none (pay once) takes them from its plans' prices.
    const set = new Set();
    for (const g of data.groups) if (tab.groups.includes(g.id)) g.periods.forEach((p) => set.add(p));
    if (set.size === 0) for (const p of data.plans) if (p.group && tab.groups.includes(p.group)) Object.keys(p.prices).forEach((k) => set.add(k));
    return PERIODS.filter((p) => set.has(p));
  }

  function readHash() {
    const parts = decodeURIComponent(location.hash.slice(1)).split(',');
    const tab = data.tabs.find((t) => parts.includes(t.id)) || data.tabs.find((t) => t.default) || data.tabs[0];
    const periods = periodsFor(tab);
    state.tab = tab;
    state.period = periods.find((p) => parts.includes(p)) || periods[0];
    state.cur = parts.includes('usd') ? 'usd' : parts.includes('bdt') ? 'bdt' : state.cur || defaultCurrency();
  }

  function writeHash() {
    history.replaceState(null, '', `${location.pathname}${location.search}#${[state.tab.id, state.period, state.cur].filter(Boolean).join(',')}`);
  }

  // ---- rendering -------------------------------------------------------------------------------------------------
  function toggle(container, options, current, onPick) {
    container.replaceChildren(el('div', { class: 'inline-flex p-1 rounded-xl bg-white ring-1 ring-slate-200' },
      options.map((o) => el('button', {
        type: 'button',
        class: `min-h-[44px] px-3 sm:px-4 rounded-lg text-sm font-medium transition ${o.id === current ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`,
        'aria-pressed': o.id === current ? 'true' : 'false',
        onclick: () => onPick(o.id),
      }, o.label))));
  }

  function priceOf(tag) {
    const main = tag[state.cur] || tag.bdt || tag.usd;
    return { main, extra: [tag.anchor && state.cur === 'bdt' ? tag.anchor : undefined, tag.note].filter(Boolean).join(' · ') };
  }

  function requestButton(label, planId, planName, extra) {
    if (!data.request.formUrl && !data.request.issueUrl) return null;
    return el('button', {
      type: 'button',
      class: 'mt-6 w-full min-h-[44px] rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition',
      onclick: () => openRequest(planId, planName, extra),
    }, label);
  }

  function planCard(plan) {
    const tag = plan.prices[state.period] || plan.prices.once || Object.values(plan.prices)[0];
    const period = plan.prices[state.period] ? state.period : Object.keys(plan.prices).find((k) => plan.prices[k] === tag);
    const p = priceOf(tag);
    return el('article', { class: 'flex flex-col p-5 sm:p-6 rounded-xl bg-white ring-1 ring-slate-200' },
      el('div', { class: 'flex items-center justify-between gap-2' },
        el('h3', { class: 'text-lg font-semibold text-slate-900' }, plan.name),
        plan.badge && el('span', { class: 'text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full ring-1 ring-emerald-200' }, plan.badge)),
      plan.bestFor && el('p', { class: 'mt-1 text-sm text-slate-600' }, plan.bestFor),
      el('p', { class: 'mt-4 flex items-baseline gap-1.5' },
        el('span', { class: 'text-4xl font-bold tracking-tight text-slate-900' }, p.main),
        el('span', { class: 'text-sm text-slate-500' }, PER[period] || '')),
      p.extra ? el('p', { class: 'mt-1 text-sm text-emerald-700' }, p.extra) : el('p', { class: 'mt-1 text-sm', 'aria-hidden': 'true' }, ' '),
      el('ul', { class: 'mt-4 space-y-2 text-sm text-slate-700 flex-1' },
        plan.features.slice(0, 4).map((f) => el('li', { class: 'flex gap-2' }, el('span', { class: 'text-emerald-600', 'aria-hidden': 'true' }, '✓'), el('span', {}, f)))),
      plan.request ? requestButton(`Request ${plan.name}`, plan.id, plan.name) : null);
  }

  function teamCard() {
    const t = data.team;
    const tier = t.tiers.find((x) => state.seats >= x.min && (x.max === undefined || state.seats <= x.max));
    const tag = tier && !tier.contact ? tier.prices[state.period] : undefined;
    const per = tag ? priceOf(tag).main : undefined;
    const n = tag && tag.n ? tag.n[state.cur] : undefined;
    const total = n !== undefined ? `${CUR_SYMBOL[state.cur]}${(n * state.seats).toLocaleString('en-US')}` : undefined;

    const stepBtn = (label, delta, disabled) => el('button', {
      type: 'button', 'aria-label': label, disabled,
      class: 'w-11 h-11 rounded-lg ring-1 ring-slate-300 text-lg font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed',
      onclick: () => { state.seats = Math.max(t.minSeats, state.seats + delta); render(); track('pricing_seats', { seats: state.seats }); },
    }, delta < 0 ? '−' : '+');

    const table = el('table', { class: 'mt-4 w-full text-sm' },
      el('thead', {}, el('tr', { class: 'text-left text-slate-500' },
        el('th', { class: 'py-1.5 font-medium', scope: 'col' }, 'Seats'),
        el('th', { class: 'py-1.5 font-medium text-right', scope: 'col' }, `Per seat ${PER[state.period] ? PER[state.period].replace(' per seat', '') : ''}`))),
      el('tbody', {}, t.tiers.map((x) => el('tr', { class: `border-t border-slate-100 ${x === tier ? 'font-semibold text-slate-900' : 'text-slate-700'}` },
        el('td', { class: 'py-2' }, x.seats),
        el('td', { class: 'py-2 text-right' }, x.contact ? 'Talk to us' : (x.prices[state.period] ? priceOf(x.prices[state.period]).main : '—'))))));

    return el('article', { class: 'sm:col-span-2 p-5 sm:p-6 rounded-xl bg-white ring-1 ring-slate-200' },
      el('h3', { class: 'text-lg font-semibold text-slate-900' }, 'Team'),
      t.includes && el('p', { class: 'mt-1 text-sm text-slate-600' }, t.includes),
      el('div', { class: 'mt-5 grid gap-6 sm:grid-cols-2' },
        el('div', {},
          el('p', { class: 'text-sm font-medium text-slate-700', id: 'seat-label' }, 'How many people?'),
          el('div', { class: 'mt-2 flex items-center gap-3', role: 'group', 'aria-labelledby': 'seat-label' },
            stepBtn('Fewer seats', -1, state.seats <= t.minSeats),
            el('output', { class: 'w-10 text-center text-2xl font-bold tabular-nums', 'aria-live': 'polite' }, String(state.seats)),
            stepBtn('More seats', 1, false)),
          tier && tier.contact
            ? el('p', { class: 'mt-4 text-sm text-slate-700' }, `${tier.seats} seats: we'll set it up with you.`)
            : el('div', { class: 'mt-4' },
              per && el('p', { class: 'flex items-baseline gap-1.5' },
                el('span', { class: 'text-4xl font-bold tracking-tight text-slate-900' }, per),
                el('span', { class: 'text-sm text-slate-500' }, PER[state.period] || '')),
              total && el('p', { class: 'mt-1 text-sm text-emerald-700' }, `${total} for ${state.seats} seats ${PER[state.period] ? PER[state.period].replace(' per seat', '') : ''}`)),
          requestButton(tier && tier.contact ? 'Talk to us' : 'Request Team', 'team', 'Team', `${state.seats} seats, ${PERIOD_LABEL[state.period] || ''}`.trim())),
        el('div', {}, table,
          t.notes.length && el('ul', { class: 'mt-4 space-y-1.5 text-sm text-slate-600' }, t.notes.map((x) => el('li', { class: 'flex gap-2' }, el('span', { 'aria-hidden': 'true' }, '•'), el('span', {}, x)))))));
  }

  function render() {
    const tab = state.tab;
    toggle($('tabs'), data.tabs.map((t) => ({ id: t.id, label: t.label })), tab.id, (id) => {
      state.tab = data.tabs.find((t) => t.id === id);
      const ps = periodsFor(state.tab);
      if (!ps.includes(state.period)) state.period = ps[0];
      render(); track('pricing_tab', { tab: id });
    });
    const ps = periodsFor(tab).filter((p) => p !== 'once');
    if (ps.length > 1) toggle($('periods'), ps.map((p) => ({ id: p, label: PERIOD_LABEL[p] })), state.period, (p) => { state.period = p; render(); track('pricing_period', { period: p }); });
    else $('periods').replaceChildren();
    toggle($('currencies'), ['bdt', 'usd'].map((c) => ({ id: c, label: CUR_LABEL[c] })), state.cur, (c) => { state.cur = c; render(); track('pricing_currency', { currency: c }); });

    const cards = tab.groups.includes('team') && data.team ? [teamCard()] : data.plans.filter((p) => p.group && tab.groups.includes(p.group)).slice(0, 3).map(planCard);
    const grid = $('cards');
    grid.className = `mt-4 sm:mt-6 grid gap-4 sm:gap-5 max-w-4xl mx-auto ${cards.length === 1 && !tab.groups.includes('team') ? 'max-w-md' : 'sm:grid-cols-2'}`;
    grid.replaceChildren(...cards);
    grid.setAttribute('aria-busy', 'false');
    writeHash();
  }

  function folded(title, ...body) {
    return el('details', { class: 'group rounded-xl bg-white ring-1 ring-slate-200' },
      el('summary', { class: 'cursor-pointer list-none min-h-[44px] flex items-center justify-between px-4 sm:px-5 py-3 font-medium text-slate-900' },
        title, el('span', { class: 'text-slate-400 transition group-open:rotate-180', 'aria-hidden': 'true' }, '⌄')),
      el('div', { class: 'px-4 sm:px-5 pb-4 text-sm text-slate-700' }, ...body));
  }

  function renderStatic() {
    const h = data.hero;
    $('hero-title').textContent = h.title || 'Plans and pricing';
    $('hero-subtitle').textContent = h.subtitle || '';
    $('hero-audience').textContent = h.audience || '';
    if (data.notice) { $('notice').querySelector('[data-text]').textContent = data.notice; $('notice').classList.remove('invisible'); }
    else $('notice').classList.add('hidden');
    const f = $('free');
    if (data.free && data.free.text) {
      if (data.free.title) f.querySelector('[data-title]').textContent = data.free.title;
      f.querySelector('[data-text]').textContent = data.free.text;
    } else f.classList.add('hidden');
    if (data.notes.length) {
      $('notes').replaceChildren(...data.notes.map((n) => el('div', { class: 'p-4 sm:p-5 rounded-xl bg-white ring-1 ring-slate-200' },
        el('h3', { class: 'font-semibold text-slate-900' }, n.title), el('p', { class: 'mt-1 text-sm text-slate-600' }, n.text))));
      show($('notes-section'));
    }
    if (data.howToBuy.length) {
      $('howto').replaceChildren(...data.howToBuy.map((s, i) => el('li', { class: 'p-4 rounded-xl bg-white ring-1 ring-slate-200' },
        el('span', { class: 'inline-flex w-7 h-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold ring-1 ring-emerald-200' }, String(i + 1)),
        el('p', { class: 'mt-2 text-sm text-slate-700' }, linked(s)))));
      show($('howto-section'));
    }

    const details = [];
    if (data.compare) {
      const c = data.compare;
      const name = (id) => (id === 'free' ? 'Free' : id === 'team' ? 'Team' : (data.plans.find((p) => p.id === id) || {}).name || id);
      const wide = el('div', { class: 'hidden sm:block overflow-x-auto' }, el('table', { class: 'w-full text-sm' },
        el('thead', {}, el('tr', { class: 'text-left' }, el('th', { scope: 'col', class: 'py-2 pr-3' }, ''), c.columns.map((col) => el('th', { scope: 'col', class: 'py-2 px-3 font-semibold text-slate-900' }, name(col))))),
        el('tbody', {}, c.rows.map((r) => el('tr', { class: 'border-t border-slate-100' }, el('th', { scope: 'row', class: 'py-2 pr-3 text-left font-medium text-slate-600' }, r.label), r.values.map((v) => el('td', { class: 'py-2 px-3' }, v)))))));
      const narrow = el('div', { class: 'sm:hidden space-y-4' }, c.columns.map((col, i) => el('div', {},
        el('p', { class: 'font-semibold text-slate-900' }, name(col)),
        el('dl', { class: 'mt-1 grid grid-cols-2 gap-x-3 gap-y-1' }, c.rows.map((r) => [el('dt', { class: 'text-slate-500' }, r.label), el('dd', {}, r.values[i])])))));
      details.push(folded('Compare plans', wide, narrow, c.footnote && el('p', { class: 'mt-3 text-slate-500' }, c.footnote)));
    }
    if (data.payment.length) {
      details.push(folded('Ways to pay', el('ul', { class: 'space-y-2' }, data.payment.map((p) => el('li', {}, el('span', { class: 'font-medium text-slate-900' }, linked(p.title)), p.detail ? linked(` — ${p.detail}`) : '')))));
    }
    if (data.refund && data.refund.summary) {
      details.push(folded('Refunds', el('p', {}, data.refund.summary, ' ',
        data.refund.url && el('a', { href: data.refund.url, class: 'text-emerald-700 underline', target: '_blank', rel: 'noopener' }, 'Read the refund terms'))));
    }
    if (data.faq.length) {
      details.push(folded('Questions', el('dl', { class: 'space-y-3' }, data.faq.map((f) => [el('dt', { class: 'font-medium text-slate-900' }, f.q), el('dd', { class: 'mt-0.5' }, f.a)]))));
    }
    $('details').replaceChildren(...details);
  }

  // ---- request chooser -------------------------------------------------------------------------------------------
  function openRequest(planId, planName, extra) {
    const values = { account: who.account, handle: who.handle, plan: planId };
    const form = fillLink(data.request.formUrl, values, 'form');
    const issue = fillLink(data.request.issueUrl, values, 'issue');
    const link = (href, label, hint, primary) => href && el('a', {
      href, target: '_blank', rel: 'noopener',
      class: `flex items-center justify-between gap-3 min-h-[44px] px-4 py-2.5 rounded-lg text-sm ${primary ? 'bg-slate-900 text-white hover:bg-slate-800' : 'ring-1 ring-slate-300 text-slate-900 hover:bg-slate-50'}`,
      onclick: () => track('pricing_request', { plan: planId, via: primary ? 'form' : 'issue' }),
    }, el('span', { class: 'font-medium' }, label), el('span', { class: primary ? 'text-slate-300' : 'text-slate-500' }, hint));
    $('request-plan').textContent = extra ? `${planName} (${extra})` : planName;
    $('request-links').replaceChildren(...[
      link(form, 'Private form', 'recommended', true),
      link(issue, 'GitHub issue', 'public', !form),
    ].filter(Boolean));
    $('request-account').textContent = who.account
      ? `Your account id (${who.account}) is filled in for you.`
      : 'Tip: run "branchdiff account plans" to get links with your account id filled in.';
    const dlg = $('request-dialog');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else (form || issue) && window.open(form || issue, '_blank', 'noopener');
  }

  // ---- load ------------------------------------------------------------------------------------------------------
  function fail() {
    const grid = $('cards');
    grid.replaceChildren();
    grid.setAttribute('aria-busy', 'false');
    const err = $('load-error');
    err.replaceChildren('Prices could not be loaded right now. You can still ask for a plan: ',
      el('a', { href: FALLBACK_ISSUE, class: 'underline font-medium', target: '_blank', rel: 'noopener' }, 'open a plan request'),
      ' or try again in a minute.');
    show(err);
    $('hero-title').textContent = 'Plans and pricing';
    $('notice').classList.add('hidden');
    $('free').classList.add('hidden');
  }

  async function load() {
    try {
      const res = await fetch('./pricing.json', { cache: 'no-cache' });
      if (!res.ok) return fail();
      data = parse(await res.json());
    } catch { return fail(); }
    if (!data || !data.tabs.length) return fail();
    state.seats = data.team ? data.team.minSeats : 0;
    readHash();
    renderStatic();
    render();
    track('content_loaded', { page: 'pricing' });
  }

  window.addEventListener('hashchange', () => { if (data) { readHash(); render(); } });
  load();
}());
