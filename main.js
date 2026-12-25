// ============================================================
// MOVUK — shared front-end logic
// ============================================================

// ---- mobile nav toggle ----
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// ---- Works: a small menu with Photography and Video ----
// The cursor opens it (CSS). On touch screens, in the phone menu and on the
// phone Home, a tap on Works opens it instead of leaving the page. In the footer,
// a click always opens it.
function initWorksMenu() {
  const phone = window.matchMedia('(max-width: 720px)');
  document.querySelectorAll('.nav-works, .hero-links, .footer-works').forEach(box => {
    const link = box.querySelector('a[aria-haspopup]');
    if (!link) return;
    const set = open => {
      box.classList.toggle('is-open', open);
      link.setAttribute('aria-expanded', open);
    };
    let touch = false;
    link.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
    link.addEventListener('click', e => {
      if (touch || phone.matches || box.matches('.footer-works')) {
        e.preventDefault();
        e.stopImmediatePropagation(); // no page change
        set(!box.classList.contains('is-open'));
      } else if (link.pathname === location.pathname) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      touch = false;
    });
    document.addEventListener('click', e => { if (!box.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    window.addEventListener('pageshow', () => set(false));
  });
}

// ---- page links: the page fades out quickly before the next one fades in ----
function initLinkMotion() {
  const FADE_MS = 120; // same as .is-leaving in style.css
  const root = document.documentElement;
  const pageLinks = document.querySelectorAll('.nav-links a, .hero-links a');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || calm || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target || a.origin !== location.origin || !/(\/|\.html)$/.test(a.pathname) || a.hash) return; // not a page of the site
    e.preventDefault();
    if (root.classList.contains('is-leaving')) return; // already leaving
    a.classList.add('is-pressed');
    root.classList.add('is-leaving');
    setTimeout(() => { window.location.href = a.href; }, FADE_MS);
  });

  // coming back with the browser's back button: start clean
  window.addEventListener('pageshow', () => {
    root.classList.remove('is-leaving');
    pageLinks.forEach(a => a.classList.remove('is-pressed'));
    const menu = document.querySelector('.nav-links');
    const toggle = document.querySelector('.nav-toggle');
    if (menu) menu.classList.remove('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
}

// the description of a photo in the language of the page ("alt_es" in photos.json is the Spanish one)
const altOf = p => (document.documentElement.lang === 'es' && p.alt_es) || p.alt || p.series || '';

// ---- Photography: an index on the left, uncropped rows of photos on the right ----
// photos.json: "overview" lists the Overview rows by file name; every series is a folder.
// The rows use the light "small-" version of each photo; opening one loads the full file.
function renderPhotoIndex(page, data) {
  const index = page.querySelector('.photo-index');
  const summary = index.querySelector('summary');
  const list = index.querySelector('.photo-list');
  const view = page.querySelector('.photo-view');
  const phone = window.matchMedia('(max-width: 560px)');

  const bySrc = {};
  const views = { Overview: [] };
  // slideshow photos with a size can be in the Overview without being in a series
  data.hero.forEach(p => { if (p.w) bySrc[p.src] = { ...p, series: '', ar: p.w / p.h }; });
  data.categories.forEach(cat => {
    const all = [];
    cat.folders.forEach(f => {
      if (f.link) return;
      f.photos.forEach(p => {
        p.series = f.title;
        p.ar = p.w && p.h ? p.w / p.h : 1.5;
        bySrc[p.src] = p;
      });
      // "rows" in photos.json sets how many photos go in each row of a series
      let at = 0;
      views[f.title] = f.rows ? f.rows.map(n => f.photos.slice(at, at += n)) : seriesRows(f.photos);
      all.push(...views[f.title]);
    });
    views[cat.name] = all;
  });
  views.Overview = data.overview.map(row => row.map(src => bySrc[src]).filter(Boolean)).filter(row => row.length);

  // rows of three photos with the same shape, tall rows mixed between wide ones
  function seriesRows(photos) {
    const wide = photos.filter(p => p.ar >= 1), tall = photos.filter(p => p.ar < 1);
    const wideRows = [], tallRows = [];
    while (tall.length >= 3) tallRows.push(tall.splice(0, 3));
    if (tall.length) tallRows.push([...wide.splice(-(3 - tall.length)), ...tall]);
    while (wide.length) wideRows.push(wide.splice(0, wide.length === 4 || wide.length === 2 ? 2 : 3));
    const rows = [], every = Math.max(1, Math.round(wideRows.length / (tallRows.length + 1)));
    while (wideRows.length || tallRows.length) {
      rows.push(...wideRows.splice(0, every));
      if (tallRows.length) rows.push(tallRows.shift());
    }
    return rows;
  }

  const button = (name, cls) => `<button type="button" class="${cls} tr" data-view="${name}">${name}</button>`;
  list.innerHTML = button('Overview', 'photo-head') + data.categories.map(cat =>
    button(cat.name, 'photo-head') + cat.folders.map(f => f.link
      ? `<a class="photo-item tr" href="${f.link}" target="_blank" rel="noopener">${f.title} ↗</a>`
      : button(f.title, 'photo-item')).join('')).join('');

  const jump = y => window.scrollTo({ top: y, behavior: 'instant' });
  let now = 'Overview', open = -1, back = 0;

  function grid(name, y) {
    now = name;
    open = -1;
    list.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-current', b.dataset.view === name));
    summary.innerHTML = `<span class="tr">${name}</span>`;
    let n = 0;
    view.innerHTML = `<div class="photo-rows${name === 'Overview' ? '' : ' is-series'}">` + views[name].map(row =>
      '<div class="photo-row">' + row.map(p => {
        const i = n++;
        return `<button type="button" class="photo" style="--ar:${p.ar.toFixed(4)}" data-i="${i}">
          <img src="${row.length > 1 ? 'small-' : ''}${p.src}" alt="${altOf(p)}" loading="${i < 6 ? 'eager' : 'lazy'}"></button>`;
      }).join('') + '</div>').join('') + '</div>';
    jump(y || 0);
  }

  function photo(i) {
    const all = views[now].flat();
    if (open < 0) back = window.scrollY;
    open = (i + all.length) % all.length;
    const p = all[open];
    view.innerHTML = `
      <div class="photo-stage">
        <img src="${p.src}" alt="${altOf(p)}" style="--ar:${p.ar.toFixed(4)};background-image:url('small-${p.src}')">
        <button type="button" data-step="-1" aria-label="Previous photo"></button>
        <button type="button" data-step="1" aria-label="Next photo"></button>
      </div>
      <div class="photo-bar">
        <span>${open + 1} <span class="tr">of</span> ${all.length}</span>
        <span${p.series ? '' : ' hidden'}><span class="tr">${p.series}</span>${p.analog ? ' · <span class="tr">Analog picture</span>' : ''}</span>
        <button type="button" class="tr" data-close>All photos</button>
      </div>`;
    new Image().src = all[(open + 1) % all.length].src; // have the next one ready
    jump(0);
  }

  // photos go from blurred to sharp as they arrive
  view.addEventListener('load', e => e.target.classList.add('is-in'), true);
  view.addEventListener('error', e => {
    const img = e.target;
    if (img.src.includes('small-')) img.src = img.src.replace('small-', ''); // no light version yet: use the full photo
    else img.classList.add('is-in');
  }, true);

  list.addEventListener('click', e => {
    const b = e.target.closest('[data-view]');
    if (!b) return;
    if (phone.matches) index.open = false;
    grid(b.dataset.view);
  });
  view.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.i) photo(+b.dataset.i);
    else if (b.dataset.step) photo(open + +b.dataset.step);
    else grid(now, back);
  });
  onSwipe(view,
    () => { if (open >= 0) photo(open + 1); },
    () => { if (open >= 0) photo(open - 1); });
  document.addEventListener('keydown', e => {
    if (open < 0) return;
    if (e.key === 'ArrowRight') photo(open + 1);
    if (e.key === 'ArrowLeft') photo(open - 1);
    if (e.key === 'Escape') grid(now, back);
  });

  // on phones the index folds into a bar under the nav
  const fold = () => { index.open = !phone.matches; };
  phone.addEventListener('change', fold);
  fold();
  grid('Overview');
}

