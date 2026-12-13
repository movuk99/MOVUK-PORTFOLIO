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

// ---- page links: let the grow + underline motion play before leaving ----
function initLinkMotion() {
  const PRESS_MS = 280; // a touch longer than the 0.25s CSS transition
  const pageLinks = document.querySelectorAll('.nav-links a, .hero-links a');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  pageLinks.forEach(a => a.addEventListener('click', (e) => {
    if (calm || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (document.querySelector('a.is-pressed')) return; // already leaving
    a.classList.add('is-pressed');
    setTimeout(() => { window.location.href = a.href; }, PRESS_MS);
  }));

  // coming back with the browser's back button: start clean
  window.addEventListener('pageshow', () => {
    pageLinks.forEach(a => a.classList.remove('is-pressed'));
    const menu = document.querySelector('.nav-links');
    const toggle = document.querySelector('.nav-toggle');
    if (menu) menu.classList.remove('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
}

// ---- lightbox (supports a single image OR a folder slideshow) ----
function buildLightbox() {
  const el = document.createElement('div');
  el.className = 'lightbox';
  el.innerHTML = `
    <button class="lightbox-close" aria-label="Close">✕</button>
    <div class="lightbox-frame">
      <button class="lightbox-arrow prev" aria-label="Previous photo" style="display:none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <span class="lightbox-analog" style="display:none">Analog picture</span>
      <img src="" alt="">
      <button class="lightbox-arrow next" aria-label="Next photo" style="display:none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>
    <figcaption></figcaption>
    <div class="lightbox-dots"></div>
  `;
  document.body.appendChild(el);

  const img = el.querySelector('img');
  const caption = el.querySelector('figcaption');
  const closeBtn = el.querySelector('.lightbox-close');
  const prevBtn = el.querySelector('.lightbox-arrow.prev');
  const nextBtn = el.querySelector('.lightbox-arrow.next');
  const analogTag = el.querySelector('.lightbox-analog');
  const dotsEl = el.querySelector('.lightbox-dots');

  let photos = [];
  let idx = 0;
  let label = '';

  function render() {
    const p = photos[idx];
    img.src = p.src;
    img.alt = p.alt || '';
    caption.textContent = label ? `${label} — ${p.alt || ''}` : (p.alt || '');
    analogTag.style.display = p.analog ? '' : 'none';
    dotsEl.querySelectorAll('span').forEach((d, di) => d.classList.toggle('is-active', di === idx));
  }
  function show(i) {
    idx = (i + photos.length) % photos.length;
    render();
  }

  // open(photosArray, startIndex, label)
  function open(photosArray, startIndex, categoryLabel) {
    photos = photosArray;
    idx = startIndex || 0;
    label = categoryLabel || '';

    const multi = photos.length > 1;
    prevBtn.style.display = multi ? '' : 'none';
    nextBtn.style.display = multi ? '' : 'none';
    dotsEl.style.display = multi ? '' : 'none';
    dotsEl.innerHTML = '';
    if (multi) {
      photos.forEach(() => dotsEl.appendChild(document.createElement('span')));
    }

    render();
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    el.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(idx - 1));
  nextBtn.addEventListener('click', () => show(idx + 1));
  el.addEventListener('click', (e) => { if (e.target === el) close(); });
  document.addEventListener('keydown', (e) => {
    if (!el.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  return { open };
}

// ---- render a grid of folders (one grid-cell per folder = one mini-gallery) ----
// folder: { title, photos: [{src, alt, analog}, ...] }  -- photos[0] is the cover/portada
// OR a link-out cell: { title, link: "https://...", photos: [{src, alt}] } -- opens the link instead of the lightbox
function renderFolderGrid(container, folders, lightbox, categoryLabel) {
  folders.forEach(folder => {
    if (folder.link) {
      const cell = document.createElement('a');
      cell.className = 'grid-cell grid-cell-link';
      cell.href = folder.link;
      cell.target = '_blank';
      cell.rel = 'noopener';

      const imgEl = document.createElement('img');
      imgEl.src = folder.photos[0].src;
      imgEl.alt = folder.photos[0].alt || folder.title || '';
      imgEl.loading = 'lazy';
      cell.appendChild(imgEl);

      const titleEl = document.createElement('span');
      titleEl.className = 'cell-title';
      titleEl.textContent = folder.title || '';
      cell.appendChild(titleEl);

      const iconEl = document.createElement('span');
      iconEl.className = 'cell-link-icon';
      iconEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>';
      cell.appendChild(iconEl);

      container.appendChild(cell);
      return;
    }

    const cell = document.createElement('div');
    cell.className = 'grid-cell';

    if (!folder.photos || folder.photos.length === 0) {
      cell.classList.add('is-empty');
      container.appendChild(cell);
      return;
    }

    const cover = folder.photos[0];
    const imgEl = document.createElement('img');
    imgEl.src = cover.src;
    imgEl.alt = cover.alt || folder.title || '';
    imgEl.loading = 'lazy';
    cell.appendChild(imgEl);

    const titleEl = document.createElement('span');
    titleEl.className = 'cell-title';
    titleEl.textContent = folder.title || '';
    cell.appendChild(titleEl);

    if (folder.photos.length > 1) {
      const countEl = document.createElement('span');
      countEl.className = 'cell-count';
      countEl.textContent = String(folder.photos.length).padStart(2, '0');
      cell.appendChild(countEl);
    }

    cell.addEventListener('click', () => {
      lightbox.open(folder.photos, 0, categoryLabel ? `${categoryLabel} — ${folder.title}` : folder.title);
    });

    container.appendChild(cell);
  });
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
        <a class="film-back" href="works.html">← All works</a>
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
    slide.innerHTML = `<img src="${p.src}" alt="${p.alt || ''}" loading="${i === 0 ? 'eager' : 'lazy'}">`;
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

  // phones: swipe left/right instead of the (hidden) arrows
  let touchX = null, touchY = null;
  container.addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  container.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = touchY = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
  }, { passive: true });

  resetTimer(AUTO_MS);
}

// ---- render the "Places I've worked at" hover mosaic ----
// ---- places strip: horizontal, infinitely-looping (native 2-finger / touch scroll) ----
function renderPlaces(container, places) {
  if (!places.length) return;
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
  const imgs = Array.from(document.images);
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
  loader.classList.add('is-hidden');
  setTimeout(() => loader.remove(), 600);
}

document.addEventListener('DOMContentLoaded', async () => {
  initNav();
  initLinkMotion();
  initReducedMotionVideo();
  const lightbox = buildLightbox();

  const tasks = [];

  // Home full-bleed slider — random order each visit
  const heroSlider = document.querySelector('[data-slider="hero"]');
  if (heroSlider) {
    tasks.push(
      fetch('photos.json')
        .then(r => r.json())
        .then(data => initSlider(heroSlider, orderHero(data.hero)))
    );
  }

  // Works page: photography categories + films
  const worksPhotos = document.querySelector('[data-works="photography"]');
  const worksVideos = document.querySelector('[data-works="videography"]');
  if (worksPhotos) {
    tasks.push(
      fetch('photos.json')
        .then(r => r.json())
        .then(data => {
          data.categories.forEach((cat, i) => {
            const header = document.createElement('div');
            header.className = 'cat-header';
            header.innerHTML = `
              <span class="cat-index">${String(i + 1).padStart(2, '0')} / ${String(data.categories.length).padStart(2, '0')}</span>
              <h2>${cat.name}</h2>
              <span class="rule"></span>
            `;
            worksPhotos.appendChild(header);

            const grid = document.createElement('div');
            grid.className = 'gallery';
            worksPhotos.appendChild(grid);
            renderFolderGrid(grid, cat.folders, lightbox, cat.name);
          });
        })
    );
  }
  if (worksVideos) {
    tasks.push(
      fetch('videos.json')
        .then(r => r.json())
        .then(videos => renderFilmRail(worksVideos, videos))
    );
  }

  // Video page: one film
  const filmPage = document.querySelector('[data-film]');
  if (filmPage) {
    tasks.push(
      fetch('videos.json')
        .then(r => r.json())
        .then(videos => renderFilmPage(filmPage, videos))
    );
  }

  // About page: places mosaic
  const placesGrid = document.querySelector('[data-places]');
  if (placesGrid) {
    tasks.push(
      fetch('places.json')
        .then(r => r.json())
        .then(places => renderPlaces(placesGrid, places))
    );
  }

  // Wait for all dynamic content to render, then for every image (static +
  // dynamic) and web fonts to finish, with a safety timeout so a slow
  // network never leaves the loader stuck forever.
  const readyPromise = Promise.all(tasks)
    .then(() => Promise.all([waitForImages(), waitForVideos()]))
    .then(() => (document.fonts && document.fonts.ready ? document.fonts.ready : null))
    .then(() => wait(350)); // small floor so the loader never just flashes

  await Promise.race([readyPromise, wait(8000)]);
  hidePageLoader();
});
