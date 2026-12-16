export function board(c, W, H, art, state, time, open = 2, hover = '') {
  const ink = '#111f20',
    teal = '#164b40',
    ivory = '#f2e3c7',
    saffron = '#ef5924',
    pink = '#cf2467',
    gold = '#e9b82f',
    blue = '#243c89';
  const unit = Math.max(0.68, Math.min(W / 390, H / 735, 1.28)),
    mobile = W / H < 0.94;
  const margin = Math.max(16, Math.min(W * 0.055, H * 0.09)),
    top = 72 * unit,
    bottom = 64 * unit;
  const buttons = [],
    pi = Math.PI;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const phase = (s, d) => 1 - (1 - clamp((time - s) / d)) ** 4;
  function group(x, y, s, r, fn) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, s);
    fn();
    c.restore();
  }
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function shape(pts, color, stroke, l = 1) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = l;
      c.stroke();
    }
  }
  function txt(
    str,
    x,
    y,
    size,
    color,
    align = 'left',
    font = 'mono',
    width = W,
  ) {
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.font = size + 'px ' + font;
    c.fillStyle = color;
    c.fillText(str, x, y, width);
  }
  function star(x, y, r, color) {
    group(x, y, 1, 0.16, () => {
      for (let i = 0; i < 6; i++) {
        rect(-r, -r * 0.115, 2 * r, r * 0.23, color);
        c.rotate(pi / 6);
      }
    });
  }
  function arrow(x, y, k, color, r = 0) {
    group(x, y, k, r, () => {
      shape(
        [
          [-8, 8],
          [8, -8],
          [-6, -8],
        ],
        null,
        color,
        2.2,
      );
      shape(
        [
          [8, -8],
          [8, 6],
        ],
        null,
        color,
        2.2,
      );
    });
  }
  function tear(y, col) {
    const line = [[0, H]];
    for (let j = 0; j <= W + 4; j += 4)
      line.push([
        j,
        y +
          Math.sin(j * 0.81) * 2 +
          Math.cos(j * 0.14) * 1.4 +
          Math.sin(j * 0.044) * 2,
      ]);
    shape([...line, [W, H]], col);
  }
  function hit(id, name, x, y, w, h) {
    buttons.push({ id, name, x, y, w, h });
  }
  function texture(x, y, w, h) {
    c.save();
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.34;
    c.drawImage(art.paper, x, y, w, h);
    c.restore();
  }
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  rect(0, 0, W, H, ivory);
  texture(0, 0, W, H);
  const inner = H - top - bottom,
    mid = W / 2;
  const drawSpace = Math.max(60, unit * 80);
  const band = mobile ? Math.min(112 * unit, inner * 0.153) : 0;
  const tw = Math.min(
    (W - 2 * margin) / (mobile ? 1 : 2.075),
    (inner - drawSpace - band) / (mobile ? 1.47 : 1.055),
    680,
  );
  const th = (tw * 650) / 1450,
    logo = tw * (mobile ? 1 : 1.09);
  const spare =
    inner - band - drawSpace - (mobile ? 2.13 : 1) * th - logo * 0.42;
  const offset = top + band + spare * 0.42;
  const ty = offset + logo * 0.42 + spare * 0.58 + th * 0.5;
  const ly = offset + logo * 0.19;
  // signage
  group(0, -top * (1 - phase(0.2, 0.57)), 1, 0, () => {
    const y = top * 0.5;
    const compact = W < 540;
    const logoWidth = Math.min(W * (compact ? 0.45 : 0.34), top * 2.42);
    c.save();
    c.globalCompositeOperation = 'multiply';
    c.drawImage(
      art.vjit,
      margin - logoWidth * 0.05,
      y - logoWidth * 0.1775,
      logoWidth,
      logoWidth * 0.355,
    );
    c.restore();
    hit(
      'about',
      'Vidya Jyothi Institute of Technology — About',
      margin,
      y - top * 0.43,
      logoWidth * 0.95,
      top * 0.86,
    );
    if (W > 810)
      txt('DESI ROOTS. REBEL SOULS.', mid, y, 13 * unit, teal, 'center');
    const mx = W - margin - (compact ? 38 : 80) * unit,
      sx = mx - (compact ? 102 : 119) * unit;
    txt(
      'SCHEDULE',
      sx + 41 * unit,
      y,
      (compact ? 13 : 14) * unit,
      hover === 'schedule' ? pink : ink,
      'center',
    );
    arrow(sx + 86 * unit, y, 0.58 * unit, ink);
    if (!compact)
      txt('MENU', mx + 12 * unit, y, 14 * unit, hover === 'menu' ? pink : ink);
    for (let j of [-1, 0, 1])
      rect(W - margin - 24 * unit, y + j * 6 * unit, 24 * unit, 2 * unit, ink);
    rect(margin, top - 2, W - 2 * margin, 1.5, ink);
    hit('schedule', 'Schedule', sx, y - 23 * unit, 100 * unit, 46 * unit);
    hit(
      'menu',
      'Menu',
      mx,
      y - 23 * unit,
      (compact ? 48 : 85) * unit,
      46 * unit,
    );
  });

  const sideSpace = (W - logo) / 2;
  const stamp = mobile
    ? Math.min(W * 0.226, band * 0.93)
    : Math.min(sideSpace * 0.69, logo * 0.445);
  const entry = phase(0.19, 0.64);
  if (entry > 0) {
    for (const side of [-1, 1]) {
      const x = mobile
        ? mid + side * W * 0.332
        : mid + side * (logo * 0.5 + sideSpace * 0.455);
      const y = mobile ? top + band * 0.7 : ly + logo * 0.055;
      group(
        x + side * stamp * (1 - entry),
        y,
        stamp * entry,
        side * 0.043,
        () => {
          c.globalAlpha = entry;
          c.drawImage(side < 0 ? art.minar : art.auto, -0.5, -0.411, 1, 0.822);
        },
      );
      {
        const draw = phase(0.23, 0.62),
          span = mobile
            ? Math.min(W * 0.29, band * 1.24)
            : Math.min(sideSpace * 0.97, 330),
          sag = mobile ? band * 0.126 : Math.min(40, logo * 0.074);
        group(side < 0 ? 0 : W, top, 1, 0, () => {
          c.scale(-side, draw);
          const line = (x) => -2 + sag * (1 - x * x);
          shape(
            Array.from({ length: 32 }, (_, n) => [
              (span * n) / 31,
              line(n / 31),
            ]),
            null,
            ink,
            1.45,
          );
          const n = mobile ? 7 : Math.max(5, Math.round(span / 38));
          for (let j = 0; j < n; j++) {
            const a = (j + 0.1) / n,
              b = (j + 0.86) / n;
            shape(
              [
                [span * a, line(a)],
                [span * b, line(b)],
                [
                  (span * (a + b)) / 2 + 3,
                  line((a + b) / 2) + (span / n) * (mobile ? 0.86 : 0.83),
                ],
              ],
              [saffron, pink, teal, gold, blue][(j + (side < 0 ? 0 : 2)) % 5],
            );
          }
        });
        if (mobile) continue;
        star(
          x - side * stamp * 0.61,
          y - 0.038 * stamp,
          stamp * 0.046,
          side < 0 ? pink : blue,
        );
        star(x - side * stamp * 0.55, y - 0.14 * stamp, stamp * 0.022, saffron);
      }
    }
    if (mobile) {
      c.globalAlpha = entry;
      txt('02 DAYS', mid, top + band * 0.46, 14 * unit, teal, 'center');
      txt(
        '23 EVENTS',
        mid,
        top + band * 0.46 + 19 * unit,
        14 * unit,
        teal,
        'center',
      );
      for (const sign of [-1, 1])
        star(mid + sign * 56 * unit, top + band * 0.56, 5 * unit, pink);
      c.globalAlpha = 1;
    }
  }
  const rise = phase(0.07, 0.59);
  if (rise > 0)
    group(
      mid,
      ly - 28 * (1 - rise),
      logo * (0.8 + 0.2 * rise),
      -0.03 * (1 - rise),
      () => {
        c.globalAlpha = rise;
        c.drawImage(art.word, -0.5, -0.188, 0.999, 0.376);
        group(-0.024, 0.179, 1, -0.036, () => {
          rect(-0.25, -0.039, 0.5, 0.078, saffron);
          // Use a type size in pixels to keep text rendering consistent across engines.
          group(0, 0, 0.001, 0, () =>
            txt('DESI RENAISSANCE', 0, 0, 47, ink, 'center', 'mono', 456),
          );
        });
      },
    );
  for (const [j, key] of ['sports', 'cultural'].entries()) {
    const side = j * 2 - 1,
      x = mid + (mobile ? 0 : side * tw * 0.523),
      y = ty + (mobile ? j * th * 1.13 : 0),
      p = phase(0.32 + j * 0.135, 0.56);
    const hot = hover === key;
    if (p > 0)
      group(
        x + side * (1 - p) * tw * 0.7,
        y + th * 0.7 * (1 - p) - (hot ? 6 : 0),
        1 + 0.09 * (1 - p),
        side * (0.024 + 0.22 * (1 - p)),
        () => {
          c.globalAlpha = p;
          c.shadowColor = '#30190955';
          c.shadowBlur = hot ? 14 : 6;
          c.shadowOffsetY = hot ? 11 : 5;
          c.drawImage(art[key], -tw / 2, -th / 2, tw, th);
          // The original ticket has its old count printed on the paper.
          if (key === 'cultural') {
            c.shadowColor = 'transparent';
            group(tw * .044, th * .303, tw / 425, -.026, () => {
              rect(-61, -12, 122, 24, ivory);
              txt('14 EVENTS', 0, 0, 19, ink, 'center', 'mono', 112);
            });
          }
        },
      );
    hit(
      key,
      j ? 'Cultural, 14 events' : 'Sports, 9 events',
      x - tw / 2,
      y - th / 2,
      tw,
      th,
    );
  }
  const by = H - bottom - drawSpace * 0.5;
  group(mid, by, unit, 0, () => {
    rect(-107, -20, 214, 40, teal);
    txt('SCROLL TO EXPLORE ↓', 0, 0, 15, ivory, 'center');
  });
  hit(
    'about',
    'Scroll to explore',
    mid - 110 * unit,
    by - 23 * unit,
    220 * unit,
    46 * unit,
  );
  group(0, (1 - phase(0.56, 0.49)) * bottom, 1, 0, () => {
    tear(H - bottom, teal);
    const items = ['Gallery', 'Previous Sponsors', 'FAQs'];
    const width = W / items.length,
      y = H - bottom * 0.5;
    items.forEach((name, i) => {
      const id = name === 'Previous Sponsors' ? 'sponsors' : name.toLowerCase();
      star(i * width, y, 8 * unit, gold);
      txt(
        name.toUpperCase() + ' ↓',
        (i + 0.5) * width,
        y,
        (mobile ? 13 : 17) * unit,
        hover === id ? gold : ivory,
        'center',
        'mono',
        width - 23 * unit,
      );
      hit(id, name, i * width, H - bottom, width, bottom);
    });
  });
  c.restore();
  if (!state.page) return buttons;
  buttons.length = 0;
  const k = 1 - (1 - clamp(open / 0.32)) ** 4;
  rect(0, 0, W, H, 'rgba(6,23,21,' + 0.79 * k + ')');
  const sheetHeight = 792;
  const PW = Math.min(600, W - 26),
    PH = Math.min(H - 38, sheetHeight),
    px = (W - PW) / 2,
    py = (H - PH) / 2 + (1 - k) * H;
  c.save();
  c.translate(px, py);
  const pad = PW < 400 ? 19 : 30;
  const tint =
    state.page === 'sports' ? gold : state.page === 'cultural' ? pink : teal;
  const fg = tint === gold ? ink : ivory;
  const title = {
    menu: 'FESTIVAL MENU',
    sports: 'SPORTS',
    cultural: 'CULTURAL',
    schedule: 'SCHEDULE',
    sponsors: 'SPONSORS',
    registration: 'REGISTRATION',
    about: 'ABOUT UDHBHAV',
    contact: 'CONTACT',
    gallery: 'GALLERY',
  }[state.page];
  const bar = Math.min(104, PH * 0.17);
  rect(0, 0, PW, PH, ivory);
  texture(0, 0, PW, PH);
  rect(0, 0, PW, bar, tint);
  txt(
    title,
    pad,
    bar / 2,
    Math.min(46, bar * 0.52),
    fg,
    'left',
    'Anton',
    PW - pad - 80,
  );
  const X = PW - pad - 12;
  for (const j of [-1, 1])
    shape(
      [
        [X - 9, bar / 2 - j * 9],
        [X + 9, bar / 2 + j * 9],
      ],
      null,
      fg,
      3,
    );
  hit('close', 'Close panel', px + PW - 66, py, 66, bar);
  function row(key, s, y, r, index) {
    rect(pad, y, PW - 2 * pad, 1, teal);
    if (hover === key) rect(pad, y + 1, PW - 2 * pad, r - 2, '#e9b82f77');
    txt(index, pad + 3, y + r / 2, 13, teal);
    txt(
      s,
      pad + 40,
      y + r / 2,
      Math.min(26, r * 0.49),
      ink,
      'left',
      'Anton',
      PW - 2 * pad - 79,
    );
    arrow(PW - pad - 13, y + r / 2, 0.84, ink);
    hit(key, s, px + pad, py + y, PW - 2 * pad, r);
  }
  function paragraph(str, y) {
    c.font = '16px mono';
    let line = '';
    for (const word of str.split(' ')) {
      if (line && c.measureText(line + ' ' + word).width > PW - pad * 2) {
        txt(line, pad, y, 16, ink);
        y += 25;
        line = '';
      }
      line += (line ? ' ' : '') + word;
    }
    txt(line, pad, y, 16, ink);
    return y + 38;
  }
  if (state.page === 'menu') {
    const opts = [
      ['schedule', 'Schedule'],
      ['registration', 'Registration'],
      ['about', 'About'],
      ['sponsors', 'Previous Sponsors'],
      ['gallery', 'Gallery'],
      ['faqs', 'FAQs'],
      ['contact', 'Contact'],
    ];
    const count = Math.max(3, Math.floor((PH - bar - 87) / 44)),
      start = Math.min(
        state.start || 0,
        Math.floor((opts.length - 1) / count) * count,
      );
    state.count = count;
    state.start = start;
    const rows = opts.slice(start, start + count),
      r = Math.min(72, (PH - bar - 87) / Math.min(count, opts.length));
    rows.forEach(([key, s], i) =>
      row(key, s, bar + 17 + i * r, r, String(start + i + 1).padStart(2, '0')),
    );
    if (start) {
      txt('← PREVIOUS', pad, PH - 35, 15, teal);
      hit('prev', 'Previous events', px, py + PH - 65, 125, 64);
    }
    if (start + count < opts.length) {
      txt('MORE →', PW - pad, PH - 35, 15, teal, 'right');
      hit('next', 'More events', px + PW - 125, py + PH - 65, 125, 64);
    }
    if (opts.length > count)
      txt(
        start + 1 + '–' + (start + rows.length) + ' / ' + opts.length,
        PW / 2,
        PH - 35,
        12,
        ink,
        'center',
      );
  } else {
    const copy = {
      registration:
        'Registration opens soon. Check the event details for sign-up links.',
    };
    let y = bar + 50;
    if (state.page === 'schedule') {
      for (let n = 1; n <= 2; n++) {
        rect(pad, y - 21, PW - 2 * pad, 62, n === 1 ? gold : pink);
        const color = n === 1 ? ink : ivory;
        txt('DAY ' + n, pad + 14, y + 10, 25, color, 'left', 'Anton');
        txt(
          'Sports + Cultural',
          PW - pad - 14,
          y + 10,
          15,
          color,
          'right',
          'mono',
          PW - 2 * pad - 105,
        );
        y += 73;
      }
      y = paragraph('Event times and venues will be announced here.', y + 6);
    } else y = paragraph(copy[state.page], y);
  }
  c.restore();
  return buttons;
}
export function act(s, id) {
  if (id === 'close') return {};
  if (id === 'next') return { ...s, start: (s.start || 0) + s.count };
  if (id === 'prev') return { ...s, start: Math.max(0, s.start - s.count) };
  return { page: id };
}

