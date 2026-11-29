// Scenes for the "conectores" group: connectors, articles, demonstratives and question words.
// These words are abstract, so every scene stages its WHOLE sentence. Conventions used across the group:
//   - question words: the asker has a big "?" badge and a thought bubble showing what is asked (clock = when, pin = where...)
//   - este / ese / aquel: three identical things near, middle and far; the speaker points and the chosen one glows
//   - porque / por eso / entonces: cause on the left, a fat arrow, effect on the right
//   - y: two things side by side with a "+" badge; o: two things with a "?" between them
// Base helpers (H) are shared with the tiempo group look; group helpers (G) follow.

const H = (k) => {
  const P = k.PAL, h = {}, sin = Math.sin, cos = Math.cos, r2 = (v) => Math.round(v * 10) / 10;
  const ring = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;
  h.ring = ring;

  // ---------- time ----------
  h.clock = (x, y, r, hh, mm, o = {}) => {
    const rim = o.rim || P.dark, face = o.face || P.paper;
    let g = k.C(x, y, r + Math.max(3, r * .13), rim) + k.C(x, y, r, face), d = "";
    if (o.half) d += `<path d="M${x},${y} L${x},${y - r * .9} A${r * .9},${r * .9} 0 0 1 ${x},${y + r * .9}Z" fill="${P.gold}" opacity=".55"/>`;
    if (o.span) { // shaded sector from hour a to hour b (hour hand sweep)
      const [a, b] = o.span.map(v => v * Math.PI / 6), R = r * .9;
      d += `<path d="M${x},${y} L${r2(x + sin(a) * R)},${r2(y - cos(a) * R)} A${R},${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${r2(x + sin(b) * R)},${r2(y - cos(b) * R)}Z" fill="${P.gold}" opacity=".55"/>`;
    }
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, q = i % 3 === 0, a1 = r * .88, a2 = q ? r * .68 : r * .78;
      d += `<path d="M${r2(x + sin(a) * a1)},${r2(y - cos(a) * a1)} L${r2(x + sin(a) * a2)},${r2(y - cos(a) * a2)}" stroke="${P.dark}" stroke-width="${r2(q ? r * .09 : r * .05)}" stroke-linecap="round"/>`;
    }
    const hand = (a, L, w, c) => `<path d="M${x},${y} L${r2(x + sin(a) * L)},${r2(y - cos(a) * L)}" stroke="${c}" stroke-width="${r2(w)}" stroke-linecap="round"/>`;
    const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30;
    d += hand(ha, r * .5, r * .12, P.ink) + hand(ma, r * .74, r * .075, P.ink) + `<circle cx="${x}" cy="${y}" r="${r2(r * .1)}" fill="${P.red2}"/>`;
    return g + k.D(d);
  };
  h.wallClock = (x, y, r, hh, mm, o = {}) => h.clock(x, y, r, hh, mm, { rim: P.wood, ...o });
  h.digital = (x, y, w, txt, c = P.gold) => k.R(x, y, w, w * .46, P.dark, 6) + k.D(`<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${w * .46 - 8}" rx="3" fill="${P.navy}"/>`) + k.text(x + w / 2, y + w * .33, txt, w * .26, c);
  h.alarm = (x, y, s = 1, hh = 7, mm = 0, ringing = false, c = P.red2) => {
    let g = k.L(`M${x - 14 * s},${y - 4 * s} l${-8 * s},${6 * s} M${x + 14 * s},${y - 4 * s} l${8 * s},${6 * s}`, P.dark, 4 * s)
      + k.E(x - 17 * s, y - 50 * s, 11 * s, 8 * s, P.gold, -35) + k.E(x + 17 * s, y - 50 * s, 11 * s, 8 * s, P.gold, 35)
      + k.L(`M${x},${y - 52 * s} v${-8 * s}`, P.dark, 3 * s) + k.C(x, y - 26 * s, 24 * s, c) + h.clock(x, y - 26 * s, 17 * s, hh, mm, { rim: c });
    if (ringing) g += k.line(`M${x - 34 * s},${y - 62 * s} l${-8 * s},${-8 * s} M${x - 38 * s},${y - 46 * s} l${-11 * s},${-2 * s} M${x + 34 * s},${y - 62 * s} l${8 * s},${-8 * s} M${x + 38 * s},${y - 46 * s} l${11 * s},${-2 * s} M${x},${y - 66 * s} v${-9 * s}`, P.ink, 3 * s);
    return g;
  };
  h.stopwatch = (x, y, r, txt) => k.R(x - r * .18, y - r * 1.38, r * .36, r * .3, P.grayD, 3) + k.R(x - r * .32, y - r * 1.5, r * .64, r * .16, P.grayD, 3) + k.C(x, y, r + 5, P.grayD) + k.C(x, y, r, P.paper)
    + k.D(`<path d="M${x},${y} L${x},${y - r * .8} A${r * .8},${r * .8} 0 0 1 ${r2(x + r * .8 * sin(Math.PI / 3))},${r2(y - r * .8 * cos(Math.PI / 3))}Z" fill="${P.gold}" opacity=".6"/>`) + k.text(x, y + r * .28, txt, r * .62, P.ink);

  // ---------- calendars ----------
  h.page = (x, y, w, hh, head, body, o = {}) => {
    const col = o.col || P.red2, hd = hh * .32;
    let g = k.R(x, y, w, hh, P.white, 5) + k.R(x, y, w, hd, col, 5);
    g += k.D(`<rect x="${x}" y="${y + hd - 5}" width="${w}" height="5" fill="${col}"/><circle cx="${x + w * .28}" cy="${y + 3}" r="${hh * .035 + 1}" fill="${P.dark}"/><circle cx="${x + w * .72}" cy="${y + 3}" r="${hh * .035 + 1}" fill="${P.dark}"/>`);
    if (head) { const hs = Math.min(hd * .6, (w - 6) / (head.length * .68)); g += k.text(x + w / 2, y + hd / 2 + hs * .36, head, hs, P.white); }
    if (typeof body === "function") g += body(x + w / 2, y + hd + (hh - hd) / 2, Math.min(w, hh - hd));
    else if (body !== undefined && body !== "") { const bs = o.bs || Math.min((hh - hd) * .64, (w - 6) / (String(body).length * .62)); g += k.text(x + w / 2, y + hd + (hh - hd) / 2 + bs * .36, body, bs, o.bc || P.ink); }
    if (o.circle) g += k.D(`<ellipse cx="${x + w / 2}" cy="${y + hd + (hh - hd) / 2}" rx="${w * .36}" ry="${(hh - hd) * .4}" fill="none" stroke="${P.red2}" stroke-width="3.2"/>`);
    return g;
  };
  // weekday page: name on top, date below (one fixed week so the dates stay consistent)
  const DAYN = { lunes: 3, martes: 4, "miércoles": 5, jueves: 6, viernes: 7, "sábado": 8, domingo: 9 };
  h.dayPage = (x, y, name, o = {}) => h.page(x, y, o.w || 84, o.h || 74, name.toUpperCase(), String(DAYN[name] ?? ""), { col: o.col || P.red2, ...o });
  // month grid: name on top, n days in a 7-column grid; circle = day number to ring; icon(cx,cy,s) drawn in that cell
  h.month = (x, y, w, hh, name, o = {}) => {
    const n = o.n || 30, start = o.start || 0, hd = hh * .24, cw = (w - 8) / 7, rows = Math.ceil((n + start) / 7), ch = (hh - hd - 8) / rows;
    let g = k.R(x, y, w, hh, P.white, 5) + k.R(x, y, w, hd, o.col || P.red2, 5);
    let d = `<rect x="${x}" y="${y + hd - 5}" width="${w}" height="5" fill="${o.col || P.red2}"/><circle cx="${x + w * .25}" cy="${y + 3}" r="3" fill="${P.dark}"/><circle cx="${x + w * .75}" cy="${y + 3}" r="3" fill="${P.dark}"/>`;
    for (let i = 0; i < n; i++) {
      const c = (i + start) % 7, r = Math.floor((i + start) / 7), cx = x + 4 + c * cw + cw / 2, cy = y + hd + 4 + r * ch + ch / 2;
      const hl = o.hl && o.hl.includes(i + 1);
      d += `<rect x="${r2(cx - cw / 2 + 1)}" y="${r2(cy - ch / 2 + 1)}" width="${r2(cw - 2)}" height="${r2(ch - 2)}" rx="2" fill="${hl ? P.sun : (c >= 5 ? P.cream : P.tile)}"/>`;
      if (o.nums !== false) d += `<text x="${r2(cx)}" y="${r2(cy + ch * .2)}" font-size="${r2(Math.min(ch, cw) * .5)}" font-weight="700" fill="${P.grayD}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${i + 1}</text>`;
    }
    g += k.D(d);
    if (name) { const hs = Math.min(hd * .62, (w - 6) / (name.length * .68)); g += k.text(x + w / 2, y + hd / 2 + hs * .36, name, hs, P.white); }
    for (const [day, fn] of Object.entries(o.icons || {})) {
      const i = +day - 1, c = (i + start) % 7, r = Math.floor((i + start) / 7);
      g += fn(x + 4 + c * cw + cw / 2, y + hd + 4 + r * ch + ch / 2, Math.min(cw, ch));
    }
    for (const day of o.circle || []) {
      const i = day - 1, c = (i + start) % 7, r = Math.floor((i + start) / 7);
      g += k.D(`<ellipse cx="${r2(x + 4 + c * cw + cw / 2)}" cy="${r2(y + hd + 4 + r * ch + ch / 2)}" rx="${r2(cw * .62)}" ry="${r2(ch * .62)}" fill="none" stroke="${P.red2}" stroke-width="3"/>`);
    }
    return g;
  };
  // week strip L M X J V S D. marks[i]: "v" tick, "x" cross, a function(cx,cy,s), or null. o.hl: highlighted day indexes
  h.week = (x, y, w, marks = [], o = {}) => {
    const cw = w / 7, hh = o.h || cw * 1.3, hd = hh * .36, L = "LMXJVSD";
    let g = k.R(x, y, w, hh, P.white, 5) + k.R(x, y, w, hd, o.col || P.blue, 5), d = `<rect x="${x}" y="${y + hd - 5}" width="${w}" height="5" fill="${o.col || P.blue}"/>`;
    for (let i = 0; i < 7; i++) {
      const cx = x + cw * (i + .5), cy = y + hd + (hh - hd) / 2, s = Math.min(cw, hh - hd) * .36;
      if (o.hl && o.hl.includes(i)) d += `<rect x="${r2(x + cw * i + 2)}" y="${r2(y + hd + 2)}" width="${r2(cw - 4)}" height="${r2(hh - hd - 4)}" rx="3" fill="${P.sun}"/>`;
      if (i) d += `<path d="M${r2(x + cw * i)},${r2(y + hd + 3)} V${r2(y + hh - 3)}" stroke="${P.grayL}" stroke-width="1.4"/>`;
      d += `<text x="${r2(cx)}" y="${r2(y + hd * .5 + hd * .2)}" font-size="${r2(hd * .56)}" font-weight="800" fill="#fff" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${L[i]}</text>`;
      const m = marks[i];
      if (m === "v") d += `<path d="M${r2(cx - s)},${r2(cy)} l${r2(s * .7)},${r2(s * .75)} l${r2(s * 1.3)},${r2(-s * 1.5)}" fill="none" stroke="${P.leafD}" stroke-width="${r2(s * .42)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (m === "x") d += `<path d="M${r2(cx - s * .8)},${r2(cy - s * .8)} l${r2(s * 1.6)},${r2(s * 1.6)} M${r2(cx + s * .8)},${r2(cy - s * .8)} l${r2(-s * 1.6)},${r2(s * 1.6)}" stroke="${P.red2}" stroke-width="${r2(s * .42)}" stroke-linecap="round"/>`;
      if (typeof m === "number") d += `<text x="${r2(cx)}" y="${r2(cy + s * .5)}" font-size="${r2(s * 1.4)}" font-weight="800" fill="${P.ink}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${m}</text>`;
    }
    g += k.D(d);
    marks.forEach((m, i) => { if (typeof m === "function") g += m(x + cw * (i + .5), y + hd + (hh - hd) / 2, Math.min(cw, hh - hd) * .36); });
    return g;
  };
  // yesterday / today / tomorrow: which = 0 | 1 | 2
  h.days3 = (x, y, which, o = {}) => {
    const w = o.w || 40, hh = w * 1.15, gap = w * .22; let g = "";
    [0, 1, 2].forEach(i => {
      const big = i === which, sc = big ? 1.22 : .9, ww = w * sc, hh2 = hh * sc, cx = x + i * (w + gap) + w / 2, top = y + (hh * 1.22 - hh2);
      g += h.page(cx - ww / 2, top, ww, hh2, "", String(14 + i), { col: big ? P.red2 : P.gray, bc: big ? P.ink : P.grayD, circle: big });
    });
    if (which !== 1) {
      const c1 = x + 1 * (w + gap) + w / 2, c2 = x + which * (w + gap) + w / 2;
      g += h.arrow(c1, y - 2, c2, y - 2, P.red2, 3.4, -16);
    } else g += k.P(`M${x + w * 1.22 + gap + w * .5 - 7},${y - 14} h14 l-7,9Z`, P.red2);
    return g;
  };
  h.arrow = (x1, y1, x2, y2, c = P.red2, w = 3.5, bend = 0) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bend, a = Math.atan2(y2 - my, x2 - mx), L = 7 + w;
    return k.D(`<path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${r2(x2 - L * cos(a - .5))},${r2(y2 - L * sin(a - .5))} L${x2},${y2} L${r2(x2 - L * cos(a + .5))},${r2(y2 - L * sin(a + .5))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
  };

  // ---------- sky & weather ----------
  h.sun = (x, y, r, c = P.gold) => k.D([...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<path d="M${r2(x + sin(a) * r * 1.25)},${r2(y - cos(a) * r * 1.25)} L${r2(x + sin(a) * r * 1.55)},${r2(y - cos(a) * r * 1.55)}" stroke="${c}" stroke-width="${r2(r * .16)}" stroke-linecap="round"/>`; }).join("")) + k.C(x, y, r, c);
  h.moon = (x, y, r, c = P.cream) => k.P(`M${x},${y - r} A${r},${r} 0 1,0 ${x},${y + r} A${r * .72},${r} 0 1,1 ${x},${y - r}Z`, c);
  h.stars = (pts, c = P.white) => k.D(pts.map(([x, y, s = 1]) => `<path d="M${x},${y - 5 * s} L${x + 1.4 * s},${y - 1.4 * s} L${x + 5 * s},${y} L${x + 1.4 * s},${y + 1.4 * s} L${x},${y + 5 * s} L${x - 1.4 * s},${y + 1.4 * s} L${x - 5 * s},${y} L${x - 1.4 * s},${y - 1.4 * s}Z" fill="${c}"/>`).join(""));
  h.cloud = (x, y, s = 1, c = P.cloud) => k.E(x, y, 36 * s, 14 * s, c) + k.C(x - 12 * s, y - 10 * s, 15 * s, c) + k.C(x + 10 * s, y - 14 * s, 19 * s, c);
  h.rain = (x, y, w, hh, c = P.blue2, n = 14) => k.D([...Array(n)].map((_, i) => { const px = x + ((i * 37) % w), py = y + ((i * 53) % Math.max(1, hh - 14)); return `<path d="M${px},${py} l-4,12" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; }).join(""));
  h.snow = (x, y, w, hh, n = 18) => k.D([...Array(n)].map((_, i) => `<circle cx="${x + ((i * 41) % w)}" cy="${y + ((i * 59) % hh)}" r="${2.2 + (i % 3)}" fill="#fff"/>`).join(""));
  // window with a view: day | night | dawn | dusk | rain | noon
  h.win = (x, y, w, hh, view = "day") => {
    const sky = { day: P.sky, noon: P.sky, night: P.navy, dawn: P.sun, dusk: P.tan, rain: P.gray }[view];
    let g = k.R(x, y, w, hh, P.paper, 4) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${sky}"/>`), ix = x + 6, iy = y + 6, iw = w - 12, ih = hh - 12;
    if (view === "night") g += k.D(`<path d="M${ix + iw * .7},${iy + ih * .18} a${ih * .16},${ih * .16} 0 1,0 ${ih * .05},${ih * .32} a${ih * .13},${ih * .16} 0 1,1 ${-ih * .05},${-ih * .32}Z" fill="${P.cream}"/>`) + h.stars([[ix + iw * .2, iy + ih * .3, .7], [ix + iw * .4, iy + ih * .7, .6], [ix + iw * .85, iy + ih * .75, .6]]);
    if (view === "dawn") g += k.D(`<path d="M${ix},${iy + ih} h${iw} v-4 a${iw * .2},${iw * .2} 0 0 0 ${-iw * .45},0 Z" fill="${P.orange}"/><path d="M${ix},${iy + ih - 2} h${iw}" stroke="${P.leafD}" stroke-width="6"/>`);
    if (view === "dusk") g += k.D(`<circle cx="${ix + iw * .3}" cy="${iy + ih * .78}" r="${ih * .2}" fill="${P.orange}"/>`);
    if (view === "day") g += k.D(`<circle cx="${ix + iw * .72}" cy="${iy + ih * .32}" r="${ih * .16}" fill="${P.gold}"/>`);
    if (view === "noon") g += k.D(`<circle cx="${ix + iw / 2}" cy="${iy + ih * .26}" r="${ih * .2}" fill="${P.gold}"/>`);
    if (view === "rain") g += k.D([...Array(12)].map((_, i) => `<path d="M${ix + 4 + (i * 13) % (iw - 6)},${iy + 2 + (i * 17) % (ih - 12)} l-3,9" stroke="${P.blueL}" stroke-width="2.4" stroke-linecap="round"/>`).join(""));
    return g + k.flat(`<path d="M${x + w / 2},${y + 6} V${y + hh - 6} M${x + 6},${y + hh / 2} H${x + w - 6}" stroke="${P.paper}" stroke-width="4"/>`);
  };

  // ---------- party ----------
  h.cake = (x, y, w = 90, n = 3, c = P.rose) => {
    const hh = w * .45; let g = k.E(x, y, w * .62, w * .09, P.white) + k.R(x - w / 2, y - hh, w, hh, c, 6) + k.R(x - w / 2, y - hh * .56, w, hh * .14, P.white, 2)
      + k.P(`M${x - w / 2},${y - hh + 4} q0,-6 6,-6 h${w - 12} q6,0 6,6 v8 q-${w / 8},8 -${w / 4},0 q-${w / 8},8 -${w / 4},0 q-${w / 8},8 -${w / 4},0 q-${w / 8},8 -${w / 4},0Z`, P.white);
    for (let i = 0; i < n; i++) { const cx = x - w * .38 + (n === 1 ? w * .38 : i * w * .76 / (n - 1)); g += k.R(cx - 3, y - hh - 22, 6, 20, [P.blue2, P.gold, P.teal, P.purple, P.orange][i % 5], 2) + k.E(cx, y - hh - 28, 4, 6.5, P.orange) + k.D(`<ellipse cx="${cx}" cy="${y - hh - 27}" rx="1.8" ry="3" fill="${P.gold}"/>`); }
    return g;
  };
  h.gift = (x, y, s = 1, c = P.red2, rib = P.gold) => k.R(x - 20 * s, y - 34 * s, 40 * s, 34 * s, c, 3) + k.R(x - 23 * s, y - 42 * s, 46 * s, 10 * s, c, 3) + k.R(x - 4 * s, y - 42 * s, 8 * s, 42 * s, rib, 1) + k.E(x - 9 * s, y - 47 * s, 9 * s, 6 * s, rib, 25) + k.E(x + 9 * s, y - 47 * s, 9 * s, 6 * s, rib, -25);
  h.balloon = (x, y, c = P.red2, len = 60) => k.line(`M${x},${y + 20} q-6,${len * .3} 2,${len * .6} q6,${len * .3} -2,${len * .4}`, P.grayD, 1.6) + k.E(x, y, 15, 19, c) + k.P(`M${x - 4},${y + 22} h8 l-4,-5Z`, c) + k.D(`<ellipse cx="${x - 5}" cy="${y - 7}" rx="3.5" ry="6" fill="#fff" opacity=".45"/>`);
  h.hat = (x, y, s = 1, c = P.blue2) => k.P(`M${x - 13 * s},${y} L${x},${y - 32 * s} L${x + 13 * s},${y}Z`, c) + k.C(x, y - 33 * s, 5 * s, P.gold) + k.D(`<path d="M${x - 9 * s},${y - 9 * s} l${15 * s},${-6 * s} M${x - 5 * s},${y - 19 * s} l${9 * s},${-4 * s}" stroke="${P.gold}" stroke-width="${2.6 * s}" stroke-linecap="round"/>`);
  h.garland = (x1, x2, y, n = 7) => k.D(`<path d="M${x1},${y} Q${(x1 + x2) / 2},${y + 22} ${x2},${y}" fill="none" stroke="${P.grayD}" stroke-width="1.6"/>`) + [...Array(n)].map((_, i) => { const t = (i + .5) / n, px = x1 + (x2 - x1) * t, py = y + 44 * t * (1 - t) * 1; return k.P(`M${px - 7},${py} h14 l-7,14Z`, [P.red2, P.gold, P.teal, P.blue2, P.purple][i % 5]); }).join("");
  h.confetti = (x, y, w, hh, n = 16) => k.D([...Array(n)].map((_, i) => `<rect x="${x + (i * 47) % w}" y="${y + (i * 31) % hh}" width="6" height="3.5" transform="rotate(${(i * 57) % 180} ${x + (i * 47) % w} ${y + (i * 31) % hh})" fill="${[P.red2, P.gold, P.teal, P.blue2, P.purple][i % 5]}"/>`).join(""));
  h.notes = (pts, c = P.ink) => k.D(pts.map(([x, y, s = 1]) => `<ellipse cx="${x}" cy="${y}" rx="${4.5 * s}" ry="${3.5 * s}" transform="rotate(-20 ${x} ${y})" fill="${c}"/><path d="M${x + 4 * s},${y - 1} v${-16 * s} l${7 * s},${4 * s}" fill="none" stroke="${c}" stroke-width="${2 * s}" stroke-linecap="round" stroke-linejoin="round"/>`).join(""));
  h.sparkle = (pts, c = P.gold) => h.stars(pts, c);

  // ---------- home & food ----------
  h.pot = (x, y, s = 1, c = P.grayD, steam = true) => k.R(x - 32 * s, y - 38 * s, 64 * s, 38 * s, c, 7) + k.R(x - 42 * s, y - 32 * s, 12 * s, 7 * s, c, 3) + k.R(x + 30 * s, y - 32 * s, 12 * s, 7 * s, c, 3) + k.E(x, y - 38 * s, 34 * s, 6 * s, P.gray)
    + (steam ? k.line(`M${x - 12 * s},${y - 48 * s} q-6,-8 0,-16 q6,-8 0,-16 M${x + 10 * s},${y - 48 * s} q-6,-8 0,-16 q6,-8 0,-16`, P.white, 3.4) : "");
  h.stove = (x, y, w = 96) => k.R(x, y - 80, w, 80, P.white, 5) + k.R(x, y - 84, w, 8, P.dark, 3) + k.R(x + 12, y - 54, w - 24, 42, P.dark, 4) + k.D(`<rect x="${x + 18}" y="${y - 48}" width="${w - 36}" height="30" rx="3" fill="${P.grayD}"/>` + [0, 1, 2].map(i => `<circle cx="${x + w * .3 + i * w * .2}" cy="${y - 66}" r="4.5" fill="${P.grayD}"/>`).join(""));
  h.counter = (x, y, w, hh = 80) => k.R(x, y - hh, w, hh, P.woodLL, 4) + k.R(x - 4, y - hh - 8, w + 8, 10, P.grayL, 3) + k.D(`<path d="M${x + w / 2},${y - hh + 8} V${y - 8}" stroke="${P.wood}" stroke-width="2"/><circle cx="${x + w / 2 - 6}" cy="${y - hh / 2}" r="2.5" fill="${P.wood}"/><circle cx="${x + w / 2 + 6}" cy="${y - hh / 2}" r="2.5" fill="${P.wood}"/>`);
  h.sink = (x, y, w, hh = 80, water = true) => h.counter(x, y, w, hh) + k.D(`<path d="M${x + w * .2},${y - hh - 6} h${w * .6}" stroke="${P.gray}" stroke-width="5" stroke-linecap="round"/>`) + k.L(`M${x + w * .5},${y - hh - 8} v-26 q0,-8 10,-8 h8 v8`, P.gray, 6) + (water ? k.D(`<path d="M${x + w * .5 + 18},${y - hh - 26} v22" stroke="${P.blueL}" stroke-width="5" stroke-linecap="round"/>`) : "");
  h.bowl = (x, y, s = 1, c = P.blue2, soup = true) => (soup ? k.E(x, y - 22 * s, 30 * s, 6 * s, P.orange) : k.E(x, y - 22 * s, 30 * s, 6 * s, P.cream)) + k.P(`M${x - 32 * s},${y - 22 * s} q0,${22 * s} ${32 * s},${22 * s} q${32 * s},0 ${32 * s},${-22 * s} q${-32 * s},${8 * s} ${-64 * s},0Z`, c);
  h.steak = (x, y, s = 1) => k.P(`M${x - 26 * s},${y - 4 * s} q${-4 * s},${-16 * s} ${14 * s},${-18 * s} q${20 * s},${-4 * s} ${34 * s},${4 * s} q${10 * s},${10 * s} ${-4 * s},${16 * s} q${-22 * s},${6 * s} ${-44 * s},${-2 * s}Z`, P.brown) + k.line(`M${x - 14 * s},${y - 12 * s} q${14 * s},${-6 * s} ${28 * s},${2 * s}`, P.cream, 3 * s);
  h.salad = (x, y, s = 1) => [[-14, -6, P.leaf], [0, -10, P.green], [14, -6, P.leafD], [-6, -4, P.grass2], [8, -3, P.leaf]].map(([dx, dy, c]) => k.E(x + dx * s, y + dy * s, 10 * s, 6 * s, c, dx * 2)).join("") + k.C(x - 4 * s, y - 12 * s, 4 * s, P.red2) + k.C(x + 10 * s, y - 12 * s, 4 * s, P.red2);
  h.pizza = (x, y, r = 40) => k.C(x, y, r, P.tan) + k.C(x, y, r - 6, P.red) + k.D(`<circle cx="${x}" cy="${y}" r="${r - 9}" fill="${P.gold}" opacity=".85"/>` + [0, 1, 2, 3].map(i => { const a = i * Math.PI / 4; return `<path d="M${r2(x - cos(a) * (r - 6))},${r2(y - sin(a) * (r - 6))} L${r2(x + cos(a) * (r - 6))},${r2(y + sin(a) * (r - 6))}" stroke="${P.tan}" stroke-width="2"/>`; }).join("") + [[-.45, -.3], [.35, -.45], [.5, .25], [-.2, .5], [-.55, .25], [.05, -.05]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .11}" fill="${P.redD}"/>`).join(""));
  h.toast = (x, y, s = 1) => k.P(`M${x - 16 * s},${y} v${-24 * s} q0,${-10 * s} ${8 * s},${-12 * s} q${8 * s},${-6 * s} ${16 * s},0 q${8 * s},${2 * s} ${8 * s},${12 * s} v${24 * s}Z`, P.brown) + k.P(`M${x - 12 * s},${y - 3 * s} v${-21 * s} q0,${-7 * s} ${6 * s},${-9 * s} q${6 * s},${-4 * s} ${12 * s},0 q${6 * s},${2 * s} ${6 * s},${9 * s} v${21 * s}Z`, P.tan);
  h.glass = (x, y, s = 1, c = P.orange) => k.P(`M${x - 11 * s},${y - 34 * s} h${22 * s} l${-3 * s},${34 * s} h${-16 * s}Z`, P.blueL) + k.P(`M${x - 9 * s},${y - 24 * s} h${18 * s} l${-2 * s},${22 * s} h${-14 * s}Z`, c);
  h.teapot = (x, y, s = 1, c = P.teal) => k.L(`M${x + 22 * s},${y - 22 * s} q${12 * s},${-4 * s} ${16 * s},${-18 * s}`, c, 6 * s) + k.L(`M${x - 22 * s},${y - 28 * s} q${-14 * s},0 ${-12 * s},${14 * s}`, c, 5 * s) + k.E(x, y - 18 * s, 26 * s, 18 * s, c) + k.E(x, y - 36 * s, 12 * s, 4 * s, c) + k.C(x, y - 42 * s, 4 * s, c);
  h.nightstand = (x, y, w = 50, hh = 50) => k.R(x, y - hh, w, hh, P.woodL, 4) + k.D(`<path d="M${x + 6},${y - hh / 2} h${w - 12}" stroke="${P.wood}" stroke-width="2"/><circle cx="${x + w / 2}" cy="${y - hh * .27}" r="2.5" fill="${P.wood}"/><circle cx="${x + w / 2}" cy="${y - hh * .73}" r="2.5" fill="${P.wood}"/>`);
  h.deskLamp = (x, y, c = P.gold) => k.E(x, y - 3, 14, 4, P.dark) + k.L(`M${x},${y - 4} L${x + 8},${y - 40} L${x + 26},${y - 50}`, P.dark, 4) + k.P(`M${x + 16},${y - 58} l22,6 l-8,16 q-14,-2 -18,-12Z`, c);
  h.laptop = (x, y, w = 56, open = true, scr = P.blueL) => open ? k.R(x - w / 2, y - w * .66, w, w * .62, P.dark, 4) + k.D(`<rect x="${x - w / 2 + 4}" y="${y - w * .66 + 4}" width="${w - 8}" height="${w * .62 - 8}" rx="2" fill="${scr}"/>`) + k.R(x - w * .6, y - 5, w * 1.2, 6, P.gray, 3) : k.R(x - w * .6, y - 8, w * 1.2, 8, P.gray, 3);
  h.book = (x, y, w = 44, hh = 30, c = P.red2) => k.P(`M${x},${y - hh} q${-w * .25},-6 ${-w / 2},-2 v${hh} q${w * .25},-4 ${w / 2},2Z`, P.white) + k.P(`M${x},${y - hh} q${w * .25},-6 ${w / 2},-2 v${hh} q${-w * .25},-4 ${-w / 2},2Z`, P.white) + k.D(`<path d="M${x - w / 2},${y - hh * .98} q${w * .25},-4 ${w / 2},2 q${w * .25},-6 ${w / 2},-2" fill="none" stroke="${c}" stroke-width="3"/>` + [.3, .5, .7].map(t => `<path d="M${x - w * .42},${y - hh * (1 - t)} h${w * .34} M${x + w * .08},${y - hh * (1 - t)} h${w * .34}" stroke="${P.grayL}" stroke-width="1.6"/>`).join(""));
  h.newspaper = (x, y, w = 70, hh = 50) => k.R(x - w / 2, y - hh, w, hh, P.white, 2) + k.D(`<rect x="${x - w / 2 + 5}" y="${y - hh + 5}" width="${w - 10}" height="8" fill="${P.dark}"/><rect x="${x - w / 2 + 5}" y="${y - hh + 17}" width="${w * .4}" height="16" fill="${P.blueL}"/>` + [0, 1, 2, 3].map(i => `<path d="M${x + 2},${y - hh + 19 + i * 6} h${w / 2 - 8} M${x - w / 2 + 5},${y - hh + 39 + (i % 2) * 5} h${w - 10}" stroke="${P.gray}" stroke-width="1.6"/>`).join("") + `<path d="M${x},${y - hh} V${y}" stroke="${P.grayL}" stroke-width="1.4"/>`);
  h.rug = (x, y, w) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 10}" fill="${P.rose}" opacity=".7"/>`);
  h.armchair = (x, y, c = P.red) => k.R(x - 40, y - 96, 80, 66, c, 16) + k.R(x - 50, y - 62, 22, 52, c, 10) + k.R(x + 28, y - 62, 22, 52, c, 10) + k.R(x - 32, y - 46, 64, 28, c, 8) + k.R(x - 42, y - 10, 8, 10, P.wood, 2) + k.R(x + 34, y - 10, 8, 10, P.wood, 2);
  h.tv = (x, y, w = 90, scr = P.blueL) => k.R(x - w / 2 - 4, y - 14, w + 8, 14, P.wood, 3) + k.R(x - w / 2, y - 14 - w * .6, w, w * .58, P.dark, 4) + k.D(`<rect x="${x - w / 2 + 5}" y="${y - 9 - w * .6}" width="${w - 10}" height="${w * .58 - 10}" rx="2" fill="${scr}"/>`);
  h.frame = (x, y, w, hh, inner, c = P.woodL) => k.R(x, y, w, hh, c, 3) + k.flat(`<rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${hh - 10}" fill="${P.cream}"/>`) + (inner || "");
  h.door = (x, y, w = 64, hh = 140, c = P.woodL) => k.door(x, y, w, hh, c);
  h.tub = (x, y, w = 130) => k.R(x + 12, y - 10, 10, 10, P.gold, 2) + k.R(x + w - 22, y - 10, 10, 10, P.gold, 2) + k.P(`M${x},${y - 56} h${w} v10 q0,36 -30,36 h${-(w - 60)} q-30,0 -30,-36Z`, P.white) + k.R(x - 4, y - 60, w + 8, 8, P.grayL, 4);
  h.bubbles = (pts) => k.D(pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${P.blueL}" stroke-width="1.6"/>`).join(""));
  h.mop = (x, y) => k.L(`M${x},${y - 110} L${x + 14},${y - 8}`, P.woodL, 5) + k.P(`M${x + 2},${y - 12} h26 l6,12 h-38Z`, P.blueL);
  h.bucket = (x, y, c = P.blue2) => k.P(`M${x - 20},${y - 34} h40 l-5,34 h-30Z`, c) + k.line(`M${x - 18},${y - 34} q18,-22 36,0`, P.grayD, 2.4) + k.E(x, y - 34, 20, 4, P.blueL);
  h.washer = (x, y, w = 76) => k.R(x, y - w * 1.1, w, w * 1.1, P.white, 6) + k.D(`<path d="M${x + 4},${y - w * .88} h${w - 8}" stroke="${P.grayL}" stroke-width="2"/><circle cx="${x + w * .72}" cy="${y - w * .99}" r="4" fill="${P.grayD}"/><rect x="${x + 8}" y="${y - w * 1.03}" width="${w * .36}" height="7" rx="2" fill="${P.blueL}"/>`) + k.C(x + w / 2, y - w * .44, w * .32, P.gray) + k.C(x + w / 2, y - w * .44, w * .25, P.blueL) + k.D(`<path d="M${x + w * .34},${y - w * .4} q${w * .08},${-w * .12} ${w * .16},0 q${w * .08},${w * .1} ${w * .16},-${w * .02}" stroke="${P.red2}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + w * .36},${y - w * .5} q${w * .1},${w * .06} ${w * .26},${-w * .02}" stroke="${P.gold}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  h.basket = (x, y, w = 60) => k.E(x - w * .2, y - w * .5, w * .22, w * .12, P.red2, -10) + k.E(x + w * .15, y - w * .52, w * .24, w * .12, P.blue2, 14) + k.P(`M${x - w / 2},${y - w * .5} h${w} l${-w * .08},${w * .5} h${-w * .84}Z`, P.tan) + k.D(`<path d="M${x - w * .4},${y - w * .32} h${w * .8} M${x - w * .38},${y - w * .16} h${w * .76}" stroke="${P.brown}" stroke-width="2"/>`);
  h.wateringCan = (x, y, s = 1, c = P.teal) => k.L(`M${x + 18 * s},${y - 22 * s} L${x + 44 * s},${y - 42 * s}`, c, 6 * s) + k.L(`M${x - 18 * s},${y - 36 * s} q${-6 * s},${-22 * s} ${16 * s},${-20 * s}`, c, 5 * s) + k.R(x - 22 * s, y - 38 * s, 42 * s, 38 * s, c, 6) + k.E(x + 46 * s, y - 44 * s, 5 * s, 7 * s, c, 40);
  h.drops = (pts) => k.D(pts.map(([x, y]) => `<path d="M${x},${y - 5} q4,5 0,8 q-4,-3 0,-8Z" fill="${P.blue2}"/>`).join(""));
  h.pottedPlant = (x, y, s = 1, flower = null) => k.plant(x, y, s) + (flower ? k.C(x, y - 70 * s, 8 * s, flower) + k.C(x, y - 70 * s, 3.5 * s, P.gold) : "");
  h.flower = (x, y, s = 1, c = P.pink) => k.L(`M${x},${y} V${y - 30 * s}`, P.leafD, 3 * s) + k.E(x + 6 * s, y - 12 * s, 6 * s, 3 * s, P.leaf, -30) + [0, 1, 2, 3, 4].map(i => { const a = i * Math.PI * 2 / 5; return k.C(r2(x + sin(a) * 7 * s), r2(y - 34 * s - cos(a) * 7 * s), 5.5 * s, c); }).join("") + k.C(x, y - 34 * s, 4.5 * s, P.gold);
  h.toyBlocks = (x, y) => k.R(x - 30, y - 22, 22, 22, P.red2, 3) + k.R(x - 6, y - 22, 22, 22, P.blue2, 3) + k.R(x - 18, y - 44, 22, 22, P.gold, 3) + k.D(`<text x="${x - 19}" y="${y - 6}" font-size="14" font-weight="800" fill="#fff" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">A</text><text x="${x + 5}" y="${y - 6}" font-size="14" font-weight="800" fill="#fff" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">B</text>`);

  // ---------- out & about ----------
  h.bike = (x, y, s = 1, c = P.teal) => {
    const R = 20 * s, ax = x - 34 * s, fx = x + 34 * s, ay = y - R;
    return k.L(ring(ax, ay, R), P.dark, 5 * s) + k.L(ring(fx, ay, R), P.dark, 5 * s) + k.D(`<path d="M${ax},${ay - R} V${ay + R} M${ax - R},${ay} H${ax + R} M${fx},${ay - R} V${ay + R} M${fx - R},${ay} H${fx + R}" stroke="${P.gray}" stroke-width="1.2"/>`)
      + k.L(`M${ax},${ay} L${x - 4 * s},${ay} L${x - 12 * s},${ay - 34 * s} M${x - 4 * s},${ay} L${x + 24 * s},${ay - 30 * s} L${x - 10 * s},${ay - 30 * s} M${fx},${ay} L${x + 22 * s},${ay - 44 * s} M${ax},${ay} L${x - 12 * s},${ay - 32 * s}`, c, 4.5 * s)
      + k.L(`M${x + 14 * s},${ay - 46 * s} h${14 * s}`, P.dark, 4 * s) + k.R(x - 22 * s, ay - 40 * s, 22 * s, 7 * s, P.dark, 3);
  };
  h.bus = (x, y, s = 1, c = P.gold) => k.R(x - 72 * s, y - 78 * s, 144 * s, 64 * s, c, 10 * s) + [0, 1, 2, 3].map(i => k.R(x - 64 * s + i * 30 * s, y - 70 * s, 24 * s, 22 * s, P.blueL, 3)).join("") + k.R(x + 54 * s, y - 70 * s, 12 * s, 48 * s, P.blueL, 3)
    + k.D(`<path d="M${x - 72 * s},${y - 38 * s} h${144 * s}" stroke="${P.white}" stroke-width="${4 * s}"/><circle cx="${x + 68 * s}" cy="${y - 24 * s}" r="${4 * s}" fill="${P.paper}"/>`) + k.C(x - 42 * s, y - 14 * s, 13 * s, P.dark) + k.C(x + 40 * s, y - 14 * s, 13 * s, P.dark) + k.D(`<circle cx="${x - 42 * s}" cy="${y - 14 * s}" r="${5 * s}" fill="${P.grayL}"/><circle cx="${x + 40 * s}" cy="${y - 14 * s}" r="${5 * s}" fill="${P.grayL}"/>`);
  h.busStop = (x, y) => k.L(`M${x},${y} V${y - 120}`, P.grayD, 5) + k.C(x, y - 128, 17, P.blue2) + k.D(`<rect x="${x - 10}" y="${y - 136}" width="20" height="13" rx="3" fill="#fff"/><circle cx="${x - 6}" cy="${y - 121}" r="2.5" fill="#fff"/><circle cx="${x + 6}" cy="${y - 121}" r="2.5" fill="#fff"/>`);
  h.umbrella = (x, y, s = 1, c = P.red2, open = true) => open ? k.L(`M${x},${y - 34 * s} V${y + 46 * s} q0,${8 * s} ${-8 * s},${8 * s} q${-6 * s},0 ${-6 * s},${-6 * s}`, P.dark, 3.5 * s)
      + k.P(`M${x - 40 * s},${y} Q${x - 40 * s},${y - 40 * s} ${x},${y - 40 * s} Q${x + 40 * s},${y - 40 * s} ${x + 40 * s},${y} Q${x + 30 * s},${y - 8 * s} ${x + 20 * s},${y} Q${x + 10 * s},${y - 8 * s} ${x},${y} Q${x - 10 * s},${y - 8 * s} ${x - 20 * s},${y} Q${x - 30 * s},${y - 8 * s} ${x - 40 * s},${y}Z`, c)
      + k.D(`<path d="M${x},${y - 40 * s} Q${x - 14 * s},${y - 24 * s} ${x - 20 * s},${y} M${x},${y - 40 * s} Q${x + 14 * s},${y - 24 * s} ${x + 20 * s},${y}" fill="none" stroke="#0002" stroke-width="2"/>`)
    : k.L(`M${x},${y - 30 * s} V${y + 40 * s} q0,${8 * s} ${-8 * s},${8 * s}`, P.dark, 3.5 * s) + k.P(`M${x - 7 * s},${y - 24 * s} L${x},${y + 26 * s} L${x + 7 * s},${y - 24 * s} Q${x},${y - 32 * s} ${x - 7 * s},${y - 24 * s}Z`, c);
  h.puddle = (x, y, w) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 9}" fill="${P.blue2}" opacity=".7"/><ellipse cx="${x - w * .1}" cy="${y - 1}" rx="${w / 5}" ry="${w / 30}" fill="#fff" opacity=".5"/>`);
  h.suitcase = (x, y, s = 1, c = P.teal) => k.L(`M${x - 12 * s},${y - 60 * s} v-10 h${24 * s} v10`, P.dark, 4 * s) + k.R(x - 26 * s, y - 62 * s, 52 * s, 58 * s, c, 7) + k.D(`<path d="M${x - 12 * s},${y - 58 * s} V${y - 8 * s} M${x + 12 * s},${y - 58 * s} V${y - 8 * s}" stroke="#0003" stroke-width="${3 * s}"/>`) + k.C(x - 16 * s, y - 3 * s, 4 * s, P.dark) + k.C(x + 16 * s, y - 3 * s, 4 * s, P.dark);
  h.briefcase = (x, y, s = 1) => k.L(`M${x - 9 * s},${y - 30 * s} v${-7 * s} h${18 * s} v${7 * s}`, P.brownD, 4 * s) + k.R(x - 24 * s, y - 32 * s, 48 * s, 32 * s, P.brownD, 4) + k.D(`<path d="M${x - 24 * s},${y - 20 * s} h${48 * s}" stroke="${P.brown}" stroke-width="2"/><rect x="${x - 4 * s}" y="${y - 23 * s}" width="${8 * s}" height="6" fill="${P.gold}"/>`);
  h.box = (x, y, w = 56, hh = 40) => k.R(x - w / 2, y - hh, w, hh, P.tan, 3) + k.P(`M${x - w / 2},${y - hh} l-10,-12 h${w * .4} l8,12Z M${x + w / 2},${y - hh} l10,-12 h${-w * .4} l-8,12Z`, P.yellow);
  h.storefront = (x, y, w, hh, o = {}) => {
    const c = o.col || P.red, aw = o.awn || P.red2;
    let g = k.R(x, y - hh, w, hh, c, 0) + k.R(x - 4, y - hh - 4, w + 8, 26, P.paper, 3);
    if (o.name) g += k.text(x + w / 2, y - hh + 15, o.name, 15, P.ink);
    g += k.P(`M${x - 6},${y - hh + 24} h${w + 12} l-8,24 h${-(w - 4)}Z`, aw) + k.D([...Array(Math.floor(w / 24))].map((_, i) => `<path d="M${x + 6 + i * 24},${y - hh + 24} v24" stroke="#fff" stroke-width="9" opacity=".7"/>`).join(""));
    g += k.R(x + 10, y - hh + 56, w * .5, hh - 80, P.blueL, 3) + k.R(x + w * .62, y - hh + 56, w * .3, hh - 56, P.brownD, 3) + k.C(x + w * .66 + 4, y - (hh - 56) / 2, 3, P.gold);
    return g;
  };
  h.mountain = (x, y, w, hh, c = P.grayD) => k.P(`M${x - w / 2},${y} L${x},${y - hh} L${x + w / 2},${y}Z`, c) + k.P(`M${x - w * .14},${y - hh * .72} L${x},${y - hh} L${x + w * .14},${y - hh * .72} l${-w * .07},${hh * .08} l${-w * .07},${-hh * .06} l${-w * .07},${hh * .06}Z`, P.white);
  h.xmasTree = (x, y, s = 1) => k.R(x - 8 * s, y - 20 * s, 16 * s, 20 * s, P.trunk, 2) + [[0, 86, 50], [-26, 66, 40], [-48, 46, 30]].map(([dy, hw, hh]) => k.P(`M${x - hw * s * .62},${y - 18 * s + dy * s} L${x},${y - 18 * s + dy * s - hh * 2 * s} L${x + hw * s * .62},${y - 18 * s + dy * s}Z`, P.leafD)).join("")
    + [[-20, -40, P.red2], [16, -52, P.gold], [-6, -76, P.blue2], [22, -30, P.purple], [-26, -24, P.gold], [8, -100, P.red2]].map(([dx, dy, c]) => k.C(x + dx * s, y + dy * s, 5 * s, c)).join("")
    + k.P(`M${x},${y - 150 * s} l${4 * s},${8 * s} l${9 * s},${1 * s} l${-7 * s},${6 * s} l${2 * s},${9 * s} l${-8 * s},${-5 * s} l${-8 * s},${5 * s} l${2 * s},${-9 * s} l${-7 * s},${-6 * s} l${9 * s},${-1 * s}Z`, P.gold);
  h.trophy = (x, y, s = 1) => k.L(`M${x - 18 * s},${y - 56 * s} q${-16 * s},0 ${-12 * s},${14 * s} q${4 * s},${10 * s} ${14 * s},${10 * s} M${x + 18 * s},${y - 56 * s} q${16 * s},0 ${12 * s},${14 * s} q${-4 * s},${10 * s} ${-14 * s},${10 * s}`, P.gold, 5 * s)
    + k.P(`M${x - 22 * s},${y - 62 * s} h${44 * s} q0,${34 * s} ${-22 * s},${38 * s} q${-22 * s},${-4 * s} ${-22 * s},${-38 * s}Z`, P.gold) + k.R(x - 5 * s, y - 26 * s, 10 * s, 14 * s, P.gold, 1) + k.R(x - 18 * s, y - 14 * s, 36 * s, 14 * s, P.brownD, 3);
  h.picnic = (x, y, w = 150) => k.P(`M${x - w / 2},${y} L${x - w / 2 + 24},${y - 30} H${x + w / 2 + 6} L${x + w / 2 - 18},${y}Z`, P.red2) + k.D([...Array(5)].map((_, i) => `<path d="M${x - w / 2 + 12 + i * w / 5},${y} l24,-30" stroke="#fff" stroke-width="5" opacity=".6"/>`).join("") + `<path d="M${x - w / 2 + 12},${y - 15} H${x + w / 2 - 6}" stroke="#fff" stroke-width="5" opacity=".6"/>`);
  h.hamper = (x, y) => k.L(`M${x - 18},${y - 28} q18,-26 36,0`, P.brown, 4) + k.R(x - 24, y - 30, 48, 30, P.tan, 4) + k.D(`<path d="M${x - 24},${y - 18} h48 M${x - 24},${y - 8} h48" stroke="${P.brown}" stroke-width="2"/>`);
  h.icecream = (x, y, s = 1, c = P.rose) => k.P(`M${x - 12 * s},${y - 30 * s} h${24 * s} l${-12 * s},${36 * s}Z`, P.tan) + k.C(x, y - 34 * s, 12 * s, c) + k.C(x, y - 50 * s, 10 * s, P.cream) + k.D(`<path d="M${x - 8 * s},${y - 26 * s} l${12 * s},${14 * s} M${x + 8 * s},${y - 26 * s} l${-12 * s},${14 * s}" stroke="${P.brown}" stroke-width="1.6"/>`);
  h.ering = (x, y, rx, ry) => `M${x - rx},${y} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0`;
  h.racket = (x, y, s = 1, rot = -30) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 3 * s, y, 6 * s, 30 * s, P.dark, 2) + k.D(`<ellipse cx="${x}" cy="${y - 22 * s}" rx="${15 * s}" ry="${20 * s}" fill="${P.white}" opacity=".5"/><path d="M${x - 12 * s},${y - 32 * s} h${24 * s} M${x - 15 * s},${y - 22 * s} h${30 * s} M${x - 12 * s},${y - 12 * s} h${24 * s} M${x - 6 * s},${y - 41 * s} v${38 * s} M${x + 6 * s},${y - 41 * s} v${38 * s}" stroke="${P.grayD}" stroke-width="1.2"/>`) + k.L(h.ering(x, y - 22 * s, 16 * s, 21 * s), P.red2, 4.5 * s));
  h.tennisBall = (x, y, r = 7) => k.C(x, y, r, P.gold) + k.D(`<path d="M${x - r * .7},${y - r * .7} q${r * .7},${r * .7} 0,${r * 1.4} M${x + r * .7},${y - r * .7} q${-r * .7},${r * .7} 0,${r * 1.4}" fill="none" stroke="#fff" stroke-width="1.4"/>`);
  h.dumbbell = (x, y, s = 1) => k.R(x - 24 * s, y - 3 * s, 48 * s, 6 * s, P.grayD, 2) + k.R(x - 26 * s, y - 13 * s, 10 * s, 26 * s, P.dark, 3) + k.R(x + 16 * s, y - 13 * s, 10 * s, 26 * s, P.dark, 3);
  h.goal = (x, y, w = 80, hh = 70) => k.D([...Array(6)].map((_, i) => `<path d="M${x + i * w / 5},${y - hh} V${y} M${x},${y - hh + i * hh / 5} H${x + w}" stroke="#fff" stroke-width="1.4" opacity=".8"/>`).join("")) + k.L(`M${x},${y} V${y - hh} H${x + w} V${y}`, P.white, 6);
  h.house = (x, y, w, hh, c = P.yellow) => k.R(x, y - hh, w, hh, c, 0) + k.P(`M${x - 10},${y - hh} L${x + w / 2},${y - hh - 50} L${x + w + 10},${y - hh}Z`, P.red);
  h.shower = (x, y) => k.L(`M${x + 70},${y - 200} v-10 h-50 v20`, P.gray, 5) + k.E(x + 20, y - 186, 16, 6, P.gray) + k.D([...Array(9)].map((_, i) => `<path d="M${x + 8 + i * 3},${y - 178 + (i % 3) * 8} l${(i - 4) * 1.5},16" stroke="${P.blue2}" stroke-width="2.4" stroke-linecap="round"/>`).join(""));
  h.fireworks = (x, y, r, c) => k.D([...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${r2(x + sin(a) * r * .35)},${r2(y - cos(a) * r * .35)} L${r2(x + sin(a) * r)},${r2(y - cos(a) * r)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="${r2(x + sin(a) * r * 1.15)}" cy="${r2(y - cos(a) * r * 1.15)}" r="2" fill="${c}"/>`; }).join(""));
  h.telescope = (x, y) => k.L(`M${x},${y - 70} L${x - 26},${y} M${x},${y - 70} L${x + 26},${y} M${x},${y - 70} V${y}`, P.dark, 4) + k.g(`rotate(-32 ${x} ${y - 74})`, k.R(x - 44, y - 84, 88, 20, P.blue, 6) + k.R(x + 38, y - 88, 14, 28, P.blue, 4) + k.R(x - 52, y - 80, 10, 12, P.dark, 3));
  h.phone = (x, y, s = 1) => k.R(x - 7 * s, y - 13 * s, 14 * s, 26 * s, P.dark, 3) + k.D(`<rect x="${x - 5 * s}" y="${y - 10 * s}" width="${10 * s}" height="18" rx="1" fill="${P.blueL}"/>`);
  h.money = (x, y, s = 1) => k.R(x - 22 * s, y - 13 * s, 44 * s, 26 * s, P.leaf, 3) + k.D(`<rect x="${x - 18 * s}" y="${y - 9 * s}" width="${36 * s}" height="${18 * s}" rx="2" fill="none" stroke="${P.wallGreen}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${6 * s}" fill="${P.wallGreen}"/>`);
  h.backpack = (x, y, c = P.red2) => k.R(x - 16, y - 40, 32, 40, c, 8) + k.R(x - 11, y - 20, 22, 14, c, 4) + k.D(`<path d="M${x - 11},${y - 20} h22" stroke="#0003" stroke-width="2"/>`);
  h.paintCan = (x, y, c = P.teal) => k.R(x - 18, y - 36, 36, 36, P.grayL, 3) + k.E(x, y - 36, 18, 5, c) + k.line(`M${x - 18},${y - 34} q18,-24 36,0`, P.grayD, 2) + k.R(x - 18, y - 26, 36, 12, c, 0);
  h.roller = (x, y, c = P.teal) => k.L(`M${x},${y} v-30 h18 v-14`, P.dark, 4) + k.R(x - 4, y - 58, 44, 16, c, 6);
  h.ladder = (x, y, hh = 120) => k.L(`M${x},${y} L${x + 14},${y - hh} M${x + 40},${y} L${x + 26},${y - hh}`, P.gray, 5) + k.D([...Array(5)].map((_, i) => `<path d="M${x + 2 + i * 2.5},${y - 18 - i * 22} H${x + 38 - i * 2.5}" stroke="${P.gray}" stroke-width="4"/>`).join(""));
  h.board = (x, y, w, hh, lines = "") => k.R(x, y, w, hh, P.woodL, 4) + k.flat(`<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${hh - 12}" fill="${P.leafD}"/>`) + lines;
  h.schoolDesk = (x, y, w = 70) => k.R(x - w / 2, y - 66, w, 10, P.woodL, 3) + k.R(x - w / 2 + 6, y - 56, 6, 56, P.grayD, 2) + k.R(x + w / 2 - 12, y - 56, 6, 56, P.grayD, 2);
  h.paper = (x, y, w = 40, hh = 30, mark = "") => k.R(x - w / 2, y - hh, w, hh, P.white, 2) + k.D([.3, .5, .7].map(t => `<path d="M${x - w * .36},${y - hh * (1 - t)} h${w * .5}" stroke="${P.gray}" stroke-width="1.6"/>`).join("")) + (mark ? k.text(x + w * .28, y - hh * .38, mark, hh * .42, P.red2) : "");
  h.scarf = (x, y, u = 1, c = P.red2) => k.R(x - 22 * u, y - 104 * u, 44 * u, 11 * u, c, 5) + k.R(x + 6 * u, y - 100 * u, 10 * u, 30 * u, c, 4);
  h.beanie = (x, hy, r, c = P.red2) => k.P(`M${x - r * 1.04},${hy - r * .2} A${r * 1.04},${r * 1.04} 0 0 1 ${x + r * 1.04},${hy - r * .2}Z`, c) + k.R(x - r * 1.1, hy - r * .36, r * 2.2, r * .34, P.white, 4) + k.C(x, hy - r * 1.1, r * .26, P.white);
  h.sweat = (pts) => k.D(pts.map(([x, y]) => `<path d="M${x},${y - 6} q5,6 0,9 q-5,-3 0,-9Z" fill="${P.blueL}" stroke="${P.blue2}" stroke-width="1"/>`).join(""));
  h.zzz = (x, y, s = 1) => k.text(x, y, "z", 14 * s, P.blue, 800) + k.text(x + 10 * s, y - 12 * s, "z", 18 * s, P.blue, 800) + k.text(x + 22 * s, y - 28 * s, "Z", 22 * s, P.blue, 800);
  h.think = (x, y, w, hh, inner = "", from = null) => (from ? k.C(from[0], from[1], 4, P.white) + k.C((from[0] * 2 + x) / 3, (from[1] * 2 + y + hh / 2) / 3, 6, P.white) : "") + k.E(x, y + hh / 2, w / 2, hh / 2, P.white) + inner;
  h.calloutRing = (x, y, r) => k.C(x, y, r + 4, P.gold) + k.C(x, y, r, P.paper);
  return h;
};

// ---------- group helpers ----------
const G = (k) => {
  const h = H(k), P = k.PAL, r1 = (v) => Math.round(v * 10) / 10;
  // the "?" badge: gold ring, white disc, bold blue "?"
  h.qm = (x, y, r = 17) => k.C(x, y, r + 3.5, P.gold) + k.C(x, y, r, P.white) + k.text(x, y + r * .55, "?", r * 1.55, P.blue, 900);
  // the "+" badge for y / también / además
  h.plus = (x, y, r = 15) => k.C(x, y, r, P.gold) + k.R(x - r * .6, y - r * .16, r * 1.2, r * .32, P.white, 2) + k.R(x - r * .16, y - r * .6, r * .32, r * 1.2, P.white, 2);
  // thought bubble with a tail toward a head and a picture inside; q adds the "?" badge on its left edge
  h.ask = (x, y, w, hh, from, inner = "", q = true) => h.think(x, y, w, hh, inner, from) + (q ? h.qm(x - w / 2 + 4, y + 10, 15) : "");
  // fat paper arrow pointing right (cause -> effect)
  h.fat = (x, y, len = 46, c = P.red2) => k.P(`M${x},${y - 7} h${len - 16} v-9 l16,16 l-16,16 v-9 h${-(len - 16)}Z`, c);
  // dashed pointing line from a hand to a target, with an arrowhead (detail only)
  h.dash = (x1, y1, x2, y2, c = P.red2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 10; return k.D(`<path d="M${x1},${y1} L${x2},${y2}" stroke="${c}" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M${r1(x2 - L * Math.cos(a - .5))},${r1(y2 - L * Math.sin(a - .5))} L${x2},${y2} L${r1(x2 - L * Math.cos(a + .5))},${r1(y2 - L * Math.sin(a + .5))}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`); };
  h.halo = (x, y, rx, ry) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${P.gold}" opacity=".45"/>`);
  h.snowflake = (x, y, r = 16, c = P.blue2) => k.line([0, 1, 2].map(i => { const a = i * Math.PI / 3; return `M${r1(x - Math.cos(a) * r)},${r1(y - Math.sin(a) * r)} L${r1(x + Math.cos(a) * r)},${r1(y + Math.sin(a) * r)}`; }).join(" "), c, r * .2);
  h.cross = (x, y, r = 14) => k.D(`<path d="M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}" stroke="${P.red2}" stroke-width="${r * .38}" stroke-linecap="round"/>`);
  h.ok = (x, y, r = 12) => k.D(`<path d="M${x - r},${y} l${r * .7},${r * .75} l${r * 1.3},${r * -1.5}" fill="none" stroke="${P.leafD}" stroke-width="${r * .4}" stroke-linecap="round" stroke-linejoin="round"/>`);
  h.stick = (x, y1, y2, c, w) => k.R(x - w / 2, Math.min(y1, y2), w, Math.abs(y2 - y1), c, w / 2);
  // hands of k.person: [x, y] of the hand for arm a on side 0 (left) / 1 (right)
  const ENDS = { down: [30, 52], up: [40, 142], out: [62, 94], hold: [12, 74], wave: [48, 134], mouth: [6, 112], front: [40, 80], back: [44, 64], point: [64, 108], hip: [30, 70], head: [14, 140] };
  h.handAt = (o, side, a) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1), sg = side ? 1 : -1, [ex, ey] = ENDS[a]; return [o.x + sg * (a === "mouth" || a === "head" ? -ex : ex) * u, o.y - ey * u]; };
  h.headAt = (o) => { const u = (o.s || 1) * (o.age === "kid" ? .8 : 1); return [o.x, o.y - 124 * u, (o.age === "kid" ? 25 : 22) * u]; };
  h.who = (o) => k.person(o);

  // ---------- things ----------
  h.tee = (x, y, s = 1, c = P.red2) => k.P(`M${x - 10 * s},${y - 40 * s} q${10 * s},${8 * s} ${20 * s},0 l${16 * s},${8 * s} l${-6 * s},${14 * s} l${-8 * s},${-4 * s} v${30 * s} h${-24 * s} v${-30 * s} l${-8 * s},${4 * s} l${-6 * s},${-14 * s}Z`, c) + k.D(`<path d="M${x - 4 * s},${y - 30 * s} h${8 * s} M${x - 4 * s},${y - 24 * s} h${8 * s}" stroke="#fff8" stroke-width="2"/><circle cx="${x}" cy="${y - 20 * s}" r="${1.6 * s}" fill="#fff9"/><circle cx="${x}" cy="${y - 12 * s}" r="${1.6 * s}" fill="#fff9"/>`);
  h.hanger = (x, y, s = 1) => k.line(`M${x},${y - 46 * s} q0,-8 5,-8 q5,0 4,5 M${x},${y - 46 * s} l${-14 * s},${8 * s} M${x},${y - 46 * s} l${14 * s},${8 * s}`, P.grayD, 2.4);
  h.mirror = (x, y, w, hh) => k.R(x, y, w, hh, P.woodL, w / 2) + k.flat(`<rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${hh - 14}" rx="${w / 2 - 7}" fill="${P.blueL}"/><path d="M${x + w * .3},${y + hh * .25} l${w * .25},${-hh * .1} M${x + w * .3},${y + hh * .38} l${w * .35},${-hh * .14}" stroke="#fff" stroke-width="3" opacity=".7"/>`);
  h.teaCup = (x, y, s = 1, tea = P.tan) => k.E(x, y, 26 * s, 6 * s, P.white) + k.L(`M${x + 14 * s},${y - 20 * s} q${12 * s},-2 ${10 * s},${9 * s} q${-2 * s},${7 * s} ${-12 * s},${6 * s}`, P.white, 4 * s) + k.P(`M${x - 18 * s},${y - 24 * s} h${36 * s} q0,${20 * s} ${-18 * s},${22 * s} q${-18 * s},${-2 * s} ${-18 * s},${-22 * s}Z`, P.white) + k.E(x, y - 24 * s, 17 * s, 4 * s, tea);
  h.teaBag = (x, y, s = 1) => k.line(`M${x - 6 * s},${y - 26 * s} q${-6 * s},${-12 * s} ${-18 * s},${-4 * s}`, P.grayD, 1.4) + k.R(x - 32 * s, y - 34 * s, 10 * s, 12 * s, P.gold, 2);
  h.steamUp = (x, y, s = 1) => k.line(`M${x - 6 * s},${y} q-5,-7 0,-14 q5,-7 0,-14 M${x + 6 * s},${y - 2} q-5,-7 0,-14 q5,-7 0,-14`, "#ffffffdd", 3);
  h.fridgeOpen = (x, y, w = 90, hh = 160, food = false) => {
    let g = k.R(x, y - hh, w, hh, P.white, 8) + k.flat(`<rect x="${x + 7}" y="${y - hh + 7}" width="${w - 14}" height="${hh - 14}" rx="4" fill="${P.cream}"/>`)
      + [0.3, 0.55, 0.8].map(t => k.R(x + 7, y - hh + hh * t, w - 14, 4, P.grayL, 1)).join("")
      + k.P(`M${x + w},${y - hh + 2} L${x + w + 34},${y - hh + 16} L${x + w + 34},${y - 14} L${x + w},${y - 2}Z`, P.grayL)
      + k.D(`<rect x="${x + w + 8}" y="${y - hh * .7}" width="20" height="5" rx="2" fill="${P.white}"/><rect x="${x + w + 8}" y="${y - hh * .4}" width="20" height="5" rx="2" fill="${P.white}"/>`)
      + k.flat(`<rect x="${x + 7}" y="${y - hh + 7}" width="${w - 14}" height="14" fill="#fff" opacity=".6"/>`);
    return g + food;
  };
  h.horse = (x, base, s = 1, c = P.brown, mane = P.brownD) => {
    const L = (dx, w = 11) => k.R(x + dx * s, base - 64 * s, w * s, 62 * s, c, 4) + k.R(x + dx * s - 1, base - 8 * s, (w + 2) * s, 8 * s, P.dark, 2);
    return k.L(`M${x - 50 * s},${base - 96 * s} q${-22 * s},${8 * s} ${-18 * s},${44 * s}`, mane, 9 * s)
      + L(-46) + L(-30) + L(26) + L(42)
      + k.E(x, base - 86 * s, 58 * s, 30 * s, c)
      + k.P(`M${x + 30 * s},${base - 104 * s} L${x + 52 * s},${base - 156 * s} L${x + 74 * s},${base - 146 * s} L${x + 58 * s},${base - 92 * s}Z`, c)
      + k.P(`M${x + 50 * s},${base - 160 * s} q${10 * s},${-10 * s} ${26 * s},${-4 * s} l${30 * s},${22 * s} q${6 * s},${10 * s} ${-4 * s},${16 * s} q${-14 * s},${4 * s} ${-26 * s},${-6 * s}Z`, c)
      + k.P(`M${x + 56 * s},${base - 162 * s} l${2 * s},${-14 * s} l${8 * s},${10 * s}Z`, c)
      + k.P(`M${x + 50 * s},${base - 158 * s} q${-6 * s},${30 * s} ${-22 * s},${56 * s} l${8 * s},${4 * s} q${16 * s},${-26 * s} ${22 * s},${-56 * s}Z`, mane)
      + k.D(`<circle cx="${x + 74 * s}" cy="${base - 152 * s}" r="${3 * s}" fill="${P.ink}"/><circle cx="${x + 98 * s}" cy="${base - 130 * s}" r="${2 * s}" fill="${P.ink}"/>`);
  };
  h.radio = (x, y, s = 1, c = P.red2) => k.L(`M${x - 20 * s},${y - 40 * s} L${x + 14 * s},${y - 66 * s}`, P.grayD, 3) + k.R(x - 34 * s, y - 42 * s, 68 * s, 42 * s, c, 8) + k.C(x - 14 * s, y - 20 * s, 13 * s, P.dark) + k.D(`<circle cx="${x - 14 * s}" cy="${y - 20 * s}" r="${6 * s}" fill="${P.grayD}"/><rect x="${x + 6 * s}" y="${y - 34 * s}" width="${22 * s}" height="${10 * s}" rx="2" fill="${P.paper}"/><circle cx="${x + 12 * s}" cy="${y - 12 * s}" r="${4 * s}" fill="${P.paper}"/><circle cx="${x + 24 * s}" cy="${y - 12 * s}" r="${4 * s}" fill="${P.paper}"/>`);
  h.shoe = (x, y, c = P.red2, s = 1) => k.P(`M${x - 18 * s},${y} v${-12 * s} q0,${-8 * s} ${8 * s},${-8 * s} h${6 * s} q${4 * s},${8 * s} ${12 * s},${8 * s} q${12 * s},0 ${12 * s},${12 * s}Z`, c) + k.R(x - 19 * s, y - 3 * s, 40 * s, 4 * s, P.white, 2);
  h.orange = (x, y, r = 16) => k.C(x, y, r, P.orange) + k.E(x + r * .3, y - r * 1.02, r * .38, r * .18, P.leaf, -25) + k.D(`<circle cx="${x}" cy="${y - r * .8}" r="${r * .1}" fill="${P.brownD}"/>` + [[-.4, -.2], [.3, .1], [-.1, .4], [.45, -.35], [-.5, .3]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .06}" fill="#c96f28"/>`).join("") + `<ellipse cx="${x - r * .38}" cy="${y - r * .35}" rx="${r * .18}" ry="${r * .3}" fill="#fff" opacity=".4"/>`);
  h.vase = (x, y, c = P.blue2) => k.P(`M${x - 14},${y} q-12,-22 -4,-40 h36 q8,18 -4,40Z`, c) + k.R(x - 12, y - 46, 32, 8, c, 3);
  h.post = (x, y, signs) => h.stick(x, y, y - 150, P.wood, 8) + signs.map(([dy, dir, c]) => dir > 0 ? k.P(`M${x - 6},${y - dy - 12} h50 l12,12 l-12,12 h-50Z`, c) : k.P(`M${x + 6},${y - dy - 12} h-50 l-12,12 l12,12 h50Z`, c)).join("");
  h.pin = (x, y, s = 1, c = P.red2) => k.P(`M${x},${y} C${x - 6 * s},${y - 12 * s} ${x - 16 * s},${y - 18 * s} ${x - 16 * s},${y - 30 * s} A${16 * s},${16 * s} 0 0 1 ${x + 16 * s},${y - 30 * s} C${x + 16 * s},${y - 18 * s} ${x + 6 * s},${y - 12 * s} ${x},${y}Z`, c) + k.C(x, y - 30 * s, 6 * s, P.white);
  h.globe = (x, y, r = 24) => k.R(x - 3, y + r, 6, 10, P.grayD, 2) + k.E(x, y + r + 10, 16, 4, P.grayD) + k.C(x, y, r, P.blue2) + k.D(`<path d="M${x - r * .6},${y - r * .5} q${r * .3},${-r * .2} ${r * .5},${r * .1} q${r * .1},${r * .4} ${-r * .2},${r * .5} q${-r * .4},${r * .1} ${-r * .3},${r * .3} q${-r * .3},${-r * .3} 0,${-r * .9}Z M${x + r * .2},${y - r * .2} q${r * .5},${-r * .3} ${r * .6},${r * .2} q0,${r * .5} ${-r * .3},${r * .7} q${-r * .2},${-r * .4} ${-r * .3},${-r * .9}Z" fill="${P.leaf}"/>`) + k.L(`M${x - r - 4},${y + 6} A${r + 4},${r + 4} 0 0 0 ${x + r + 4},${y - 6}`, P.gold, 3);
  h.keys = (x, y, s = 1) => k.L(h.ring(x, y, 7 * s), P.grayD, 2.4) + k.C(x + 8 * s, y + 6 * s, 6 * s, P.gold) + k.R(x + 10 * s, y + 4 * s, 22 * s, 4 * s, P.gold, 1) + k.R(x + 24 * s, y + 7 * s, 3 * s, 5 * s, P.gold, 1) + k.R(x + 29 * s, y + 7 * s, 3 * s, 5 * s, P.gold, 1) + k.C(x - 6 * s, y + 10 * s, 6 * s, P.gray) + k.R(x - 8 * s, y + 12 * s, 4 * s, 18 * s, P.gray, 1);
  h.jar = (x, y, s = 1, c = P.red2) => k.R(x - 20 * s, y - 52 * s, 40 * s, 52 * s, P.blueL, 8) + k.R(x - 16 * s, y - 40 * s, 32 * s, 36 * s, c, 6) + k.R(x - 18 * s, y - 62 * s, 36 * s, 12 * s, P.gold, 3) + k.D(`<path d="M${x - 14 * s},${y - 58 * s} v6 M${x - 6 * s},${y - 58 * s} v6 M${x + 2 * s},${y - 58 * s} v6 M${x + 10 * s},${y - 58 * s} v6" stroke="${P.orange}" stroke-width="1.6"/><rect x="${x - 12 * s}" y="${y - 30 * s}" width="${24 * s}" height="12" rx="2" fill="${P.paper}"/>`);
  h.doghouse = (x, y, w = 110, c = P.red) => k.R(x - w / 2, y - w * .7, w, w * .7, c, 2) + k.P(`M${x - w / 2 - 12},${y - w * .66} L${x},${y - w * 1.12} L${x + w / 2 + 12},${y - w * .66}Z`, P.brownD) + k.P(`M${x - w * .22},${y} v${-w * .3} a${w * .22},${w * .22} 0 0 1 ${w * .44},0 v${w * .3}Z`, P.dark);
  h.carDoorOpen = (x, y, c = P.blue2, s = 1) => k.car(x, y, c, s) + k.R(x - 8 * s, y - 64 * s, 34 * s, 40 * s, P.dark, 3) + k.D(`<rect x="${x - 4 * s}" y="${y - 44 * s}" width="${26 * s}" height="${16 * s}" rx="3" fill="${P.grayD}"/>`)
    + k.P(`M${x + 26 * s},${y - 64 * s} L${x + 70 * s},${y - 84 * s} L${x + 70 * s},${y - 30 * s} L${x + 26 * s},${y - 24 * s}Z`, c) + k.P(`M${x + 30 * s},${y - 62 * s} L${x + 66 * s},${y - 78 * s} L${x + 66 * s},${y - 60 * s} L${x + 30 * s},${y - 48 * s}Z`, P.blueL) + k.R(x + 54 * s, y - 50 * s, 10 * s, 4 * s, P.grayL, 2);
  h.ufo = (x, y, s = 1) => k.E(x, y - 8 * s, 18 * s, 14 * s, P.blueL) + k.E(x, y, 44 * s, 11 * s, P.gray) + k.D([-28, -10, 10, 28].map(d => `<circle cx="${x + d * s}" cy="${y + 1}" r="${3 * s}" fill="${P.gold}"/>`).join("") + `<path d="M${x - 14 * s},${y + 12 * s} l${-10 * s},${26 * s} h${48 * s} l${-10 * s},${-26 * s}Z" fill="${P.sun}" opacity=".45"/>`);
  h.boat = (x, y, s = 1, c = P.red2) => k.P(`M${x - 50 * s},${y - 20 * s} h${100 * s} l${-14 * s},${20 * s} h${-72 * s}Z`, c) + h.stick(x, y - 20 * s, y - 96 * s, P.wood, 4 * s) + k.P(`M${x + 3 * s},${y - 92 * s} L${x + 44 * s},${y - 28 * s} H${x + 3 * s}Z`, P.white) + k.P(`M${x - 3 * s},${y - 80 * s} L${x - 34 * s},${y - 28 * s} H${x - 3 * s}Z`, P.paper);
  h.sunHat = (x, y, s = 1, c = P.yellow, band = P.red2) => k.E(x, y, 34 * s, 9 * s, c) + k.P(`M${x - 20 * s},${y - 2 * s} q0,${-28 * s} ${20 * s},${-28 * s} q${20 * s},0 ${20 * s},${28 * s}Z`, c) + k.R(x - 20 * s, y - 12 * s, 40 * s, 7 * s, band, 2);
  h.hatStand = (x, y, s = 1) => h.stick(x, y, y - 76 * s, P.grayD, 5 * s) + k.E(x, y, 20 * s, 5 * s, P.grayD) + k.C(x, y - 84 * s, 14 * s, P.grayL) + k.E(x, y - 92 * s, 40 * s, 9 * s, P.brownD) + k.R(x - 22 * s, y - 130 * s, 44 * s, 40 * s, P.brownD, 12 * s) + k.R(x - 22 * s, y - 106 * s, 44 * s, 9 * s, P.red2, 2);
  h.cakeStand = (x, y, s = 1, c = P.rose) => h.stick(x, y, y - 20 * s, P.grayL, 8 * s) + k.E(x, y, 22 * s, 5 * s, P.grayL) + k.E(x, y - 20 * s, 40 * s, 6 * s, P.white) + h.cake(x, y - 22 * s, 60 * s, 1, c);
  h.milk = (x, y, s = 1) => k.R(x - 13 * s, y - 40 * s, 26 * s, 40 * s, P.white, 3) + k.P(`M${x - 13 * s},${y - 40 * s} L${x},${y - 54 * s} L${x + 13 * s},${y - 40 * s}Z`, P.blueL) + k.D(`<rect x="${x - 13 * s}" y="${y - 28 * s}" width="${26 * s}" height="${12 * s}" fill="${P.blue2}"/>`);
  h.bag = (x, y, w = 60, hh = 54, c = P.tan) => k.P(`M${x - w / 2},${y - hh} h${w} l${-4},${hh} h${-(w - 8)}Z`, c) + k.D(`<path d="M${x - w / 2 + 2},${y - hh} l4,8 l4,-8 l4,8 l4,-8 l4,8 l4,-8 l4,8 l4,-8 l4,8 l4,-8 l4,8 l4,-8 l4,8 l4,-8" stroke="${P.brown}" stroke-width="1.4" fill="none"/>`);
  h.board = (x, y, w = 110) => k.R(x - w / 2, y - 10, w, 10, P.woodLL, 4) + k.C(x + w / 2 - 8, y - 5, 2.5, P.wood);
  h.knife = (x, y, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 4, y, 8, 26, P.dark, 3) + k.P(`M${x - 4},${y} v-50 q4,-6 8,0 v50Z`, P.grayL));
  h.stall = (x, y, w = 140, c = P.red2) => h.stick(x + 6, y, y - 120, P.wood, 6) + h.stick(x + w - 6, y, y - 120, P.wood, 6) + k.P(`M${x - 6},${y - 120} h${w + 12} l-6,26 h${-w}Z`, c)
    + k.D([...Array(Math.floor(w / 20))].map((_, i) => `<path d="M${x + 6 + i * 20},${y - 118} v22" stroke="#fff" stroke-width="8" opacity=".7"/>`).join("")) + k.R(x - 4, y - 50, w + 8, 50, P.woodL, 3) + k.R(x - 8, y - 56, w + 16, 10, P.wood, 3);
  h.weird = (x, y, s = 1) => k.P(`M${x - 22 * s},${y} q${-6 * s},${-22 * s} ${8 * s},${-26 * s} q${4 * s},${-14 * s} ${16 * s},${-6 * s} q${16 * s},${2 * s} ${16 * s},${18 * s} q${8 * s},${10 * s} ${-2 * s},${14 * s}Z`, P.green) + k.L(`M${x + 6 * s},${y - 30 * s} q${4 * s},${-14 * s} ${14 * s},${-14 * s}`, P.purple, 4 * s) + k.L(`M${x - 8 * s},${y - 26 * s} q${-10 * s},${-10 * s} ${-6 * s},${-20 * s}`, P.purple, 4 * s) + k.D(`<circle cx="${x - 6 * s}" cy="${y - 12 * s}" r="${3 * s}" fill="${P.lilac}"/><circle cx="${x + 8 * s}" cy="${y - 16 * s}" r="${2.6 * s}" fill="${P.lilac}"/><circle cx="${x + 2 * s}" cy="${y - 6 * s}" r="${2 * s}" fill="${P.gold}"/>`);
  h.track = (y) => k.flat(`<rect y="${y}" width="300" height="10" fill="${P.grayD}"/>` + [...Array(16)].map((_, i) => `<rect x="${i * 20 + 4}" y="${y - 4}" width="8" height="18" fill="${P.brownD}"/>`).join("") + `<rect y="${y - 2}" width="300" height="3" fill="${P.gray}"/><rect y="${y + 9}" width="300" height="3" fill="${P.gray}"/>`);
  h.belt = (x, y, w) => k.R(x, y - 16, w, 16, P.dark, 8) + k.D([...Array(Math.floor(w / 18))].map((_, i) => `<path d="M${x + 10 + i * 18},${y - 14} v12" stroke="${P.grayD}" stroke-width="2"/>`).join(""));
  h.cushion = (x, y, w = 60, c = P.gold) => k.R(x - w / 2, y - 26, w, 26, c, 10);
  h.dripping = (x, y, n = 3) => k.D([...Array(n)].map((_, i) => `<path d="M${x + (i - 1) * 6},${y + i * 14} q4,5 0,8 q-4,-3 0,-8Z" fill="${P.blue2}"/>`).join(""));
  h.stain = (x, y, w = 60) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 10}" fill="${P.grayD}" opacity=".35"/>`);
  h.coinRow = (x, y, n = 3) => [...Array(n)].map((_, i) => k.C(x + i * 22, y, 10, P.gold) + k.D(`<circle cx="${x + i * 22}" cy="${y}" r="6.5" fill="none" stroke="${P.orange}" stroke-width="1.6"/>`)).join("");
  h.face = (x, y, r, mood, c = P.gold) => k.C(x, y, r, c) + k.D(`<circle cx="${x - r * .35}" cy="${y - r * .2}" r="${r * .12}" fill="${P.ink}"/><circle cx="${x + r * .35}" cy="${y - r * .2}" r="${r * .12}" fill="${P.ink}"/>`) + k.line(mood === "sad" ? `M${x - r * .4},${y + r * .45} q${r * .4},${-r * .35} ${r * .8},0` : `M${x - r * .4},${y + r * .25} q${r * .4},${r * .4} ${r * .8},0`, P.ink, Math.max(1.6, r * .12));
  h.train = (x, y, s = 1, c = P.red2) => k.R(x - 70 * s, y - 70 * s, 140 * s, 60 * s, c, 12) + [0, 1, 2].map(i => k.R(x - 58 * s + i * 40 * s, y - 60 * s, 30 * s, 22 * s, P.blueL, 3)).join("") + k.C(x - 40 * s, y - 8 * s, 10 * s, P.dark) + k.C(x + 40 * s, y - 8 * s, 10 * s, P.dark);
  h.lampOn = (x, y) => k.flat(`<circle cx="${x}" cy="${y - 128}" r="70" fill="${P.sun}" opacity=".35"/><circle cx="${x}" cy="${y - 128}" r="42" fill="${P.sun}" opacity=".5"/>`) + k.lamp(x, y, P.gold);
  h.snowGround = (o = {}) => `<rect width="300" height="300" fill="${o.sky || P.grayL}"/>` + k.P(`M0,206 C80,190 170,222 300,198 V300 H0Z`, P.white) + k.P(`M0,240 C100,228 200,254 300,236 V300 H0Z`, P.cream) + h.snow(8, 10, 290, 200, 34);
  h.snowman = (x, y, s = 1) => k.C(x, y - 24 * s, 26 * s, P.white) + k.C(x, y - 64 * s, 18 * s, P.white) + k.P(`M${x},${y - 66 * s} l${16 * s},${3 * s} l${-16 * s},${3 * s}Z`, P.orange) + k.R(x - 14 * s, y - 92 * s, 28 * s, 10 * s, P.dark, 2) + k.R(x - 9 * s, y - 106 * s, 18 * s, 16 * s, P.dark, 2) + k.D(`<circle cx="${x - 6 * s}" cy="${y - 70 * s}" r="${2 * s}" fill="${P.ink}"/><circle cx="${x + 6 * s}" cy="${y - 70 * s}" r="${2 * s}" fill="${P.ink}"/><circle cx="${x}" cy="${y - 32 * s}" r="${2.4 * s}" fill="${P.ink}"/><circle cx="${x}" cy="${y - 18 * s}" r="${2.4 * s}" fill="${P.ink}"/>`);
  h.darkRoom = () => k.bg.room({ wall: P.navy, floor: P.dark, window: false }) + h.win(206, 36, 70, 60, "night");
  h.coat = (o, c = P.red2) => { const u = o.s || 1; return k.R(o.x - 25 * u, o.y - 102 * u, 50 * u, 74 * u, c, 14 * u) + k.D(`<path d="M${o.x},${o.y - 96 * u} V${o.y - 32 * u}" stroke="#0003" stroke-width="2"/><circle cx="${o.x + 6 * u}" cy="${o.y - 80 * u}" r="${2.4 * u}" fill="${P.paper}"/><circle cx="${o.x + 6 * u}" cy="${o.y - 62 * u}" r="${2.4 * u}" fill="${P.paper}"/><circle cx="${o.x + 6 * u}" cy="${o.y - 44 * u}" r="${2.4 * u}" fill="${P.paper}"/>`); };
  h.wetLines = (x, y) => k.D(`<path d="M${x - 50},${y} l-6,10 M${x + 48},${y + 4} l6,10 M${x - 44},${y + 30} l-6,8 M${x + 44},${y + 34} l6,8" stroke="${P.blue2}" stroke-width="3" stroke-linecap="round"/>`);
  // este / ese / aquel: three identical things at near / middle / far; which = 0 | 1 | 2; the speaker stands at the left and points
  h.SLOTS = [[132, 284, 1], [204, 236, .64], [258, 204, .42]];
  h.trio = (draw, which, o = {}) => {
    const slots = o.slots || h.SLOTS; let g = "";
    slots.forEach(([x, y, s], i) => { if (i === which) g += h.halo(x, y - 2, 46 * s + 6, 10 * s + 3); });
    [2, 1, 0].forEach(i => { const [x, y, s] = slots[i]; g += draw(x, y, s, i); });
    return g;
  };
  return h;
};

