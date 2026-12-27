// Puts the addresses from links.json on the page: videos, decks, articles and outside links.
// Edit links.json to change any of them; nothing needs building.

// Accepts a bare video id or any YouTube address (watch, share, shorts, embed, live).
function youtubeId(value) {
  const m = String(value || '').trim().match(/(?:^|youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?=$|[?&/#])/);
  return m ? m[1] : '';
}

const isPhone = () => window.matchMedia('(max-width: 640px)').matches;

const PLAYER_ORIGIN = 'https://www.youtube-nocookie.com';

// Opens the connections when someone reaches for a video, so the press itself has less to wait for.
let warmed = false;
function warmUp() {
  if (warmed) return;
  warmed = true;
  for (const href of [PLAYER_ORIGIN, 'https://www.google.com', 'https://i.ytimg.com']) {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = href;
    document.head.append(link);
  }
}

// Loads the player unseen behind the picture and fades it in once it is playing, so there is no blank step.
function startPlayer(frame, button, player) {
  button.disabled = true;
  button.classList.add('is-loading');
  let timer;
  const reveal = () => {
    clearTimeout(timer);
    window.removeEventListener('message', onMessage);
    player.classList.add('is-ready');
    player.focus({ preventScroll: true });
    setTimeout(() => button.remove(), 300);
  };
  const onMessage = (e) => {
    if (e.origin !== PLAYER_ORIGIN || e.source !== player.contentWindow) return;
    let data;
    try { data = JSON.parse(e.data); } catch { return; }
    if (data.info?.playerState === 1) reveal();
  };
  window.addEventListener('message', onMessage);
  player.addEventListener('load', () => {
    // Asks the player to report what it is doing.
    player.contentWindow.postMessage(JSON.stringify({ event: 'listening' }), PLAYER_ORIGIN);
    // A browser that blocks autoplay never reports "playing": show the player so it can be pressed.
    timer = setTimeout(reveal, 2500);
  });
  frame.append(player);
}

// A still picture until it is pressed: the player and its scripts load only for someone who wants them.
function mountVideo(el, entry, title) {
  const ids = { desktop: youtubeId(entry.desktop), mobile: youtubeId(entry.mobile) };
  if (!ids.desktop && !ids.mobile) return false;
  let shape = (isPhone() ? ids.mobile : ids.desktop) ? (isPhone() ? 'mobile' : 'desktop') : ids.desktop ? 'desktop' : 'mobile';

  const draw = () => {
    const id = ids[shape];
    const frame = document.createElement('div');
    frame.className = `video-frame video-${shape}`;
    const play = document.createElement('button');
    play.type = 'button';
    play.setAttribute('aria-label', `Play video: ${title}`);
    const img = document.createElement('img');
    // The large picture matches the player's own. A video without one gets a 120px stand-in, so use the small one.
    const small = () => { img.onload = img.onerror = null; img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; };
    img.onload = () => { if (img.naturalWidth <= 120) small(); };
    img.onerror = small;
    img.alt = '';
    img.loading = 'lazy';
    // A poster of our own is drawn 16:9, so the phone shape keeps YouTube's picture.
    img.src = (shape === 'desktop' && entry.poster) || `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
    play.append(img, document.createElement('span'));
    for (const type of ['pointerenter', 'focus', 'touchstart']) play.addEventListener(type, warmUp, { passive: true });
    play.addEventListener('click', () => {
      const player = document.createElement('iframe');
      player.src = `${PLAYER_ORIGIN}/embed/${id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1`;
      player.title = title;
      player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      startPlayer(frame, play, player);
      trackEvent({ name: 'video_played', params: { video: el.dataset.video, shape } });
    });
    frame.append(play);

    const under = document.createElement('p');
    under.className = 'video-links';
    const watch = document.createElement('a');
    watch.href = `https://www.youtube.com/watch?v=${id}`;
    watch.target = '_blank';
    watch.rel = 'noopener';
    watch.textContent = 'Watch on YouTube';
    under.append(watch);
    const other = shape === 'mobile' ? 'desktop' : 'mobile';
    if (ids[other]) {
      const swap = document.createElement('button');
      swap.type = 'button';
      swap.textContent = other === 'mobile' ? 'Phone version' : 'Desktop version';
      swap.addEventListener('click', () => { shape = other; draw(); });
      under.append(swap);
    }
    el.replaceChildren(frame, under);
  };
  draw();

  // Lets search engines list the video.
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'VideoObject', name: title, description: title,
    thumbnailUrl: `https://i.ytimg.com/vi/${ids.desktop || ids.mobile}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${ids.desktop || ids.mobile}`,
  });
  document.head.append(ld);
  return true;
}

function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

function applyLinks({ links = {}, articles = [], videos = {} }) {
  for (const a of document.querySelectorAll('a[data-link]')) {
    const url = links[a.dataset.link];
    if (url) { a.href = url; a.hidden = false; }
  }

  const grid = document.getElementById('blog-grid');
  for (const item of grid ? articles : []) {
    const a = element('a', 'group rounded-xl ring-1 ring-slate-200 p-5 sm:p-6 hover:shadow-md transition');
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener';
    const icon = element('div', 'w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center mb-4');
    icon.innerHTML = '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h9l5 5v9a2 2 0 01-2 2zM14 4v5h5M8 13h8M8 17h5"/></svg>';
    a.append(icon, element('h3', 'font-semibold text-slate-900 group-hover:text-sky-600 transition', item.title),
      element('p', 'mt-2 text-sm text-slate-600', item.about));
    grid.append(a);
  }

  for (const el of document.querySelectorAll('[data-video]')) {
    const entry = videos[el.dataset.video];
    if (!entry || !mountVideo(el, entry, el.dataset.title)) continue;
    for (const gated of document.querySelectorAll(`[data-needs-video="${el.dataset.video}"]`)) gated.hidden = false;
  }

  for (const key of ['stories', 'more']) {
    const section = document.getElementById(`${key}-videos`);
    for (const [i, entry] of (section ? videos[key] || [] : []).entries()) {
      const card = element('article', 'rounded-xl ring-1 ring-slate-200 bg-white p-4 sm:p-5 text-left');
      const slot = element('div', '');
      slot.dataset.video = `${key}-${i + 1}`;
      card.append(slot, element('h3', 'mt-3 font-semibold text-slate-900', entry.title),
        element('p', 'mt-1 text-sm text-slate-600', entry.about || ''));
      if (!mountVideo(slot, entry, entry.title)) continue;
      // The first story leads: it is the short one, and one film to start with is easier than a choice of three.
      if (key === 'stories' && i === 0) card.className += ' md:col-span-2 md:px-24';
      section.querySelector('[data-cards]').append(card);
      section.hidden = false;
    }
  }
}

fetch('./links.json').then((r) => r.json()).then(applyLinks).catch(() => { /* the page's own links stay */ });
