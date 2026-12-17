import { isMuted, setMuted, onAudioGesture } from '../sound.js';
import { stations } from './stations.js';
import layout from './radio.html?raw';
import './fonts.css';

export function mountRadio(root, goHome) {
  root.innerHTML = layout;
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (q) => root.querySelector(q),
    meter = $('#meter'),
    prev = $('#prev'),
    next = $('#next'),
    homeBtn = $('#homeBtn'),
    dialog = $('dialog'),
    speaker = $('#sound'),
    title = $('.sport-name'),
    dial = $('#tuner'),
    strip = $('.scale'),
    keys = $('#presets');
  let selected = 0,
    audio = null,
    on = false;
  for (let i = 0; i < 14; i++)
    $('.waves').insertAdjacentHTML(
      'beforeend',
      '<ellipse cx="700" cy="410" rx="' +
        (420 + i * 20) +
        '" ry="' +
        (72 + i * 25) +
        '" transform="rotate(-12,700,410)"/>',
    );
  for (let i = 0; i < 15; i++)
    meter.insertAdjacentHTML(
      'beforeend',
      '<i style="--h:' +
        (95 - 8 * Math.abs(i - 7) - (i % 3) * 13) +
        '%;--d:-' +
        i * 0.43 +
        's"></i>',
    );
  function tone(at, hz, end, length, vol, type = 'sine') {
    const node = audio.createOscillator(),
      g = audio.createGain();
    node.type = type;
    node.frequency.setValueAtTime(hz, at);
    node.frequency.exponentialRampToValueAtTime(end, at + length);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    node.connect(g).connect(audio.destination);
    node.start(at);
    node.stop(at + length);
  }
  function jingle() {
    if (!on) return;
    const t = audio.currentTime;
    const freq = [330, 392, 440, 494, 523, 587, 660, 740, 784][selected];
    tone(t, 1700, 230, 0.04, 0.1, 'triangle');
    tone(t + 0.05, 180, 45, 0.29, 0.34);
    [1, 1.5, 2].forEach((r, i) =>
      tone(t + 0.1 + i * 0.094, freq * r, freq * r, 0.32, 0.066, 'triangle'),
    );
    if (selected === 2)
      [0, 0.23, 0.4].forEach((v, i) =>
        tone(t + 0.42 + v, 185, 72, 0.18, 0.18 / (i + 1)),
      );
    if (selected === 0) {
      tone(t + 0.42, 740, 187, 0.087, 0.14, 'triangle');
      tone(t + 0.43, 280, 92, 0.15, 0.18);
    }
  }
  const gestures = new AbortController();
  function resume() {
    if (on && audio?.state === 'suspended') audio.resume().catch(() => {});
  }
  function updateSound() {
    on = !isMuted();
    if (on) {
      try {
        audio ??= new AudioContext();
      } catch {
        speaker.disabled = true;
        on = false;
        return;
      }
      resume();
    } else {
      audio?.close();
      audio = null;
    }
    speaker.setAttribute('aria-pressed', on);
    speaker.setAttribute('aria-label', on ? 'Mute sound' : 'Enable sound');
    $('#audioIcon').setAttribute(
      'd',
      on ? 'M17 8Q21 12 17 16 M20 5Q26 12 20 19' : 'M17 9L23 15M23 9L17 15',
    );
    jingle();
  }
  speaker.onclick = () => {
    setMuted(on);
    updateSound();
  };
  onAudioGesture(speaker, resume, gestures.signal);
  updateSound();
  function tune(n, silent = false) {
    const i = (n + 9) % 9,
      dir = n > selected ? 1 : -1;
    selected = i;
    const name = stations[i].title;
    title.textContent = name;
    title.style.letterSpacing = name.length > 9 ? '-.015em' : '';
    title.style.fontSize = '';
    const avail =
      $('.display').clientWidth -
      $('#meter').offsetWidth -
      $('.box').clientWidth * 0.015;
    if (title.scrollWidth > avail)
      title.style.fontSize =
        (parseFloat(getComputedStyle(title).fontSize) * avail) /
          title.scrollWidth +
        'px';
    $('#freq').textContent = 'STATION 0' + (i + 1) + ' / 09';
    $('#needle').style.left = i * 12.5 + '%';
    dial.firstElementChild.style.transform = 'rotate(' + (i - 4) * 33 + 'deg)';
    dial.setAttribute('aria-valuenow', i + 1);
    dial.setAttribute('aria-valuetext', name);
    [...keys.children].forEach((b, j) =>
      b.setAttribute('aria-current', j === i),
    );
    if (silent) return;
    jingle();
    if (!rm.matches) {
      title.animate(
        [
          { transform: 'translateY(' + dir * 96 + '%)', opacity: 0.25 },
          { transform: 'translateY(-4%)', offset: 0.7 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 345, easing: 'ease-out' },
      );
      $('.glass').animate(
        [
          { filter: 'brightness(1.4)' },
          { filter: 'brightness(.84)' },
          { filter: 'brightness(1)' },
        ],
        { duration: 305 },
      );
      $('.badge').animate([{ scale: 1 }, { scale: 1.06 }, { scale: 1 }], {
        duration: 230,
      });
    }
  }
  stations.forEach((g, i) => {
    const b = document.createElement('button');
    const number = document.createElement('b');
    number.textContent = '0' + (i + 1);
    b.append(number, g.title);
    b.onclick = () => tune(i);
    keys.append(b);
    strip.insertAdjacentHTML('beforeend', '<span>0' + (i + 1) + '</span>');
  });
  function fromScale(e) {
    const r = strip.getBoundingClientRect();
    const n = Math.max(
      0,
      Math.min(8, Math.round(((e.clientX - r.left) * 8) / r.width)),
    );
    if (n !== selected) tune(n);
  }
  strip.onpointerdown = (e) => {
    strip.setPointerCapture(e.pointerId);
    fromScale(e);
  };
  strip.onpointermove = (e) => {
    if (strip.hasPointerCapture(e.pointerId)) fromScale(e);
  };
  let last = 0,
    travel = 0,
    change = false;
  function angle(e) {
    const r = dial.getBoundingClientRect();
    return (
      (Math.atan2(
        e.clientY - r.top - r.height / 2,
        e.clientX - r.left - r.width / 2,
      ) *
        180) /
      Math.PI
    );
  }
  dial.onpointerdown = (e) => {
    dial.setPointerCapture(e.pointerId);
    last = angle(e);
    travel = 0;
    change = false;
  };
  dial.onpointermove = (e) => {
    if (!dial.hasPointerCapture(e.pointerId)) return;
    const a = angle(e);
    travel += ((a - last + 540) % 360) - 180;
    last = a;
    if (Math.abs(travel) > 26) {
      tune(selected + Math.sign(travel));
      travel = 0;
      change = true;
    }
  };
  dial.onpointerup = () => {
    if (!change) tune(selected + 1);
  };
  prev.onclick = () => tune(selected - 1);
  next.onclick = () => tune(selected + 1);
  function handleKeys(e) {
    if (dialog.open || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented)
      return;
    if (root.activeElement === dial && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      tune(e.key === 'Home' ? 0 : 8);
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      prev.click();
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      next.click();
    }
    if (/^[1-9]$/.test(e.key)) tune(+e.key - 1);
  }

  window.addEventListener('keydown', handleKeys);
  $('#event').onclick = () => {
    const game = stations[selected];
    $('#serial').textContent = 'VJIT / SPORTS   •   0' + (selected + 1);
    $('#event-title').textContent = game.title;
    $('dialog p').textContent = game.description;
    const registration = $('#registration');
    if (game.registrationWhatsapp) {
      const link = document.createElement('a');
      link.href = game.registrationWhatsapp;
      link.textContent = 'Register on WhatsApp';
      link.target = '_blank';
      link.rel = 'noreferrer';
      registration.replaceChildren(link);
    } else registration.textContent = 'REGISTRATION OPENS SOON';
    const time = [game.startTime, game.endTime].filter(Boolean).join(' – ');
    const contacts = game.coordinators.map((c) =>
      [c.name, c.phone].filter(Boolean).join(' '),
    );
    const facts = [
      time,
      game.venue,
      ...contacts,
      game.contactPhone,
      game.contactEmail,
    ].filter(Boolean);
    $('#facts').textContent =
      facts.join(' • ') ||
      'Time, venue and coordinator details will be announced here.';
    const photos = $('details');
    photos.open = false;
    photos.hidden = !game.images.length;
    $('summary').textContent = game.title + ' photos';
    $('.photos').replaceChildren(
      ...game.images.map(({ src, alt }) =>
        Object.assign(new Image(), { loading: 'lazy', src, alt }),
      ),
    );
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  $('#closeBtn').onclick = () => dialog.close();
  homeBtn.onclick = () => goHome(homeBtn);
  const resize = new ResizeObserver(() => tune(selected, true));
  resize.observe($('.box'));
  tune(0, true);
  document.fonts.ready.then(() => {
    if (title.isConnected) tune(selected, true);
  });
  return () => {
    window.removeEventListener('keydown', handleKeys);
    gestures.abort();
    resize.disconnect();
    if (dialog.open) dialog.close();
    audio?.close();
    root.replaceChildren();
  };
}