// Scene wrapper: (k, h, P) => ({ bg, subj })
const sc = (fn) => (k) => fn(k, G(k), k.PAL);
// a speaker at the left pointing at slot `which` of h.trio; returns person + dashed pointer to target point
const speaker = (k, h, P, which, tgt, o = {}) => {
  const p = { x: 46, y: 262, s: .86, arms: ["down", "point"], top: P.teal, bottom: P.navy, hair: "short", hc: P.hair.brown, ...o };
  const [hx, hy] = h.handAt(p, 1, "point");
  return k.person(p) + h.dash(hx + 6, hy, tgt[0], tgt[1]);
};

// ==== SCENES ====
// close a sleeping animal's eyes (draw over the kit's open eyes)
const sleepDog = (k, x, base, s, col) => k.D(`<circle cx="${x - 12 * s}" cy="${base - 102 * s}" r="${4.4 * s}" fill="${col}"/><circle cx="${x + 12 * s}" cy="${base - 102 * s}" r="${4.4 * s}" fill="${col}"/>`) + k.line(`M${x - 17 * s},${base - 102 * s} q${5 * s},${4 * s} ${10 * s},0 M${x + 7 * s},${base - 102 * s} q${5 * s},${4 * s} ${10 * s},0`, k.PAL.ink, 2.2 * s);
const sleepCat = (k, x, base, s, col) => k.D(`<circle cx="${x - 6 * s}" cy="${base - 60 * s}" r="${3.4 * s}" fill="${col}"/><circle cx="${x + 6 * s}" cy="${base - 60 * s}" r="${3.4 * s}" fill="${col}"/>`) + k.line(`M${x - 9 * s},${base - 60 * s} q${3 * s},${3 * s} ${6 * s},0 M${x + 3 * s},${base - 60 * s} q${3 * s},${3 * s} ${6 * s},0`, k.PAL.ink, 1.8 * s);
const cafe = (k, h, P) => k.bg.room({ wall: P.wall2, frame: true, window: false }) + h.win(214, 34, 70, 60, "day") + k.R(10, 196, 50, 8, P.woodL, 2) + k.R(30, 204, 10, 32, P.wood, 2) + k.cup(36, 196, P.teal) + k.plant(272, 236, .7);
const dining = (k, h, P) => k.bg.room({ wall: P.wall, frame: true, window: false }) + h.win(214, 30, 70, 56, "day");