// ---- video provider helpers ----
function videoThumb(v) {
  if (v.thumbnail) return v.thumbnail;
  if (v.provider === 'youtube') return `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`;
  return '';
}
function videoPlayerHTML(v) {
  if (v.provider === 'youtube') {
    return `<iframe src="https://www.youtube.com/embed/${v.id}?rel=0" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
  if (v.provider === 'vimeo') {
    return `<iframe src="https://player.vimeo.com/video/${v.id}?title=0&byline=0&portrait=0" title="${v.title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }
  // self-hosted file in the repo (v.id is the file path, e.g. "videos/clip.mp4")
  return `<video src="${v.id}" controls playsinline></video>`;
}
const videoPageURL = v => `video.html?id=${encodeURIComponent(v.id)}`;

// ---- Works: one film at a time, centered, scrolling sideways ----
// Each film opens its own page (video.html). Only the title shows here.
function renderFilmRail(container, videos) {
  const total = videos.length;
  if (!total) return;
  container.innerHTML = `
    <div class="film-track"></div>
    <div class="film-progress" aria-hidden="true"><span></span></div>`;
  const track = container.querySelector('.film-track');
  const bar = container.querySelector('.film-progress span');

  videos.forEach(v => {
    const a = document.createElement('a');
    a.className = 'film';
    a.href = videoPageURL(v);
    a.innerHTML = `
      <div class="film-thumb"><img src="${videoThumb(v)}" alt="${v.title}" loading="lazy" draggable="false"></div>
      <h3>${v.title}</h3>`;
    const img = a.querySelector('img');
    img.addEventListener('error', () => {
      // not every YouTube video has a full-size thumbnail
      if (v.provider === 'youtube' && !img.dataset.fallback) {
        img.dataset.fallback = '1';
        img.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
      }
    });
    track.appendChild(a);
  });

  const cards = [...track.children];
  bar.style.width = `${100 / total}%`;
  let current = 0;

  function update() {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bestD = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    current = best;
    cards.forEach((c, i) => c.classList.toggle('is-active', i === best));
    bar.style.left = `${(best / total) * 100}%`;
  }
  const go = i => {
    const c = cards[Math.max(0, Math.min(total - 1, i))];
    track.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2, behavior: 'smooth' });
  };

  // a click on a faded neighbour brings it to the centre instead of opening it
  cards.forEach((c, i) => c.addEventListener('click', e => {
    if (i !== current) { e.preventDefault(); go(i); }
  }));

  // mouse: drag sideways to browse (touch and trackpads scroll natively)
  let down = null, moved = false;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = { x: e.clientX, left: track.scrollLeft };
    moved = false;
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - down.x;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add('is-dragging'); }
    if (moved) track.scrollLeft = down.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = null;
    if (moved) { track.classList.remove('is-dragging'); update(); go(current); }
  });

  // keyboard: left / right arrows while the rail is in view
  window.addEventListener('keydown', e => {
    const r = track.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
  });

  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
}