// Tear the held final film frame down the centre, exposing the interactive paper underneath.
export function split(c, w, h, still, t) {
  const u = Math.max(0, Math.min(1, t / 0.82)),
    d = u * u * (3 - 2 * u);
  if (u >= 1) return;
  for (let side of [-1, 1]) {
    c.save();
    c.translate(side * w * 0.65 * d, h * 0.19 * d);
    c.translate(w / 2, h / 2);
    c.rotate(side * 0.16 * d);
    c.translate(-w / 2, -h / 2);
    let edge = [];
    for (let y = -2; y < h + 6; y += 4) {
      edge.push([
        w / 2 +
          (Math.sin(y * 0.047) * 9 +
            Math.sin(y * 0.28) * 3 +
            Math.sin(y * 1.53) * 2 +
            y * 0.035 -
            14),
        y,
      ]);
    }
    c.beginPath();
    const out = side < 0 ? -1 : w + 1;
    c.moveTo(out, -1);
    for (const [x, y] of edge) c.lineTo(x, y);
    c.lineTo(out, h + 1);
    c.closePath();
    c.strokeStyle = '#f2e3c7';
    c.lineWidth = 14 * Math.min(1, u * 7);
    if (u > 0) c.stroke();
    c.clip();
    c.drawImage(still, 0, 0, w, h);
    c.restore();
  }
}