const A = {
  // ---------- y / o / pero / porque ----------
  y_1: sc((k, h, P) => ({
    bg: k.bg.kitchen() + k.R(196, 142, 90, 8, P.woodL, 2) + h.jar(212, 142, .5, P.orange) + h.jar(240, 142, .5, P.leaf) + k.plant(272, 236, .7),
    subj: k.table(20, 172, 236, 50) + k.plate(80, 172, 112) + k.food.bread(80, 168, 1.15) + k.plate(198, 172, 104) + k.food.cheese(198, 168, 1.3) + h.plus(139, 128, 18),
  })),
  y_2: sc((k, h, P) => ({
    bg: k.bg.living() + k.sofa(150, 236, 130, P.teal) + h.zzz(236, 120, 1),
    subj: k.E(140, 240, 120, 18, P.red) + k.dog(86, 240, .95, P.brown) + sleepDog(k, 86, 240, .95, P.brown) + k.cat(208, 240, 1.15, P.orange) + sleepCat(k, 208, 240, 1.15, P.orange) + h.plus(148, 150, 16),
  })),
  o_1: sc((k, h, P) => {
    const p = { x: 150, y: 236, top: P.white, bottom: P.dark, arms: ["out", "out"], hair: "short", hc: P.hair.black, skin: P.skin[2] };
    return {
      bg: cafe(k, h, P),
      subj: k.person(p) + k.E(92, 146, 32, 6, P.grayL) + h.teaCup(92, 140, 1, P.tan) + h.teaBag(92, 140, 1) + k.E(210, 146, 32, 6, P.grayL) + h.teaCup(210, 140, 1, P.brownD) + h.steamUp(210, 108) + h.qm(150, 66, 20),
    };
  }),
  o_2: sc((k, h, P) => ({
    bg: k.bg.bedroom({ window: false }) + h.mirror(226, 40, 54, 120) + k.R(14, 120, 46, 116, P.woodL, 4) + k.D(`<path d="M37,124 V232" stroke="${P.wood}" stroke-width="2"/>`),
    subj: k.person({ x: 150, y: 236, top: P.gray, bottom: P.blue, arms: ["out", "out"], hair: "short", hc: P.hair.brown })
      + h.hanger(88, 124, 1) + h.tee(88, 160, 1.1, P.red2) + h.hanger(212, 124, 1) + h.tee(212, 160, 1.1, P.blue2) + h.qm(150, 62, 20),
  })),
  pero_1: sc((k, h, P) => ({
    bg: k.bg.park({ sun: false }) + h.sun(62, 62, 30, P.gold),
    subj: h.sun(62, 62, 30, P.gold) + k.person({ x: 186, y: 240, top: P.gold, bottom: P.blue, arms: ["down", "up"], hair: "long", hc: P.hair.black, skin: P.skin[2], mood: "happy" }) + h.umbrella(226, 92, 1.15, P.blue2),
  })),
  pero_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: h.fridgeOpen(20, 236, 92, 170) + k.person({ x: 214, y: 236, top: P.red2, bottom: P.navy, arms: ["front", "front"], hair: "short", hc: P.hair.brown, mood: "sad" })
      + h.think(224, 26, 82, 50, k.food.bread(224, 66, .7), [214, 92]),
  })),
  porque_1: sc((k, h, P) => ({
    bg: h.snowGround(),
    subj: h.cloud(72, 74, 1.4, P.gray) + h.snow(30, 96, 90, 100, 12) + h.snowman(72, 236, .95) + h.fat(124, 150, 48)
      + k.person({ x: 226, y: 240, top: P.red2, bottom: P.navy, arms: ["hold", "hold"], hair: "short", hc: P.hair.brown, mood: "happy", skin: P.skin[1] }) + h.coat({ x: 226, y: 240 }, P.red2) + h.scarf(226, 240, 1, P.gold) + h.beanie(226, 116, 22, P.blue2)
      + k.C(214, 166, 6, P.skin[1]) + k.C(238, 166, 6, P.skin[1]),
  })),
  porque_2: sc((k, h, P) => ({
    bg: k.bg.park(),
    subj: k.E(72, 244, 40, 11, P.rose) + k.C(62, 236, 14, P.rose) + k.C(84, 234, 17, P.rose) + k.P(`M54,232 L72,166 L90,232Z`, P.tan) + k.D(`<path d="M62,214 l16,-16 M66,196 l10,-10 M60,226 l22,-20 M80,212 l-12,-12 M84,226 l-20,-20" stroke="${P.brown}" stroke-width="1.6"/>`) + h.drops([[34, 244], [112, 242]])
      + h.fat(114, 170, 50) + k.person({ x: 222, y: 246, s: 1.25, age: "kid", top: P.teal, bottom: P.navy, arms: ["down", "down"], hair: "kid", hc: P.hair.black, mood: "sad", skin: P.skin[3] }) + h.drops([[196, 112], [248, 112], [200, 128]]),
  })),
  // ---------- si / cuando / como / que / aunque ----------
  si_cond_1: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall, window: false }) + h.win(160, 30, 120, 100, "rain") + h.cloud(220, 52, .9, P.gray) + k.R(26, 70, 30, 6, P.wood, 2) + k.L("M40,76 q-10,40 -4,70", P.dark, 1) + k.R(24, 80, 32, 64, P.blue2, 10) + k.lamp(276, 236, P.gold),
    subj: h.armchair(110, 236, P.red) + k.person({ x: 110, y: 226, s: .9, legs: "sit", top: P.teal, bottom: P.navy, arms: ["front", "front"], hair: "pony", hc: P.hair.red, mood: "happy" }) + h.book(110, 176, 50, 26, P.red2) + h.rug(150, 262, 200),
  })),
};