// ---- video.html: the chosen film big, with its description and role ----
function renderFilmPage(container, videos) {
  if (!videos.length) return;
  const id = new URLSearchParams(location.search).get('id');
  const i = Math.max(0, videos.findIndex(v => v.id === id));
  const v = videos[i];
  const prev = videos[(i - 1 + videos.length) % videos.length];
  const next = videos[(i + 1) % videos.length];
  // "… Role: …" in videos.json becomes two lines: description, then role
  const text = v.description || '';
  const r = text.indexOf('Role:');
  const desc = r < 0 ? text : text.slice(0, r).trim();
  const role = r < 0 ? '' : text.slice(r).trim();

  document.title = `${v.title} — MOVUK`;
  container.innerHTML = `
    <div class="film-stage">
      <div class="film-top">
        <h1>${v.title}</h1>
        <a class="film-back" href="videos.html">← All videos</a>
      </div>
      <div class="film-player">${videoPlayerHTML(v)}</div>
      <div class="film-info">
        ${desc ? `<p>${desc}</p>` : ''}
        ${role ? `<p class="film-role">${role}</p>` : ''}
      </div>
    </div>
    <nav class="film-nav" aria-label="More films">
      <a href="${videoPageURL(prev)}"><small>← Previous</small><span>${prev.title}</span></a>
      <a href="${videoPageURL(next)}"><small>Next →</small><span>${next.title}</span></a>
    </nav>`;

  // Vimeo films can be 4:3 or wider: size the player to the film's real shape
  if (v.provider === 'vimeo') {
    fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${v.id}`)
      .then(res => res.json())
      .then(o => {
        if (o.width && o.height) {
          container.querySelector('.film-stage').style.setProperty('--ar', (o.width / o.height).toFixed(4));
        }
      })
      .catch(() => {});
  }
}

// ---- full-bleed hero slider ----
function initSlider(container, photos) {
  let current = 0;
  let timer = null;

  container.innerHTML = '';
  const slidesWrap = document.createElement('div');
  photos.forEach((p, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (i === 0 ? ' is-active' : '');
    slide.innerHTML = `<img src="${p.src}" alt="${altOf(p)}" loading="${i === 0 ? 'eager' : 'lazy'}">`;
    slidesWrap.appendChild(slide);
  });
  container.appendChild(slidesWrap);

  const prevBtn = document.createElement('button');
  prevBtn.className = 'slider-arrow prev';
  prevBtn.setAttribute('aria-label', 'Previous photo');
  prevBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'slider-arrow next';
  nextBtn.setAttribute('aria-label', 'Next photo');
  nextBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>';

  const dots = document.createElement('div');
  dots.className = 'slider-dots';
  photos.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to photo ${i + 1}`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goTo(i, true));
    dots.appendChild(dot);
  });

  container.appendChild(prevBtn);
  container.appendChild(nextBtn);
  container.appendChild(dots);

  const slideEls = () => container.querySelectorAll('.slide');
  const dotEls = () => dots.querySelectorAll('button');

  // auto-advance every 3s; a photo the viewer picks (arrows, dots, keys, swipe) also stays 3s
  const AUTO_MS = 3000;
  const HOLD_MS = 3000;

  function goTo(i, hold) {
    current = (i + photos.length) % photos.length;
    slideEls().forEach((s, idx) => s.classList.toggle('is-active', idx === current));
    dotEls().forEach((d, idx) => d.classList.toggle('is-active', idx === current));
    resetTimer(hold ? HOLD_MS : AUTO_MS);
  }
  function next() { goTo(current + 1, true); }
  function prev() { goTo(current - 1, true); }
  function resetTimer(ms) {
    clearTimeout(timer);
    timer = setTimeout(() => goTo(current + 1), ms);
  }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  // phones: swipe left/right too
  onSwipe(container, next, prev);

  resetTimer(AUTO_MS);
}

