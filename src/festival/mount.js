import { isMuted, setMuted, onAudioGesture } from '../sound.js';
import layout from './layout.html?raw';
import './fonts.css';
import { board, act, split } from './board';
export function mountFestival(root, playIntro, openCategory, section) {
  root.innerHTML = layout;
  let timeout, ticker;
  const controller = new AbortController();
  const { signal } = controller;
  const $ = (q) => root.querySelector(q),
    canvas = $('canvas'),
    ctx = canvas.getContext('2d'),
    controls = $('#controls'),
    video = $('video');
  const art = {};
  let W,
    H,
    scale,
    state = {},
    focusKey = '',
    opening = 0,
    frame,
    ready = false,
    home = false,
    enter = 0,
    splitFrame;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  function paint(now = performance.now()) {
    if (signal.aborted || !ready || !home) return;
    cancelAnimationFrame(frame);
    const dt = (now - enter) / 1000,
      elapsed = (now - opening) / 1000;
    const boxes = board(ctx, W, H, art, state, dt, elapsed, focusKey);
    if (splitFrame && dt < 0.82) split(ctx, W, H, splitFrame, dt);
    if (dt < 1.1 || elapsed < 0.34) {
      frame = requestAnimationFrame(paint);
      return;
    }
    splitFrame = null;
    if (controls.childElementCount) return;
    $('#now').textContent = state.page || 'Festival home';
    controls.setAttribute('aria-label', state.page || 'Festival home');
    for (const b of boxes) {
      const node = document.createElement('button');
      node.type = 'button';
      node.setAttribute('aria-label', b.name);
      node.dataset.key = b.id;
      Object.assign(node.style, {
        left: b.x * scale + 'px',
        top: b.y * scale + 'px',
        width: b.w * scale + 'px',
        height: b.h * scale + 'px',
      });
      node.onpointerenter = (e) => {
        if (e.pointerType === 'mouse') {
          focusKey = b.id;
          paint();
        }
      };
      node.onpointerleave = () => {
        if (focusKey) {
          focusKey = '';
          paint();
        }
      };
      node.onclick = () => navigate(b.id);
      controls.append(node);
    }
    if (state.page) controls.firstChild?.focus({ preventScroll: true });
  }
  function navigate(key) {
    if (key === 'sports' || key === 'cultural') {
      openCategory(key);
      return;
    }
    if (['gallery', 'about', 'contact', 'faqs'].includes(key)) {
      if (state.page) navigate('close');
      root
        .getElementById(key)
        .scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
      return;
    }
    if (key === 'sponsors') {
      if (state.page) navigate('close');
      goPast();
      return;
    }
    state = act(state, key);
    focusKey = '';
    controls.replaceChildren();
    opening = performance.now() - (reduced.matches ? 2000 : 0);
    paint();
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const density = Math.min(2, devicePixelRatio, 2160 / Math.max(w, h));
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    scale = Math.min(w / 320, Math.max(0.9, Math.min(w / 1280, h / 720, 1.35)));
    if (w < h) scale = Math.max(0.82, Math.min(w / 390, h / 705, 1.6));
    W = w / scale;
    H = h / scale;
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    controls.replaceChildren();
    paint();
  }
  function show(playTear = false) {
    if (signal.aborted || home) return;
    home = true;
    for (const id of ['story', 'endpage'])
      root.getElementById(id)?.removeAttribute('hidden');
    root.getElementById('past')?.removeAttribute('hidden');
    if (playTear && video.readyState >= 2) {
      splitFrame = document.createElement('canvas');
      splitFrame.width = canvas.width;
      splitFrame.height = canvas.height;
      const w = video.videoWidth,
        h = video.videoHeight,
        zoom = Math.max(canvas.width / w, canvas.height / h);
      splitFrame
        .getContext('2d')
        .drawImage(
          video,
          (canvas.width - w * zoom) / 2,
          (canvas.height - h * zoom) / 2,
          w * zoom,
          h * zoom,
        );
    }
    video.pause();
    video.hidden = true;
    $('nav').hidden = true;
    enter = performance.now() - (playTear ? 0 : 2000);
    paint();
  }
  window.addEventListener('resize', resize, { signal });
  root.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape') {
        if (!home) show();
        else if (state.page) navigate('close');
      }
    },
    { signal },
  );
  $('#skip').onclick = () => show();
  const soundButton = $('#audio');
  function updateSound(muted = isMuted()) {
    video.muted = muted;
    soundButton.textContent = video.muted ? 'Unmute' : 'Mute';
  }
  soundButton.onclick = () => {
    // Autoplay can mute playback without changing the saved preference.
    setMuted(!video.muted);
    updateSound();
  };
  updateSound();
  onAudioGesture(soundButton, () => {
    if (!home && video.muted && !isMuted()) updateSound();
  }, signal);
  video.onended = () => show(true);
  video.onerror = () => show();
  resize();
  const paths = {
    sports: '/festival/sports.webp',
    cultural: '/festival/cultural.webp',
    auto: '/festival/auto.webp',
    minar: '/festival/minar.webp',
    vjit: '/festival/vjit.webp',
    paper: '/festival/paper.webp',
    word: '/festival/word.webp',
  };
  Promise.all([
    document.fonts.load('22px Anton'),
    document.fonts.load('14px mono'),
    ...Object.entries(paths).map(async ([key, path]) => {
      const img = new Image();
      img.src = path;
      await img.decode();
      art[key] = img;
    }),
  ])
    .then(() => {
      if (!signal.aborted) {
        ready = true;
        paint();
      }
    })
    .catch(() => {
      $('main').textContent =
        'Unable to load the festival artwork. Please reload.';
    });
  if (!playIntro || reduced.matches) show();
  else {
    video.src =
      innerWidth < innerHeight ? '/festival/phone.mp4' : '/festival/laptop.mp4';
    video.play().catch((error) => {
      if (signal.aborted || home) return;
      if (error.name !== 'NotAllowedError') return show();
      // Keep the film moving until a gesture permits audible playback.
      updateSound(true);
      video.play().catch(() => show());
    });
    timeout = setTimeout(() => show(), 12500);
  }
  const photos = [
    '/festival/gallery/01.webp',
    '/festival/gallery/02.webp',
    '/festival/gallery/03.webp',
    '/festival/gallery/04.webp',
    '/festival/gallery/05.webp',
    '/festival/gallery/06.webp',
    '/festival/gallery/07.webp',
    '/festival/gallery/08.webp',
    '/festival/gallery/09.webp',
    '/festival/gallery/10.webp',
    '/festival/gallery/11.webp',
    '/festival/gallery/12.webp',
    '/festival/gallery/13.webp',
    '/festival/gallery/14.webp',
    '/festival/gallery/15.webp',
    '/festival/gallery/16.webp',
    '/festival/gallery/17.webp',
    '/festival/gallery/18.webp',
    '/festival/gallery/19.webp',
    '/festival/gallery/20.webp',
    '/festival/gallery/21.webp',
    '/festival/gallery/22.webp',
  ];
  const descriptions = [
    'Students holding UDHBHAV letters',
    'Basketball shot at the hoop',
    'Volleyball players jumping at the net',
    'Classical dancer in red and gold',
    'Guitarist singing onstage',
    'Kabaddi players on the court',
    'Basketball players contesting possession',
    'Outdoor band performing under colourful streamers',
    'Crowd beneath the festival canopy',
    'Batter facing the bowler',
    'Two batters on the pitch',
    'Guests gathered onstage',
    'Singers and musicians on a purple stage',
    'Team in white jerseys',
    'Players lined up on the court',
    'Students dancing outdoors',
    'Award presentation',
    'Players greeting guests',
    'Group photograph at centre court',
    'Speakers at the festival podium',
    'Group portrait indoors',
    'Cricket teams on the field',
  ];
  const lines = $('.lines'),
    bigPhoto = $('#big');
  let photoIndex = 0;
  function selectPhoto(i) {
    photoIndex = (i + photos.length) % photos.length;
    const img = $('#big img');
    img.src = photos[photoIndex];
    img.alt = descriptions[photoIndex];
  }
  root.querySelectorAll('.lane').forEach((lane, row) => {
    const frames = document.createElement('div');
    frames.className = 'frames';
    const indexes = photos.map((_, i) => i).filter((i) => i % 2 === row);
    if (row) indexes.unshift(...indexes.splice(-4));
    if (!indexes.length) indexes.push(0);
    const count = Math.ceil(6 / indexes.length) * indexes.length;
    for (let j = 0; j < count; j++) {
      const i = indexes[j % indexes.length],
        btn = document.createElement('button'),
        img = new Image();
      img.src = photos[i];
      img.alt = descriptions[i];
      img.loading = 'lazy';
      btn.className = 'shot';
      if (i === 20) {
        btn.style.width = 'clamp(94px,10.85vw,212px)';
        btn.style.aspectRatio = '0.75';
      }
      btn.append(img);
      if (j >= indexes.length) btn.tabIndex = -1;
      frames.append(btn);
    }
    const clone = frames.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    for (const btn of clone.children) btn.tabIndex = -1;
    lane.append(frames, clone);
    lane.style.setProperty('--time', count * 3.8 + 's');
    lane.querySelectorAll('.shot').forEach(
      (btn, j) =>
        (btn.onclick = () => {
          selectPhoto(indexes[j % indexes.length]);
          bigPhoto.showModal();
        }),
    );
  });
  function freezeGallery(v) {
    lines.classList.toggle('hold', v);
    $('#freeze').textContent = v ? 'Play' : 'Pause';
  }
  freezeGallery(reduced.matches);
  $('#freeze').onclick = () => freezeGallery(!lines.classList.contains('hold'));
  $('#dismiss').onclick = () => bigPhoto.close();
  $('#prevPhoto').onclick = () => selectPhoto(photoIndex - 1);
  $('#nextPhoto').onclick = () => selectPhoto(photoIndex + 1);
  bigPhoto.onkeydown = (e) => {
    if (e.key === 'ArrowLeft') selectPhoto(photoIndex - 1);
    if (e.key === 'ArrowRight') selectPhoto(photoIndex + 1);
  };
  $('#story').hidden = !home;
  const groups = [
    'Patron',
    'Backers',
    'Promoters',
    'Supporters',
    'Media Partner',
    'Creative Partner',
  ];
  const names = [
    'Canara Bank',
    'Ramco Supercrete',
    'Shree TMT Xtra 550',
    'CCC',
    'Talentio',
    'Texas Review',
    'Smart Interviews',
    'Dream Ambassadors',
    'Backstage Pass',
    'Instacks',
    'EduCADD',
    'CreateX',
    'NextWave',
    'Techlearn Solutions',
    'LVS',
    'ACE Engineering Academy',
    'Vivek Info',
    'Break Time Canteen',
    'One Stop Restaurant',
    'CodeTantra',
    'Srikara Hospitals',
    'Organo',
    'KS Bakers',
    'UltraTech Cement',
    'iDream Media',
  ];
  const logos = [
    '/festival/previous/01.png',
    '/festival/previous/02.png',
    '/festival/previous/03.png',
    '/festival/previous/04.png',
    '/festival/previous/05.png',
    '/festival/previous/06.png',
    '/festival/previous/07.png',
    '/festival/previous/08.png',
    null,
    null,
    null,
    null,
    null,
    null,
    '/festival/previous/09.png',
    '/festival/previous/10.png',
    '/festival/previous/11.png',
    '/festival/previous/13.png',
    '/festival/previous/14.png',
    '/festival/previous/15.png',
    '/festival/previous/16.png',
    '/festival/previous/17.png',
    '/festival/previous/18.png',
    '/festival/previous/19.png',
    '/festival/previous/20.png',
  ];
  const entries = names.map((name, i) => ({
    name,
    i,
    src: logos[i],
    g: [1, 3, 8, 24, 25].findIndex((n) => i < n),
  }));
  const pastPanel = $('#past'),
    win = $('#past .window'),
    track = $('#past .track'),
    motionBtn = $('#motion');
  function goPast() {
    pastPanel.scrollIntoView({
      behavior: reduced.matches ? 'instant' : 'smooth',
    });
    motionBtn.focus({ preventScroll: true });
  }
  $('#pBack').onclick = () => {
    scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
    controls
      .querySelector('[data-key=sponsors]')
      ?.focus({ preventScroll: true });
  };
  function renderPins() {
    const set = document.createElement('div');
    set.className = 'set';
    for (const { name, src, i, g } of entries) {
      if (!src) continue;
      const el = document.createElement('div');
      el.className = 'brand';
      el.title = groups[g] + ' · ' + name;
      const img = new Image();
      img.src = src;
      img.alt = name;
      el.append(img);
      set.append(el);
    }
    motionBtn.hidden = win.hidden = !set.childElementCount;
    const copy = set.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.replaceChildren(set, copy);
  }
  let paused = reduced.matches,
    over = false,
    visible = false,
    last = 0,
    pos = 0;
  function pause(value) {
    paused = value;
    motionBtn.textContent = paused ? 'Play' : 'II Pause';
  }
  function tick(t) {
    if (!paused && !over && visible && track.scrollWidth) {
      pos =
        (pos + Math.min(50, t - last) * (innerWidth < 700 ? 0.067 : 0.128)) %
        (track.scrollWidth / 2);
      win.scrollLeft = pos;
    }
    last = t;
    ticker = requestAnimationFrame(tick);
  }
  motionBtn.onclick = () => {
    pos = win.scrollLeft;
    pause(!paused);
  };
  win.onmouseenter = () => (over = true);
  win.onmouseleave = () => (over = false);
  win.onpointerdown = win.onkeydown = () => pause(true);
  const observer = new IntersectionObserver(
    ([r]) => (visible = r.isIntersecting),
  );
  observer.observe(win);
  reduced.addEventListener(
    'change',
    () => {
      pause(reduced.matches);
      freezeGallery(reduced.matches);
    },
    { signal },
  );
  renderPins();
  pause(paused);
  ticker = requestAnimationFrame(tick);
  pastPanel.hidden = !home;

  $('#endpage').hidden = !home;
  $('#toTop').onclick = () => window.scrollTo(0, 0);
  if (section)
    requestAnimationFrame(() => {
      if (!signal.aborted) root.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
    });
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(ticker);
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    video.onended = video.onerror = null;
    video.pause();
    root.replaceChildren();
  };
}