const B = {
  si_cond_2: sc((k, h, P) => ({
    bg: k.bg.living({ window: false }) + h.win(200, 30, 84, 70, "noon") + k.lamp(272, 236, P.gold),
    subj: k.person({ x: 120, y: 236, top: P.gold, bottom: P.blue, arms: ["down", "point"], hair: "bun", hc: P.hair.brown, mood: "laugh", skin: P.skin[1] }) + h.dash(190, 128, 214, 84)
      + k.ball(70, 222, 14, P.red2) + h.bag(170, 236, 54, 46, P.blue2) + k.R(156, 176, 26, 18, P.red, 3)
      + h.think(110, 16, 116, 66, k.flat(`<rect x="62" y="34" width="96" height="40" rx="18" fill="${P.blue2}"/><rect x="58" y="60" width="104" height="16" rx="8" fill="${P.cream}"/>`) + h.umbrella(128, 54, .4, P.red2) + h.sun(82, 38, 7, P.gold), [116, 100]),
  })),
  cuando_1: sc((k, h, P) => ({
    bg: k.bg.living() + h.tv(240, 236, 80),
    subj: k.table(206, 146, 80, 0) + h.radio(246, 146, .9, P.red2) + h.notes([[200, 84, 1.2], [226, 60, 1], [262, 76, 1.2], [176, 108, 1]], P.blue)
      + k.person({ x: 120, y: 240, top: P.purple, bottom: P.navy, arms: ["up", "wave"], legs: "walk", hair: "long", hc: P.hair.black, mood: "laugh", skin: P.skin[2], dress: true }),
  })),
  cuando_2: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallBlue, window: false }) + k.R(180, 30, 100, 90, P.paper, 4) + k.flat(`<rect x="186" y="36" width="88" height="78" fill="${P.grayL}"/><path d="M186,96 q44,-14 88,0 V114 H186Z" fill="#fff"/>`) + h.snow(190, 40, 80, 56, 14) + k.flat(`<path d="M230,36 V114 M186,75 H274" stroke="${P.paper}" stroke-width="4"/>`) + k.plant(30, 236, .7) + h.snowflake(36, 60, 12, P.blue2),
    subj: h.armchair(134, 240, P.red) + k.person({ x: 134, y: 226, s: .9, legs: "sit", top: P.blue2, bottom: P.navy, arms: ["down", "front"], hair: "short", hc: P.hair.brown }) + h.scarf(134, 226, .9, P.red2)
      + k.cup(176, 172, P.white) + h.steamUp(174, 132),
  })),
  como_1: sc((k, h, P) => ({
    bg: k.bg.park({ trees: false }) + k.tree(250, 220, .9),
    subj: k.person({ x: 104, y: 240, top: P.pink, bottom: P.navy, arms: ["out", "out"], hair: "long", hc: P.hair.red, mood: "wow", dress: true }) + h.notes([[140, 92, 1.2], [160, 66, 1]], P.purple)
      + k.R(190, 148, 90, 8, P.trunk, 4) + k.bird(232, 136, 1.4, P.gold) + h.notes([[204, 96, 1.2], [216, 70, 1]], P.purple) + k.D(`<ellipse cx="258" cy="125" rx="4" ry="3" fill="${P.ink}"/>`),
  })),
  como_2: sc((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + [0, 1, 2, 3, 4, 5].map(i => k.R(i * 56 + 6, 170, 8, 50, P.woodLL, 2)).join("") + k.R(0, 180, 300, 7, P.woodLL, 2) + k.R(0, 200, 300, 7, P.woodLL, 2),
    subj: h.horse(184, 240, .9, P.brownD, P.dark) + k.dog(78, 240, 1.4, P.tan, P.brown) + k.D(`<path d="M20,60 H290" stroke="${P.red2}" stroke-width="3" stroke-dasharray="8 6"/>`),
  })),
  que_1: sc((k, h, P) => {
    const sp = { x: 46, y: 244, s: .95, top: P.teal, bottom: P.navy, arms: ["down", "point"], hair: "pony", hc: P.hair.brown, skin: P.skin[1] };
    const [hx, hy] = h.handAt(sp, 1, "point");
    return {
      bg: k.bg.park({ trees: false }) + k.tree(274, 200, .6),
      subj: k.person(sp) + h.dash(hx + 4, hy, 126, 156) + h.halo(150, 244, 50, 9)
        + k.person({ x: 150, y: 244, age: "kid", legs: "run", arms: ["out", "back"], top: P.red2, bottom: P.navy, hair: "kid", hc: P.hair.black, mood: "laugh" })
        + k.person({ x: 222, y: 238, s: .9, age: "kid", top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.blond }) + k.person({ x: 266, y: 238, s: .9, age: "kid", top: P.purple, bottom: P.dark, hair: "kid", hc: P.hair.brown, skin: P.skin[3] }),
    };
  }),
  que_2: sc((k, h, P) => ({
    bg: k.bg.outdoor({ sky: P.grayL, sun: false }) + h.cloud(230, 50, 1.3, P.gray) + h.cloud(60, 60, 1, P.gray),
    subj: k.person({ x: 110, y: 240, top: P.gold, bottom: P.navy, arms: ["down", "mouth"], hair: "short", hc: P.hair.black, skin: P.skin[2] })
      + h.think(214, 70, 120, 84, h.cloud(214, 104, .9, P.grayD) + k.D(`<path d="M192,124 l-4,10 M210,128 l-4,10 M228,124 l-4,10 M244,128 l-4,10" stroke="${P.blue2}" stroke-width="3" stroke-linecap="round"/>`), [140, 104]),
  })),
  aunque_1: sc((k, h, P) => ({
    bg: k.bg.park({ sky: P.grayL, sun: false }) + h.cloud(80, 50, 1.3, P.gray) + h.cloud(220, 40, 1.2, P.gray) + h.rain(10, 70, 280, 200, P.blue2, 40),
    subj: k.person({ x: 150, y: 240, legs: "run", arms: ["out", "back"], top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown, mood: "laugh", shoes: P.blue2 }) + h.puddle(80, 258, 70) + h.puddle(226, 266, 60),
  })),
  aunque_2: sc((k, h, P) => ({
    bg: h.snowGround() + h.snowman(56, 236, .9),
    subj: k.person({ x: 170, y: 240, top: P.teal, bottom: P.navy, arms: ["down", "out"], hair: "long", hc: P.hair.blond, mood: "laugh" }) + h.coat({ x: 170, y: 240 }, P.teal) + h.scarf(170, 240, 1, P.red2) + h.beanie(170, 116, 22, P.red2)
      + h.icecream(234, 150, 1.25, P.rose) + k.C(232, 146, 6, P.skin[0]),
  })),
  // ---------- también / tampoco / entonces / además / así / por eso ----------
  tambien_1: sc((k, h, P) => ({
    bg: k.bg.living(),
    subj: k.person({ x: 100, y: 240, top: P.blue2, bottom: P.navy, arms: ["down", "down"], hair: "short", hc: P.hair.brown, glasses: true, mood: "laugh" })
      + k.person({ x: 204, y: 240, top: P.orange, bottom: P.dark, arms: ["down", "down"], hair: "long", hc: P.hair.black, glasses: true, mood: "laugh", skin: P.skin[2] })
      + k.C(100, 70, 16, P.white) + h.ok(98, 72, 9) + k.C(204, 70, 16, P.white) + h.ok(202, 72, 9) + h.plus(152, 100, 14),
  })),
  tambien_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: k.dog(80, 246, .95, P.brown) + k.E(110, 248, 26, 9, P.red2) + k.E(110, 242, 20, 4, P.brownD) + k.cat(214, 246, 1.05, P.gray) + k.E(246, 248, 20, 8, P.blue2) + k.E(246, 243, 15, 3, P.tan)
      + k.C(80, 108, 16, P.white) + h.ok(78, 110, 9) + k.C(214, 140, 16, P.white) + h.ok(212, 142, 9) + h.plus(150, 150, 14),
  })),
  tampoco_1: sc((k, h, P) => {
    const badge = (x, y) => k.C(x, y, 22, P.white) + h.umbrella(x, y + 4, .38, P.blue2) + h.cross(x, y, 14);
    return {
      bg: k.bg.street() + h.cloud(80, 40, 1.2, P.gray) + h.cloud(220, 34, 1.3, P.gray) + h.rain(10, 56, 280, 220, P.blue2, 44),
      subj: k.person({ x: 96, y: 240, top: P.gold, bottom: P.navy, arms: ["down", "down"], hair: "short", hc: P.hair.brown, mood: "sad" }) + badge(96, 66)
        + k.person({ x: 204, y: 240, top: P.purple, bottom: P.dark, arms: ["down", "down"], hair: "long", hc: P.hair.black, mood: "sad", skin: P.skin[2] }) + badge(204, 66),
    };
  }),
  tampoco_2: sc((k, h, P) => {
    const soup = (x) => k.plate(x, 166, 80) + h.bowl(x, 166, .85, P.white, false) + k.E(x, 147, 24, 4, P.leaf);
    const badge = (x) => k.C(x, 58, 24, P.white) + h.bowl(x, 70, .45, P.blue2, false) + k.E(x, 60, 12, 2.5, P.leaf) + h.cross(x, 58, 15);
    return {
      bg: k.bg.room({ wall: P.wall, frame: true }),
      subj: k.person({ x: 90, y: 236, top: P.red2, bottom: P.navy, arms: ["front", "front"], hair: "short", hc: P.hair.black, mood: "sad" }) + k.person({ x: 210, y: 236, top: P.teal, bottom: P.navy, arms: ["front", "front"], hair: "bun", hc: P.hair.red, mood: "sad" })
        + k.table(14, 166, 272, 50) + soup(90) + soup(210) + badge(90) + badge(210),
    };
  }),
  entonces_1: sc((k, h, P) => ({
    bg: h.darkRoom(),
    subj: h.lampOn(214, 236) + k.person({ x: 110, y: 240, top: P.gold, bottom: P.blue, arms: ["down", "point"], hair: "short", hc: P.hair.brown, mood: "happy" }) + k.L("M206,118 v36", P.dark, 2) + k.C(206, 156, 4, P.gold),
  })),
  entonces_2: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallGreen, window: false }) + h.win(30, 34, 70, 60, "night") + h.clock(150, 54, 20, 11, 0),
    subj: k.bed(150, 236, 136, P.purple) + k.person({ x: 78, y: 240, top: P.blue2, bottom: P.blue, arms: ["mouth", "down"], hair: "short", hc: P.hair.black, mood: "tired", skin: P.skin[3] }) + h.zzz(110, 96, 1) + h.fat(108, 202, 40, P.purple),
  })),
  ademas_1: sc((k, h, P) => ({
    bg: k.bg.street() + h.cloud(220, 40, 1.3, P.gray) + h.rain(150, 60, 140, 200, P.blue2, 22),
    subj: k.person({ x: 186, y: 240, top: P.teal, bottom: P.navy, arms: ["front", "front"], hair: "short", hc: P.hair.brown, mood: "sad" }) + h.scarf(186, 240, 1, P.red2) + h.beanie(186, 116, 22, P.blue2)
      + k.C(48, 64, 30, P.white) + h.snowflake(48, 64, 18) + h.plus(98, 64, 14) + k.C(148, 64, 30, P.white) + h.cloud(148, 62, .5, P.gray) + k.D(`<path d="M138,76 l-3,8 M150,78 l-3,8 M162,76 l-3,8" stroke="${P.blue2}" stroke-width="3" stroke-linecap="round"/>`),
  })),
  ademas_2: sc((k, h, P) => ({
    bg: k.bg.store(),
    subj: h.counter(170, 236, 124, 66) + k.person({ x: 96, y: 236, top: P.red2, bottom: P.navy, arms: ["hold", "point"], hair: "pony", hc: P.hair.blond, mood: "happy" })
      + h.bag(96, 196, 56, 50, P.tan) + k.food.bread(98, 150, .5) + h.milk(176, 150, .9) + h.plus(136, 112, 13) + h.coinRow(214, 160, 2),
  })),
  asi_1: sc((k, h, P) => ({
    bg: k.bg.living() + h.radio(250, 236, .8, P.teal) + h.notes([[248, 160, 1], [272, 140, 1]], P.blue),
    subj: k.person({ x: 90, y: 240, top: P.red2, bottom: P.navy, arms: ["up", "hip"], legs: "walk", hair: "long", hc: P.hair.black, mood: "laugh", skin: P.skin[2] })
      + k.person({ x: 196, y: 240, age: "kid", top: P.gold, bottom: P.blue, arms: ["up", "hip"], legs: "walk", hair: "kid", hc: P.hair.black, mood: "happy", skin: P.skin[2] }),
  })),
  asi_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 84, y: 236, top: P.white, bottom: P.navy, arms: ["front", "point"], hair: "short", hc: P.hair.gray, mood: "happy", beard: true }) + h.counter(100, 236, 180, 86) + h.board(170, 150, 120) + k.food.bread(172, 140, 1.1)
      + k.D(`<path d="M150,106 v34 M172,104 v36 M194,106 v34" stroke="${P.red2}" stroke-width="2.4" stroke-dasharray="4 4"/>`) + h.knife(150, 96, 0)
      + k.person({ x: 256, y: 236, s: .9, age: "kid", top: P.pink, bottom: P.blue, arms: ["down", "down"], hair: "pony", hc: P.hair.brown, mood: "wow" }),
  })),
  por_eso_1: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.cloud(66, 92, 1.4, P.gray) + h.rain(30, 116, 80, 110, P.blue2, 14) + h.fat(124, 150, 46) + k.person({ x: 214, y: 240, top: P.gold, bottom: P.navy, arms: ["down", "up"], hair: "long", hc: P.hair.red, mood: "happy" }) + h.umbrella(254, 92, 1.1, P.red2) + h.rain(184, 30, 110, 40, P.blue2, 6),
  })),
  por_eso_2: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: k.C(70, 72, 40, P.white) + k.car(70, 92, P.red2, .52) + h.cross(70, 72, 26) + h.fat(116, 150, 40)
      + h.bike(214, 250, 1.1, P.teal) + k.person({ x: 214, y: 240, s: .92, legs: "sit", top: P.blue2, bottom: P.navy, arms: ["front", "front"], hair: "short", hc: P.hair.brown, mood: "laugh", hat: "cap" }),
  })),
};