// ---- touch screens: swipe left for the next photo, right for the previous one ----
function onSwipe(el, next, prev) {
  let x = null, y = null;
  el.addEventListener('touchstart', (e) => {
    // two fingers, or a page already zoomed in, means zooming: leave it alone
    const zoom = e.touches.length > 1 || (window.visualViewport && window.visualViewport.scale > 1.05);
    x = zoom ? null : e.touches[0].clientX;
    y = zoom ? null : e.touches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x;
    const dy = e.changedTouches[0].clientY - y;
    x = y = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
  }, { passive: true });
}

// ---- render the "Places I've worked at" hover mosaic ----
// ---- places strip: horizontal, infinitely-looping (native 2-finger / touch scroll) ----
function renderPlaces(container, places) {
  if (!places.length) return;
  container.innerHTML = ''; // the plain list in the HTML is only for readers without JavaScript
  places = shuffle(places.slice()); // new random order each page visit
  const SET_COUNT = 6; // enough repeats that the wrap point is never visible on any screen width
  const startSet = Math.floor(SET_COUNT / 2);

  for (let s = 0; s < SET_COUNT; s++) {
    places.forEach(p => {
      const item = document.createElement('div');
      item.className = 'place-item';
      item.innerHTML = `
        <img src="${p.src}" alt="${p.location}" loading="lazy" draggable="false">
        <div class="place-overlay"><span>${p.location}</span></div>
      `;
      container.appendChild(item);
    });
  }

  let setWidth = 0;
  function measure() {
    setWidth = container.scrollWidth / SET_COUNT;
    if (setWidth > 0) container.scrollLeft = setWidth * startSet;
  }

  const imgs = container.querySelectorAll('img');
  let loaded = 0;
  imgs.forEach(img => {
    if (img.complete) loaded++;
    else img.addEventListener('load', () => { loaded++; if (loaded === imgs.length) measure(); }, { once: true });
  });
  if (loaded === imgs.length) measure();
  setTimeout(measure, 900); // safety re-measure in case some images were slow/cached oddly

  container.addEventListener('scroll', () => {
    if (!setWidth) return;
    if (container.scrollLeft < setWidth * 0.5) {
      container.scrollLeft += setWidth;
    } else if (container.scrollLeft > setWidth * (SET_COUNT - 1.5)) {
      container.scrollLeft -= setWidth;
    }
  });
}