// a bed with tall legs, so things fit underneath
const tallBed = (k, x, y, w, c) => { const P = k.PAL; return k.R(x - 8, y - 150, 18, 150, P.wood, 4) + k.R(x + w - 10, y - 110, 16, 110, P.wood, 4) + k.R(x, y - 82, w, 26, P.woodL, 6) + k.R(x, y - 104, w, 24, P.white, 10) + k.R(x + w * .34, y - 110, w * .66, 34, c, 12) + k.E(x + 36, y - 108, 28, 12, P.paper); };
const flatBook = (k, x, y, w, c) => { const P = k.PAL; return k.R(x - w / 2, y - 14, w, 14, c, 3) + k.R(x - w / 2 + 4, y - 11, w - 10, 8, P.paper, 1) + k.R(x - w / 2, y - 14, 8, 14, c, 3); };
const gate = (k, h, P, x, y) => h.stick(x, y, y - 120, P.grayD, 12) + h.stick(x + 110, y, y - 120, P.grayD, 12) + k.L(`M${x},${y - 116} Q${x + 55},${y - 150} ${x + 110},${y - 116}`, P.grayD, 8) + k.tree(x + 56, y - 4, .7) + k.text(x + 55, y - 128, "PARQUE", 13, P.ink);

const C = {
  // ---------- el / la / los / las ----------
  el_art_1: sc((k, h, P) => ({ bg: k.bg.street(), subj: k.car(150, 266, P.red2, 1.7) })),
  el_art_2: sc((k, h, P) => ({
    bg: k.bg.living() + k.lamp(272, 236, P.gold),
    subj: k.table(30, 180, 220, 36) + k.P("M70,180 L92,140 H222 L200,180Z", P.blue) + k.P("M76,172 L94,142 H216 L198,172Z", P.paper) + k.P("M74,166 L92,134 H216 L198,166Z", P.blue) + k.D(`<path d="M118,152 h56 M114,158 h50" stroke="${P.gold}" stroke-width="3"/>`),
  })),
  la_art_1: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, frame: false, window: false }) + k.plant(250, 236, .8) + k.R(220, 70, 50, 40, P.woodL, 3) + k.flat(`<rect x="226" y="76" width="38" height="28" fill="${P.wallGreen}"/>`),
    subj: k.R(76, 70, 108, 170, P.woodL, 4) + k.flat(`<rect x="86" y="80" width="88" height="156" fill="${P.sun}"/>`) + k.door(86, 236, 88, 156, P.red, .45) + k.flat(`<path d="M86,236 L174,236 L196,270 L60,270Z" fill="${P.sun}" opacity=".5"/>`),
  })),
  la_art_2: sc((k, h, P) => ({
    bg: k.bg.kitchen() + k.plant(30, 236, .7),
    subj: k.table(66, 180, 170, 36) + k.plate(150, 180, 130) + k.food.apple(150, 142, 1.25, P.leaf),
  })),
  los_art_1: sc((k, h, P) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 70, y: 244, age: "kid", legs: "run", arms: ["out", "back"], top: P.red2, bottom: P.navy, hair: "kid", hc: P.hair.black, mood: "laugh" }) + k.ball(148, 226, 16, P.gold)
      + k.person({ x: 196, y: 244, age: "kid", arms: ["up", "up"], top: P.teal, bottom: P.dark, hair: "pony", hc: P.hair.blond, mood: "laugh" }) + k.person({ x: 258, y: 248, age: "kid", arms: ["wave", "down"], top: P.purple, bottom: P.blue, hair: "kid", hc: P.hair.brown, skin: P.skin[3] }),
  })),
  los_art_2: sc((k, h, P) => ({
    bg: k.bg.bedroom(),
    subj: tallBed(k, 50, 236, 210, P.purple) + h.shoe(118, 234, P.red2, 1.2) + h.shoe(160, 234, P.red2, 1.2) + k.D(`<ellipse cx="150" cy="236" rx="90" ry="6" fill="#0002"/>`),
  })),
  las_art_1: sc((k, h, P) => ({
    bg: k.bg.outdoor() + k.R(0, 210, 300, 6, P.woodLL, 2),
    subj: k.E(150, 250, 130, 18, P.brownD) + [60, 104, 150, 196, 240].map((x, i) => h.flower(x, 250, 1.8 + (i % 2) * .3, P.gold)).join(""),
  })),
  las_art_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(46, 182, 208, 34) + k.E(150, 180, 74, 12, P.blue2) + h.orange(110, 160, 20) + h.orange(150, 156, 22) + h.orange(190, 160, 20) + h.orange(130, 132, 19) + h.orange(172, 132, 19),
  })),
  // ---------- un / una / unos / unas ----------
  un_1: sc((k, h, P) => ({
    bg: k.bg.park(),
    subj: k.person({ x: 76, y: 244, top: P.gold, bottom: P.navy, arms: ["down", "hold"], hair: "short", hc: P.hair.brown, mood: "laugh" }) + k.L("M90,170 Q140,196 172,150", P.red2, 3) + k.dog(200, 250, 1.3, P.brownD, P.dark),
  })),
  un_2: sc((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: k.R(136, 120, 28, 126, P.trunk, 6) + k.C(150, 92, 74, P.leaf) + k.C(96, 120, 44, P.leafD) + k.C(206, 118, 48, P.leaf) + k.L("M164,150 Q214,140 250,128", P.trunk, 9) + k.bird(232, 110, 1.4, P.red2),
  })),
  una_1: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.stall(130, 236, 160, P.red2) + [0, 1, 2, 3, 4, 5].map(i => k.food.apple(152 + i * 22, 176 + (i % 2) * 4, .38, P.red2)).join("")
      + k.person({ x: 80, y: 240, top: P.blue2, bottom: P.navy, arms: ["down", "up"], hair: "bun", hc: P.hair.black, mood: "laugh", skin: P.skin[2] }) + h.halo(120, 86, 26, 26) + k.food.apple(120, 88, .6, P.red2),
  })),
  una_2: sc((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }),
    subj: h.mountain(150, 236, 300, 190, P.grayD) + k.R(112, 136, 76, 52, P.gold, 0) + k.P("M102,138 L150,100 L198,138Z", P.red2) + k.R(142, 160, 16, 28, P.brownD, 1) + k.R(120, 148, 16, 14, P.blueL, 1) + k.R(166, 148, 16, 14, P.blueL, 1) + k.R(172, 104, 10, 22, P.brownD, 1) + k.tree(56, 236, .6) + k.tree(250, 236, .6),
  })),
  unos_1: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, frame: true }) + k.plant(272, 236, .7),
    subj: k.table(40, 176, 220, 40) + flatBook(k, 92, 176, 84, P.red2) + flatBook(k, 96, 162, 76, P.gold) + flatBook(k, 90, 148, 80, P.teal) + k.book(166, 176, 34, 56, P.blue) + k.book(204, 176, 30, 48, P.purple),
  })),
  unos_2: sc((k, h, P) => ({
    bg: k.bg.park() + h.goal(206, 220, 80, 60),
    subj: k.person({ x: 66, y: 248, age: "kid", legs: "run", arms: ["out", "back"], top: P.red2, bottom: P.white, hair: "kid", hc: P.hair.black, mood: "laugh" }) + k.ball(134, 238, 13, P.white)
      + k.person({ x: 176, y: 244, age: "kid", arms: ["out", "out"], top: P.blue2, bottom: P.white, hair: "kid", hc: P.hair.brown }) + k.person({ x: 250, y: 238, s: .9, age: "kid", arms: ["up", "up"], top: P.gold, bottom: P.dark, hair: "kid", hc: P.hair.blond, mood: "wow" }),
  })),
  unas_1: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.stall(150, 236, 140, P.teal) + [0, 1, 2, 3, 4].map(i => h.flower(166 + i * 26, 186, 1.1, [P.red2, P.pink, P.gold, P.purple, P.red2][i])).join("")
      + k.person({ x: 82, y: 240, top: P.orange, bottom: P.navy, arms: ["down", "hold"], hair: "long", hc: P.hair.brown, mood: "laugh" }) + [[-8, P.red2], [0, P.pink], [8, P.gold]].map(([d, c]) => h.flower(96 + d, 176, .8, c)).join("") + k.P("M86,176 h22 l-6,-18 h-10Z", P.white),
  })),
  unas_2: sc((k, h, P) => ({
    bg: k.bg.outdoor({ sun: false, trees: false }) + k.tree(40, 220, .6) + k.tree(262, 216, .6),
    subj: h.cloud(84, 70, 1.4) + h.cloud(214, 56, 1.2) + h.cloud(160, 132, 1.3),
  })),
  // ---------- al / del ----------
  al_1: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: gate(k, h, P, 180, 236) + k.person({ x: 52, y: 240, legs: "walk", arms: ["down", "hold"], top: P.blue2, bottom: P.navy, hair: "short", hc: P.hair.brown }) + k.person({ x: 104, y: 240, age: "kid", legs: "walk", arms: ["hold", "down"], top: P.gold, bottom: P.red2, hair: "pony", hc: P.hair.brown }) + h.fat(126, 266, 50),
  })),
  al_2: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.stall(176, 236, 116, P.red2) + [0, 1, 2, 3].map(i => k.food.apple(192 + i * 26, 180, .36, [P.red2, P.leaf, P.red2, P.gold][i])).join("")
      + k.person({ x: 54, y: 240, legs: "walk", arms: ["down", "hold"], top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.black, dress: true }) + h.basket(70, 170, 34) + k.person({ x: 112, y: 240, age: "kid", legs: "walk", arms: ["hold", "down"], top: P.teal, bottom: P.blue, hair: "kid", hc: P.hair.black }) + h.fat(116, 268, 50),
  })),
  del_1: sc((k, h, P) => ({
    bg: k.bg.outdoor(),
    subj: h.doghouse(130, 236, 130, P.red) + k.R(108, 120, 44, 16, P.paper, 3) + k.D(`<path d="M116,128 h28" stroke="${P.brown}" stroke-width="5" stroke-linecap="round"/><circle cx="116" cy="124" r="4" fill="${P.brown}"/><circle cx="116" cy="132" r="4" fill="${P.brown}"/><circle cx="144" cy="124" r="4" fill="${P.brown}"/><circle cx="144" cy="132" r="4" fill="${P.brown}"/>`) + k.dog(232, 250, .9, P.tan, P.brown) + k.E(70, 246, 22, 7, P.red2),
  })),
  del_2: sc((k, h, P) => ({ bg: k.bg.street(), subj: h.carDoorOpen(130, 268, P.blue2, 1.5) + k.D(`<path d="M190,150 q24,-14 44,4" stroke="${P.red2}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M226,146 l9,9 l-12,3" stroke="${P.red2}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`) })),
  // ---------- este / ese / aquel ----------
  este_1: sc((k, h, P) => {
    const sl = [[124, 140, 1], [194, 140, .82], [256, 140, .66]];
    return {
      bg: k.bg.store(),
      subj: h.counter(74, 236, 222, 88) + h.trio((x, y, s) => h.cakeStand(x, y, s * .9, P.rose), 0, { slots: sl }) + speaker(k, h, P, 0, [112, 104], { x: 40, y: 240, s: .95, hair: "long", hc: P.hair.black, top: P.gold }),
    };
  }),
  este_2: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.trio((x, y, s) => k.car(x + 10 * s, y, P.red2, s * .95), 0) + speaker(k, h, P, 0, [120, 196], { y: 270, s: .9 }),
  })),
  ese_1: sc((k, h, P) => {
    const sl = [[112, 172, 1], [186, 172, .86], [252, 172, .74]];
    return {
      bg: k.bg.living({ window: false }) + h.win(200, 30, 70, 56, "day"),
      subj: k.table(80, 172, 210, 64) + h.trio((x, y, s) => k.book(x - 18 * s, y, 36 * s, 54 * s, P.blue), 1, { slots: sl }) + speaker(k, h, P, 1, [180, 112], { x: 40, y: 240, s: .95, top: P.red2 }),
    };
  }),
  ese_2: sc((k, h, P) => ({
    bg: k.bg.store(),
    subj: h.trio((x, y, s) => h.hatStand(x, y, s), 1, { slots: [[150, 254, 1], [216, 238, .8], [268, 228, .64]] }) + speaker(k, h, P, 1, [206, 152], { y: 252, s: .92, top: P.purple, hair: "bun", hc: P.hair.red }),
  })),
  aquel_1: sc((k, h, P) => ({
    bg: k.bg.beach(),
    subj: h.trio((x, y, s) => h.boat(x, y, s, P.red2), 2, { slots: [[146, 222, .9], [212, 200, .55], [264, 186, .36]] }) + speaker(k, h, P, 2, [252, 140], { y: 276, s: .92, top: P.gold, hat: "sun" }),
  })),
  aquel_2: sc((k, h, P) => ({
    bg: k.bg.outdoor({ trees: false }) + h.mountain(240, 206, 200, 140, P.grayD),
    subj: h.trio((x, y, s) => k.R(x - 40 * s, y - 60 * s, 80 * s, 60 * s, P.gold, 0) + k.P(`M${x - 50 * s},${y - 60 * s} L${x},${y - 100 * s} L${x + 50 * s},${y - 60 * s}Z`, P.red2) + k.R(x - 8 * s, y - 32 * s, 16 * s, 32 * s, P.brownD, 1) + k.R(x - 32 * s, y - 50 * s, 16 * s, 14 * s, P.blueL, 1) + k.R(x + 16 * s, y - 50 * s, 16 * s, 14 * s, P.blueL, 1), 2, { slots: [[140, 270, 1], [212, 226, .62], [262, 198, .4]] })
      + speaker(k, h, P, 2, [250, 146], { y: 272, s: .92, top: P.blue2, hair: "short", hc: P.hair.black, skin: P.skin[3] }),
  })),
  // ---------- esto / eso ----------
  esto_1: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall, frame: true }),
    subj: k.person({ x: 150, y: 236, top: P.teal, bottom: P.navy, arms: ["front", "front"], hair: "short", hc: P.hair.brown, mood: "wow" }) + k.table(20, 196, 260, 20) + k.plate(150, 196, 120) + h.weird(150, 192, 1.1) + h.qm(150, 54, 20) + k.R(232, 186, 30, 5, P.grayL, 2),
  })),
  esto_2: sc((k, h, P) => ({
    bg: k.bg.living(),
    subj: k.person({ x: 90, y: 240, top: P.red2, bottom: P.navy, arms: ["down", "out"], hair: "long", hc: P.hair.black, mood: "laugh", skin: P.skin[2] }) + h.gift(156, 160, 1.1, P.teal, P.gold)
      + k.person({ x: 232, y: 240, s: .9, top: P.gold, bottom: P.blue, arms: ["front", "down"], hair: "short", hc: P.hair.brown, mood: "wow" }),
  })),
  eso_1: sc((k, h, P) => ({
    bg: k.bg.park({ sun: false }),
    subj: h.ufo(226, 64, 1.2) + k.person({ x: 96, y: 244, top: P.blue2, bottom: P.navy, arms: ["down", "up"], hair: "pony", hc: P.hair.blond, mood: "wow" }) + h.dash(142, 98, 190, 74) + h.qm(56, 92, 18)
      + k.dog(196, 250, .6, P.brown) ,
  })),
  eso_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: h.stove(196, 236, 96) + h.pot(244, 152, .85, P.red2) + k.D(`<path d="M220,150 l-4,6 M268,150 l4,6" stroke="${P.orange}" stroke-width="3" stroke-linecap="round"/>`)
      + k.person({ x: 56, y: 240, top: P.purple, bottom: P.navy, arms: ["down", "out"], hair: "bun", hc: P.hair.brown, mood: "angry" })
      + k.person({ x: 150, y: 240, age: "kid", top: P.gold, bottom: P.blue, arms: ["down", "point"], hair: "kid", hc: P.hair.black, mood: "wow" }) + k.flat(`<circle cx="244" cy="130" r="30" fill="${P.orange}" opacity=".25"/>`),
  })),
};

// an asker: a person with the "?" badge over the head
const asker = (k, h, P, o) => { const p = { y: 240, top: P.teal, bottom: P.navy, hair: "short", hc: P.hair.brown, ...o }, [hx, hy, r] = h.headAt(p); return k.person(p) + h.qm(hx + (o.qdx || 0), hy - r - 30, 19); };
const ghost = (k, P, x, y, s = 1) => k.C(x, y - 30 * s, 13 * s, P.gray) + k.R(x - 16 * s, y - 16 * s, 32 * s, 20 * s, P.gray, 10 * s);
const sofaCats = (k, P, n) => [...Array(n)].map((_, i) => k.cat(64 + i * 38, 176 - (i % 2) * 4, .62, [P.orange, P.gray, P.dark, P.tan, P.white][i % 5])).join("");

const D = {
  que_q_1: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 86, y: 236, top: P.red2, bottom: P.navy, arms: ["front", "front"], hair: "long", hc: P.hair.black, mood: "eat", skin: P.skin[2] }) + k.table(20, 184, 140, 32) + h.bowl(86, 184, .8, P.blue2, false) + k.g("rotate(30 104 166)", k.R(101, 140, 5, 30, P.grayL, 2) + k.E(103.5, 140, 6, 8, P.grayL))
      + asker(k, h, P, { x: 222, arms: ["down", "down"], top: P.gold, hair: "short", hc: P.hair.brown }) + h.dash(184, 160, 128, 168),
  })),
  que_q_2: sc((k, h, P) => ({
    bg: k.bg.living(),
    subj: asker(k, h, P, { x: 84, arms: ["down", "mouth"], top: P.blue2, hair: "pony", hc: P.hair.blond }) + h.box(196, 240, 110, 86) + k.R(186, 148, 20, 92, P.red2, 1) + k.D(`<path d="M134,170 l-12,-6 M134,196 l-14,0 M258,170 l12,-6 M258,196 l14,0" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>`) + h.qm(196, 112, 22),
  })),
  quien_1: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.plant(30, 236, .7) + k.R(24, 60, 46, 36, P.woodL, 3),
    subj: k.door(186, 236, 84, 170, P.red) + k.D(`<path d="M168,110 q-8,10 0,20 M156,104 q-12,16 0,32" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`)
      + asker(k, h, P, { x: 96, arms: ["down", "down"], top: P.gold, bottom: P.blue, hair: "bun", hc: P.hair.red }) + h.think(176, 16, 60, 50, ghost(k, P, 176, 62, .9), [128, 92]),
  })),
  quien_2: sc((k, h, P) => ({
    bg: k.bg.park(),
    subj: asker(k, h, P, { x: 56, arms: ["down", "out"], top: P.purple, hair: "short", hc: P.hair.black, skin: P.skin[3] })
      + k.person({ x: 140, y: 244, age: "kid", arms: ["down", "down"], top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.brown, mood: "laugh" })
      + k.ball(222, 196, 14, P.red2) + k.person({ x: 198, y: 244, age: "kid", arms: ["back", "back"], top: P.teal, bottom: P.navy, hair: "pony", hc: P.hair.black, mood: "wink", skin: P.skin[2] })
      + k.person({ x: 258, y: 244, age: "kid", arms: ["down", "down"], top: P.red2, bottom: P.dark, hair: "kid", hc: P.hair.blond }),
  })),
  donde_1: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: asker(k, h, P, { x: 84, arms: ["front", "front"], top: P.orange, hair: "short", hc: P.hair.blond, hat: "sun" }) + k.R(28, 140, 110, 64, P.paper, 3) + k.flat(`<path d="M40,150 h86 M66,146 v54 M100,146 v54 M40,184 h86" stroke="${P.blueL}" stroke-width="5"/>`) + h.pin(84, 174, .55, P.red2)
      + h.suitcase(150, 244, .8, P.teal) + h.think(222, 38, 120, 96, k.R(196, 76, 52, 52, P.blue2, 2) + k.D([0, 1, 2].map(i => `<rect x="${202 + i * 16}" y="${84}" width="10" height="10" fill="${P.paper}"/><rect x="${202 + i * 16}" y="${100}" width="10" height="10" fill="${P.paper}"/>`).join("")) + k.text(222, 72, "HOTEL", 12, P.ink) + h.pin(258, 92, .8, P.red2), [128, 92]),
  })),
  donde_2: sc((k, h, P) => ({
    bg: k.bg.living({ frame: false }),
    subj: k.sofa(36, 236, 150, P.teal) + h.cushion(196, 116, 56, P.gold) + asker(k, h, P, { x: 228, arms: ["up", "down"], top: P.red2, hair: "long", hc: P.hair.brown, qdx: 0 }) + h.think(84, 26, 96, 60, h.keys(72, 52, 1.1), [196, 96]),
  })),
  cuando_q_1: sc((k, h, P) => ({
    bg: k.bg.living(),
    subj: asker(k, h, P, { x: 76, arms: ["down", "point"], top: P.blue2, hair: "short", hc: P.hair.black, skin: P.skin[2] })
      + k.person({ x: 226, y: 240, top: P.pink, bottom: P.navy, arms: ["down", "down"], hair: "long", hc: P.hair.red, mood: "laugh" })
      + h.think(150, 20, 108, 80, h.page(104, 34, 46, 54, "MAYO", "?", { col: P.red2 }) + h.cake(178, 90, 50, 3, P.rose), null),
  })),
  cuando_q_2: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false, floor: P.gray }) + h.track(250) + k.R(220, 30, 70, 40, P.navy, 4) + k.D(`<path d="M228,44 h40 M228,56 h52" stroke="${P.gold}" stroke-width="4"/>`),
    subj: h.stick(206, 236, 100, P.grayD, 6) + h.clock(206, 80, 28, 3, 0) + asker(k, h, P, { x: 100, arms: ["down", "point"], top: P.gold, bottom: P.navy, hair: "bun", hc: P.hair.black }) + h.suitcase(44, 240, .8, P.red2),
  })),
  como_q_1: sc((k, h, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: h.armchair(200, 240, P.purple) + k.person({ x: 200, y: 228, s: .92, legs: "sit", top: P.lilac, bottom: P.dark, arms: ["front", "front"], hair: "bun", hc: P.hair.gray, glasses: true, mood: "tired" })
      + asker(k, h, P, { x: 76, age: "kid", arms: ["down", "out"], top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.brown }) + h.think(104, 18, 92, 46, h.face(84, 41, 14, "happy") + h.face(124, 41, 14, "sad", P.blueL), null),
  })),
  como_q_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: asker(k, h, P, { x: 150, arms: ["front", "front"], top: P.red2, hair: "short", hc: P.hair.black, mood: "angry", skin: P.skin[1] }) + h.jar(150, 218, 1.1, P.red2) + h.sweat([[124, 98], [178, 100]])
      + k.D(`<path d="M112,140 q-10,-6 -6,-18 M188,140 q10,-6 6,-18" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),
  })),
  por_que_1: sc((k, h, P) => ({
    bg: k.bg.park(),
    subj: asker(k, h, P, { x: 92, arms: ["down", "out"], top: P.blue2, hair: "long", hc: P.hair.black, skin: P.skin[2] }) + k.person({ x: 196, y: 248, age: "kid", top: P.pink, bottom: P.navy, arms: ["head", "head"], hair: "pony", hc: P.hair.brown, mood: "sad" }) + h.drops([[170, 128], [222, 128], [176, 146]]),
  })),
  por_que_2: sc((k, h, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.flat(`<ellipse cx="190" cy="252" rx="70" ry="10" fill="${P.blue2}" opacity=".6"/>`) + k.dog(190, 250, .95, P.tan, P.brown) + h.drops([[140, 150], [244, 160], [150, 206], [236, 214], [168, 120]]) + k.D(`<path d="M160,140 q-6,8 0,14 M222,140 q6,8 0,14" stroke="${P.blue2}" stroke-width="2.4" fill="none"/>`)
      + asker(k, h, P, { x: 70, arms: ["hip", "hip"], top: P.gold, bottom: P.blue, hair: "short", hc: P.hair.brown }),
  })),
  cuanto_1: sc((k, h, P) => ({
    bg: k.bg.store(),
    subj: h.counter(130, 236, 166, 80) + k.food.bread(184, 148, .8) + k.food.bread(250, 148, .7)
      + asker(k, h, P, { x: 70, arms: ["down", "point"], top: P.purple, hair: "pony", hc: P.hair.red }) + h.think(216, 40, 84, 56, h.coinRow(194, 68, 3), [130, 80]),
  })),
  cuanto_2: sc((k, h, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 200, y: 240, top: P.blue2, bottom: P.navy, arms: ["down", "hold"], hair: "short", hc: P.hair.black, skin: P.skin[2], mood: "laugh" }) + h.glass(212, 178, 1, P.blueL)
      + asker(k, h, P, { x: 76, arms: ["down", "down"], top: P.gold, hair: "long", hc: P.hair.brown }) + h.think(150, 20, 70, 50, k.food.water(140, 66, .55) + k.food.water(162, 66, .55), null),
  })),
  cuantos_1: sc((k, h, P) => ({
    bg: k.bg.living({ frame: false }) + h.garland(20, 280, 30, 9) + h.balloon(40, 90, P.red2) + h.balloon(262, 96, P.blue2),
    subj: k.person({ x: 246, y: 240, age: "kid", top: P.gold, bottom: P.blue, arms: ["down", "wave"], hair: "kid", hc: P.hair.black, mood: "laugh", skin: P.skin[2] }) + h.hat(246, 122, 1, P.purple)
      + k.table(104, 186, 120, 30) + h.cake(164, 186, 96, 7, P.rose) + asker(k, h, P, { x: 64, arms: ["down", "point"], top: P.teal, hair: "short", hc: P.hair.brown }),
  })),
  cuantos_2: sc((k, h, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.sofa(40, 236, 184, P.blue2) + sofaCats(k, P, 5) + asker(k, h, P, { x: 270, s: .8, arms: ["point", "down"], top: P.red2, hair: "bun", hc: P.hair.black, skin: P.skin[3] }),
  })),
  cual_1: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false, floor: P.tile }) + k.R(20, 30, 260, 40, P.navy, 4) + k.D(`<path d="M34,50 h80 M140,50 h60" stroke="${P.gold}" stroke-width="5"/>`),
    subj: h.belt(10, 222, 280) + [0, 1, 2, 3].map(i => h.suitcase(44 + i * 52, 206, .7, [P.teal, P.teal, P.blue2, P.teal][i])).join("") + asker(k, h, P, { x: 248, s: .9, y: 280, arms: ["down", "down"], top: P.orange, hair: "short", hc: P.hair.black }),
  })),
  cual_2: sc((k, h, P) => ({
    bg: k.bg.park(),
    subj: k.dog(136, 250, .56, P.brown) + k.dog(198, 250, .56, P.tan, P.brown) + k.dog(260, 250, .56, P.dark, P.ink) + asker(k, h, P, { x: 52, arms: ["down", "point"], top: P.gold, hair: "short", hc: P.hair.brown }),
  })),
  adonde_1: sc((k, h, P) => ({
    bg: k.bg.street(),
    subj: h.post(150, 236, [[130, 1, P.leaf], [96, -1, P.blue2], [62, 1, P.red2]]) + asker(k, h, P, { x: 58, arms: ["down", "out"], top: P.purple, hair: "long", hc: P.hair.black, skin: P.skin[2] })
      + k.person({ x: 230, y: 240, legs: "walk", arms: ["down", "hold"], top: P.gold, bottom: P.navy, hair: "short", hc: P.hair.brown }) + h.suitcase(262, 244, .8, P.teal),
  })),
  adonde_2: sc((k, h, P) => ({
    bg: k.bg.street() + h.busStop(276, 240),
    subj: h.bus(158, 252, 1, P.gold) + asker(k, h, P, { x: 40, s: .82, y: 254, arms: ["down", "point"], top: P.teal, hair: "short", hc: P.hair.black }) + h.think(150, 40, 104, 64, h.pin(120, 92, .7, P.red2) + h.pin(150, 92, .7, P.teal) + h.pin(180, 92, .7, P.blue), [62, 110]),
  })),
  de_donde_1: sc((k, h, P) => ({
    bg: k.bg.living(),
    subj: asker(k, h, P, { x: 80, arms: ["down", "out"], top: P.blue2, hair: "short", hc: P.hair.brown }) + k.person({ x: 222, y: 240, top: P.red2, bottom: P.navy, arms: ["out", "down"], hair: "long", hc: P.hair.black, mood: "laugh", skin: P.skin[3] })
      + h.think(150, 10, 74, 70, h.globe(150, 44, 22), null),
  })),
  de_donde_2: sc((k, h, P) => ({
    bg: k.bg.room({ wall: P.wallBlue }) + k.plant(268, 236, .7),
    subj: k.R(0, 0, 300, 26, P.cream, 0) + k.flat(`<path d="M118,26 l10,-12 l8,8 l12,-14 l8,10 l14,-8" stroke="${P.grayD}" stroke-width="3" fill="none"/>`) + k.E(150, 28, 30, 7, P.grayD) + k.D([[150, 50], [150, 92], [150, 134], [150, 172]].map(([x, y]) => `<path d="M${x},${y - 10} q8,10 0,15 q-8,-5 0,-15Z" fill="${P.blue2}"/>`).join("")) + h.bucket(150, 240, P.red2) + k.flat(`<ellipse cx="150" cy="206" rx="16" ry="3" fill="${P.blueL}"/>`)
      + asker(k, h, P, { x: 236, arms: ["down", "point"], top: P.gold, hair: "bun", hc: P.hair.brown, mood: "wow", qdx: -10 }),
  })),
};
export default { ...A, ...B, ...C, ...D };