// ---- utilities: shuffle, image-load tracking, page loader ----
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// random hero order where two black & white photos ("bw" in photos.json) never
// follow each other, counting the loop from the last photo back to the first
function orderHero(photos) {
  const color = shuffle(photos.filter(p => !p.bw));
  const bw = shuffle(photos.filter(p => p.bw));
  if (bw.length > color.length) return shuffle(photos.slice()); // not enough color to separate them
  const slots = new Set(shuffle(color.map((_, i) => i)).slice(0, bw.length));
  const order = [];
  color.forEach((p, i) => {
    order.push(p);
    if (slots.has(i)) order.push(bw.pop());
  });
  const start = Math.floor(Math.random() * order.length);
  return order.slice(start).concat(order.slice(0, start));
}

function waitForImages() {
  // lazy photos far outside the screen have not started loading: don't wait for them
  const imgs = Array.from(document.images).filter(img => {
    const r = img.getBoundingClientRect();
    if (inside && (img.closest('.slide:not(.is-active)') || img.closest('.photo'))) return false; // these fade in on their own
    return img.loading !== 'lazy' || (r.top < innerHeight && r.left < innerWidth);
  });
  return Promise.all(imgs.map(img => {
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    });
  }));
}

function waitForVideos() {
  const vids = Array.from(document.querySelectorAll('video'));
  return Promise.all(vids.map(v => {
    if (v.readyState >= 2) return Promise.resolve(); // HAVE_CURRENT_DATA or better
    return new Promise(resolve => {
      v.addEventListener('loadeddata', resolve, { once: true });
      v.addEventListener('error', resolve, { once: true });
    });
  }));
}

function initReducedMotionVideo() {
  const video = document.querySelector('.works-hero video');
  if (!video) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
    video.removeAttribute('autoplay');
    video.removeAttribute('loop');
  }
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function hidePageLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;
  try { sessionStorage.setItem('movuk-in', '1'); } catch (e) { /* private mode: the star shows on every page */ }
  loader.classList.add('is-hidden');
  setTimeout(() => loader.remove(), 600);
}

// opened from another page of the site (set in the <head> of every page)
const inside = document.documentElement.classList.contains('is-inside');

// photos.json, videos.json and places.json are kept for 10 minutes of the visit,
// so the next page is drawn at once instead of asking for them again
function getData(file) {
  const key = `movuk-${file}`;
  try {
    const kept = JSON.parse(sessionStorage.getItem(key));
    if (kept && Date.now() - kept.at < 600000) return Promise.resolve(kept.data);
  } catch (e) { /* not kept: ask for it */ }
  return fetch(file).then(r => r.json()).then(data => {
    try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data })); } catch (e) { /* full or private: fine */ }
    return data;
  });
}

// bring the other pages and the first photos they show
function warmUp() {
  const pages = new Set([...document.querySelectorAll('.nav-links a, .nav-mark')].map(a => a.pathname));
  pages.delete(location.pathname);
  const light = navigator.connection && navigator.connection.saveData;
  const image = src => new Promise(done => {
    const img = new Image();
    img.onload = img.onerror = done;
    img.src = src;
  });
  return Promise.all([
    ...[...pages].map(p => fetch(p).then(r => r.text())),
    getData('places.json'),
    getData('photos.json').then(d => light ? null : Promise.all(
      d.overview.flatMap(row => row.map(src => (row.length > 1 ? 'small-' : '') + src)).slice(0, 6).map(image))),
    getData('videos.json').then(v => light ? null : Promise.all(v.slice(0, 3).map(videoThumb).concat('works-hero-poster.jpg', 'about-portrait-02.jpg').map(image))),
  ]).catch(() => {});
}

async function start() {
  initNav();
  initWorksMenu(); // before the link motion, so a tap on Works can stay on the page
  initLinkMotion();
  initReducedMotionVideo();

  const tasks = [];

  // Home full-bleed slider — random order each visit
  const heroSlider = document.querySelector('[data-slider="hero"]');
  if (heroSlider) {
    tasks.push(
      getData('photos.json')
        .then(data => initSlider(heroSlider, orderHero(data.hero)))
    );
  }

  // Photography page: index + photos
  const photoPage = document.querySelector('[data-works="photography"]');
  if (photoPage) {
    tasks.push(
      getData('photos.json')
        .then(data => renderPhotoIndex(photoPage, data))
    );
  }

  // Video page: all the films
  const worksVideos = document.querySelector('[data-works="videography"]');
  if (worksVideos) {
    tasks.push(
      getData('videos.json')
        .then(videos => renderFilmRail(worksVideos, videos))
    );
  }

  // One film
  const filmPage = document.querySelector('[data-film]');
  if (filmPage) {
    tasks.push(
      getData('videos.json')
        .then(videos => renderFilmPage(filmPage, videos))
    );
  }

  // About page: places mosaic
  const placesGrid = document.querySelector('[data-places]');
  if (placesGrid) {
    tasks.push(
      getData('places.json')
        .then(places => renderPlaces(placesGrid, places))
    );
  }

  // one part that fails never leaves the page hidden
  const drawn = Promise.all(tasks.map(t => t.catch(() => {}))).then(() => { if (window.movukApply) window.movukApply(); });
  const onScreen = () => Promise.all([waitForImages(), waitForVideos(), document.fonts && document.fonts.ready]);

  if (inside) {
    // from another page of the site: show it as soon as the first screen is there
    const loader = document.getElementById('page-loader');
    if (loader) loader.remove();
    await Promise.race([drawn, wait(8000)]);
    await Promise.race([onScreen(), wait(400)]);
    document.documentElement.classList.add('is-ready');
    return;
  }

  // arriving: the star stays until this page is complete (8 s at most) and the
  // other pages are on their way, so moving between them is quick
  await Promise.race([drawn.then(onScreen).then(() => wait(350)), wait(8000)]);
  await Promise.race([warmUp(), wait(1500)]);
  hidePageLoader();
}

start();
