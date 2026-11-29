// Scenes for the "tiempo" group (time and calendar). Helpers first, then one scene per sentence.
// Conventions used across the group, so the learner can read time words at a glance:
//   - three tear-off pages (yesterday / TODAY / tomorrow): the day meant is big and ringed in red, an arrow leaves "today"
//   - a week strip L M X J V S D: green ticks = that day, red crosses = not that day
//   - analog clocks show the exact time in the sentence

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

// Scene wrapper: (k, h, P) => ({ bg, subj })
const sc = (fn) => (k) => fn(k, H(k), k.PAL);
const S = {};

// ---------- shared settings ----------
const kitchen = (k, h, P, o = {}) => k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false })
  + k.flat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${i * 30 + 15},150 V230" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("") + `<path d="M0,150 H300 M0,180 H300 M0,210 H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>`)
  + (o.win ? h.win(o.wx ?? 204, o.wy ?? 30, o.ww ?? 72, o.wh ?? 60, o.win) : "")
  + (o.cab ? k.R(o.cab, 40, 80, 44, P.woodLL) + k.flat(`<path d="M${o.cab + 40},40 V84" stroke="${P.wood}" stroke-width="2"/>`) : "");
const office = (k, h, P, o = {}) => k.bg.room({ wall: P.wall3, window: false }) + (o.win ? h.win(o.wx ?? 206, o.wy ?? 34, 70, 60, o.win) : "");
const tick = "v", X = "x";

// ---------- hoy / ayer / mañana ----------
S.hoy_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P) + k.R(232, 74, 60, 6, P.woodL, 2) + k.R(238, 50, 14, 24, P.red, 3) + k.R(258, 54, 12, 20, P.gold, 3) + k.R(274, 46, 12, 28, P.teal, 3),
  subj: h.days3(92, 26, 1) + k.person({ x: 70, y: 236, s: .95, top: P.white, bottom: P.blue, arms: ["down", "front"], hair: "short", hc: P.hair.black, skin: P.skin[2] })
    + k.C(58, 86, 9, P.white) + k.C(70, 80, 11, P.white) + k.C(82, 86, 9, P.white) + k.R(51, 90, 38, 10, P.white, 3)
    + h.stove(118, 236, 100) + h.pot(168, 152, .95, P.red2) + k.D(`<path d="M150,118 q4,10 0,18 M160,116 q-4,12 2,20 M172,118 q4,10 -2,18" stroke="${P.gold}" stroke-width="3" fill="none"/>`)
    + k.L("M106,160 L158,124", P.woodL, 5)
    + k.table(226, 156, 66, 60) + [0, 1, 2].map(i => k.plate(259, 154 - i * 6, 52)).join(""),
}));
S.hoy_2 = sc((k, h, P) => ({
  bg: office(k, h, P, { win: "day" }) + k.R(20, 140, 100, 12, P.woodL) + k.R(28, 152, 10, 84, P.wood, 2) + k.R(102, 152, 10, 84, P.wood, 2) + h.laptop(70, 140, 50) + k.plant(268, 236, .7),
  subj: h.days3(28, 22, 1) + k.person({ x: 190, y: 236, s: .95, top: P.navy, bottom: P.dark, arms: ["hold", "hold"], hair: "long", hc: P.hair.brown, skin: P.skin[1] })
    + h.box(190, 196, 64, 42) + k.R(170, 140, 14, 18, P.blue2, 2) + k.R(186, 136, 22, 20, P.red2, 2),
}));
S.ayer_1 = sc((k, h, P) => ({
  bg: k.bg.park(),
  subj: h.days3(20, 22, 0) + h.goal(196, 236, 90, 76) + k.person({ x: 112, y: 236, s: 1, age: "kid", legs: "run", arms: ["out", "back"], top: P.red2, bottom: P.navy, hair: "kid", hc: P.hair.black, skin: P.skin[3] }) + k.ball(176, 222, 14, P.white),
}));
S.ayer_2 = sc((k, h, P) => ({
  bg: k.bg.street() + h.cloud(246, 52, 1.5, P.gray) + h.cloud(196, 96, 1, P.gray) + h.cloud(60, 74, 1, P.grayL) + h.rain(10, 70, 280, 150, P.blue2, 30) + h.puddle(70, 262, 80) + h.puddle(240, 278, 70),
  subj: h.days3(20, 18, 0) + k.person({ x: 150, y: 236, s: .95, top: P.gold, bottom: P.blue, arms: ["down", "up"], hair: "short", hc: P.hair.brown, shoes: P.red2 }) + h.umbrella(186, 82, 1.05, P.blue2) + h.puddle(150, 238, 90),
}));
S.manana_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallGreen, window: false }) + h.win(210, 36, 70, 60, "night") + k.bed(196, 236, 110, P.purple),
  subj: h.days3(24, 24, 2) + k.person({ x: 100, y: 236, s: .9, legs: "sit", top: P.teal, bottom: P.navy, arms: ["front", "front"], mood: "sad", hair: "pony", hc: P.hair.blond })
    + k.table(20, 158, 160, 58) + h.book(100, 166, 60, 18, P.red2) + h.paper(150, 156, 36, 26, "?") + k.R(30, 142, 30, 8, P.blue, 2) + k.R(28, 150, 34, 8, P.gold, 2) + h.deskLamp(24, 158),
}));
S.manana_2 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wall, window: false }) + k.flat(`<rect x="196" y="34" width="96" height="120" fill="${P.wallGreen}"/><path d="M196,34 V154" stroke="${P.leaf}" stroke-width="3" opacity=".5"/>`) + k.flat(`<path d="M0,236 h300 v20 h-300Z" fill="${P.cream}" opacity=".8"/>`),
  subj: h.days3(24, 26, 2) + h.ladder(236, 236, 130) + k.person({ x: 150, y: 236, s: .95, top: P.white, bottom: P.blue2, arms: ["down", "up"], hair: "short", hc: P.hair.red, hat: "cap" }) + h.roller(186, 112, P.leaf) + h.paintCan(82, 236, P.leaf),
}));
S.ahora_1 = sc((k, h, P) => ({
  bg: k.bg.park({ sun: false }) + k.L("M20,40 V200 M280,40 V200", P.grayD, 5) + k.R(16, 30, 268, 32, P.red2, 4) + k.text(150, 53, "SALIDA", 20, P.white) + k.flat(`<rect x="0" y="230" width="300" height="10" fill="#fff"/>`),
  subj: k.person({ x: 146, y: 238, s: .85, legs: "run", arms: ["back", "out"], top: P.blue2, bottom: P.navy, hair: "short", hc: P.hair.black, skin: P.skin[3] })
    + k.person({ x: 236, y: 238, s: .85, legs: "run", arms: ["back", "out"], top: P.gold, bottom: P.navy, hair: "pony", hc: P.hair.brown, skin: P.skin[1] })
    + k.person({ x: 40, y: 238, s: .72, top: P.red2, bottom: P.dark, arms: ["down", "up"], hair: "short", hc: P.hair.gray, mood: "wow" }) + k.L("M69,137 V108", P.dark, 3) + k.P("M69,108 h24 v8 h-24Z M69,116 h24 v8 h-24Z", P.white) + k.D(`<path d="M75,108 h6 v8 h-6Z M87,108 h6 v8 h-6Z M69,116 h6 v8 h-6Z M81,116 h6 v8 h-6Z" fill="${P.ink}"/>`),
}));
S.ahora_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + k.lamp(262, 236),
  subj: h.win(70, 36, 160, 136, "rain") + k.flat(`<path d="M76,172 h148" stroke="${P.woodL}" stroke-width="8"/>`) + h.cloud(120, 60, .9, P.grayD) + h.cloud(184, 66, .8, P.grayD)
    + k.person({ x: 150, y: 236, s: .95, face: "back", arms: ["up", "front"], top: P.red, bottom: P.navy, hair: "pony", hc: P.hair.brown }),
}));
S.despues_1 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false }) + h.win(214, 40, 66, 56, "day"),
  subj: k.table(18, 156, 96, 60) + k.plate(66, 154, 64) + k.D(`<circle cx="58" cy="150" r="2" fill="${P.tan}"/><circle cx="70" cy="151" r="1.6" fill="${P.tan}"/>`) + k.L("M88,152 l14,-14", P.gray, 3)
    + k.sofa(136, 236, 136, P.blue2) + k.person({ x: 204, y: 236, s: .9, legs: "sit", mood: "sleep", arms: ["hold", "hold"], top: P.gold, bottom: P.navy, hair: "short", hc: P.hair.black, skin: P.skin[2] })
    + h.zzz(230, 92, 1) + h.arrow(80, 128, 150, 110, P.red2, 3.5, -30),
}));
S.despues_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ sun: false }) + h.cloud(70, 60, 1.4, P.grayD) + h.rain(26, 84, 96, 110, P.blue2, 16)
    + k.D([P.red2, P.orange, P.gold, P.leaf, P.blue2].map((c, i) => `<path d="M${150 + i * 7},200 A${70 - i * 7},${70 - i * 7} 0 0 1 ${290 - i * 7},200" fill="none" stroke="${c}" stroke-width="7" opacity=".85"/>`).join("")) + h.sun(240, 60, 22),
  subj: h.arrow(110, 70, 190, 70, P.red2, 4, -12) + k.person({ x: 150, y: 236, s: .95, arms: ["down", "hold"], top: P.yellow, bottom: P.blue, hair: "curly", hc: P.hair.black, skin: P.skin[4] }) + h.umbrella(166, 186, .9, P.blue2, false) + h.puddle(70, 236, 70),
}));
S.antes_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "day", wx: 30, wy: 30 }),
  subj: k.person({ x: 78, y: 236, s: .95, arms: ["down", "down"], top: P.teal, bottom: P.navy, hair: "short", hc: P.hair.brown })
    + h.counter(14, 236, 128, 82) + k.D(`<path d="M40,148 h76" stroke="${P.gray}" stroke-width="5" stroke-linecap="round"/>`) + k.L("M30,146 v-30 q0,-8 10,-8 h18 v8", P.gray, 6) + k.D(`<path d="M58,124 v20" stroke="${P.blueL}" stroke-width="5" stroke-linecap="round"/>`) + k.C(66, 150, 6.5, P.skin[0]) + k.C(86, 150, 6.5, P.skin[0]) + h.bubbles([[56, 152, 4], [92, 140, 5], [78, 136, 3.5], [98, 150, 3]])
    + h.arrow(150, 120, 196, 120, P.red2, 3.5, -16) + k.table(184, 156, 106, 60) + k.plate(236, 154, 74) + h.bowl(236, 150, .7, P.blue2) + k.L("M276,150 v-22", P.gray, 3),
}));
S.antes_2 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false }) + h.win(220, 36, 64, 56, "day") + k.plant(268, 236, .7),
  subj: h.frame(36, 36, 96, 108, k.head({ x: 84, y: 92, r: 28, hair: "long", hc: P.hair.brown, skin: P.skin[1] }) + k.R(60, 124, 48, 14, P.purple, 6))
    + k.person({ x: 196, y: 236, s: 1, arms: ["point", "down"], top: P.purple, bottom: P.dark, hair: "short", hc: P.hair.brown, skin: P.skin[1], mood: "laugh" }),
}));

// ---------- siempre / nunca / a veces ----------
S.siempre_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "dawn", wx: 210, wy: 34 }) + h.counter(200, 236, 92, 76) + k.R(214, 116, 34, 44, P.dark, 4) + k.R(220, 140, 22, 18, P.blueL, 2) + k.R(254, 138, 26, 22, P.red2, 4),
  subj: h.week(20, 34, 176, [tick, tick, tick, tick, tick, tick, tick]) + k.person({ x: 104, y: 236, s: .95, arms: ["down", "front"], top: P.rose, bottom: P.navy, hair: "bun", hc: P.hair.black, skin: P.skin[2], mood: "happy" }) + k.cup(150, 172, P.blue2, true),
}));
S.siempre_2 = sc((k, h, P) => {
  const dx = 150, base = 190, s = .78;
  return {
    bg: k.bg.living({ window: false, frame: false }) + k.lamp(276, 236),
    subj: h.week(62, 24, 176, [tick, tick, tick, tick, tick, tick, tick]) + k.sofa(52, 236, 196, P.teal) + k.dog(dx, base, s)
      + k.D(`<circle cx="${dx - 12 * s}" cy="${base - 102 * s}" r="${4.6 * s}" fill="${P.brown}"/><circle cx="${dx + 12 * s}" cy="${base - 102 * s}" r="${4.6 * s}" fill="${P.brown}"/>`) + k.line(`M${dx - 16 * s},${base - 102 * s} q${4 * s},${3 * s} ${8 * s},0 M${dx + 8 * s},${base - 102 * s} q${4 * s},${3 * s} ${8 * s},0`, P.ink, 2.2) + h.zzz(196, 104, .9),
  };
});
S.nunca_1 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false, wall: P.wall }) + h.win(214, 26, 66, 54, "day"),
  subj: h.week(20, 26, 176, [X, X, X, X, X, X, X]) + k.person({ x: 120, y: 236, s: .95, legs: "sit", arms: ["down", "out"], top: P.leaf, bottom: P.navy, hair: "long", hc: P.hair.red, mood: "happy" })
    + k.table(30, 160, 240, 56) + k.plate(110, 158, 70) + h.salad(110, 156, .9) + k.plate(232, 158, 64) + h.steak(232, 156, .9)
    + k.D(`<path d="M206,126 l52,40 M258,126 l-52,40" stroke="${P.red2}" stroke-width="6" stroke-linecap="round"/>`),
}));
S.nunca_2 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false }) + k.flat(`<rect x="0" y="120" width="300" height="110" fill="${P.white}" opacity=".35"/>`) + k.R(220, 120, 60, 6, P.gray, 3) + k.R(232, 126, 30, 50, P.rose, 3),
  subj: h.week(110, 26, 176, [X, X, X, X, X, X, X], { col: P.blue2 }) + h.tub(18, 236, 150) + h.bubbles([[40, 176, 10], [62, 170, 12], [86, 174, 10], [110, 168, 13], [134, 174, 10], [150, 178, 8]]) + k.cat(236, 236, 1, P.grayD, P.ink)
    + k.line("M206,206 l-14,-4 M206,218 l-16,0", P.ink, 2.4),
}));
S.a_veces_1 = sc((k, h, P) => ({
  bg: k.bg.street(),
  subj: h.week(18, 16, 160, [tick, X, X, tick, X, null, null], { col: P.red2 }) + h.bike(150, 270, 1.15, P.teal)
    + k.person({ x: 134, y: 246, s: .9, legs: "sit", arms: ["front", "front"], top: P.gold, bottom: P.navy, hair: "short", hc: P.hair.black, hat: "cap" }) + k.L("M170,174 L176,212", P.dark, 4),
}));
S.a_veces_2 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "day", wx: 214, wy: 32 }) + k.R(20, 70, 70, 6, P.woodL, 2) + k.R(26, 50, 12, 20, P.red, 3) + k.R(44, 46, 12, 24, P.gold, 3) + k.R(64, 54, 14, 16, P.teal, 3),
  subj: h.week(20, 96, 140, [X, tick, X, X, tick, X, X], { col: P.teal }) + k.person({ x: 110, y: 236, s: 1, age: "kid", arms: ["down", "front"], top: P.blue2, bottom: P.dark, hair: "kid", hc: P.hair.brown, mood: "laugh" })
    + h.stove(160, 236, 100) + k.L("M146,170 L184,150", P.dark, 5) + k.E(214, 150, 30, 7, P.dark) + k.food.egg(214, 146, .55) + k.line("M204,132 q-5,-8 0,-16 M222,132 q-5,-8 0,-16", P.white, 3),
}));

// ---------- pronto / tarde / temprano ----------
S.pronto_1 = sc((k, h, P) => ({
  bg: k.bg.park() + k.flat(`<path d="M0,40 h30 M0,62 h20 M4,84 h26" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
  subj: h.cloud(76, 66, 1.5, P.grayD) + h.cloud(138, 90, 1.1, P.gray) + h.drops([[60, 104], [90, 112], [130, 118]]) + h.arrow(170, 70, 214, 70, P.ink, 3.5, -8)
    + k.person({ x: 206, y: 236, s: .95, arms: ["point", "hold"], top: P.lilac, bottom: P.navy, hair: "long", hc: P.hair.black, skin: P.skin[2], mood: "wow" }) + h.umbrella(217, 190, .95, P.red2, false),
}));
S.pronto_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + h.house(14, 236, 132, 120, P.yellow) + h.win(28, 136, 36, 34, "day"),
  subj: k.door(72, 236, 58, 108, P.blue) + k.person({ x: 101, y: 236, s: .8, arms: ["down", "wave"], top: P.red, bottom: P.dark, hair: "bun", hc: P.hair.gray, glasses: true })
    + k.person({ x: 210, y: 236, s: .95, legs: "walk", arms: ["wave", "down"], top: P.teal, bottom: P.navy, hair: "short", hc: P.hair.brown, beard: true }) + h.suitcase(252, 236, .9, P.red2),
}));
S.tarde_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wall3, window: false }) + h.board(16, 30, 150, 86, k.line("M34,56 h40 M34,76 h60 M34,96 h30 M110,56 l12,26 l12,-26", P.white, 3)),
  subj: h.wallClock(244, 62, 24, 9, 25) + k.door(206, 236, 74, 140, P.woodL, .55)
    + k.person({ x: 40, y: 236, s: .8, age: "kid", legs: "sit", top: P.gold, bottom: P.navy, hair: "kid", hc: P.hair.black }) + h.schoolDesk(40, 236, 62)
    + k.person({ x: 100, y: 236, s: .8, age: "kid", legs: "sit", top: P.lilac, bottom: P.navy, hair: "pony", hc: P.hair.red }) + h.schoolDesk(100, 236, 62)
    + k.person({ x: 158, y: 236, s: .88, arms: ["down", "up"], top: P.purple, bottom: P.dark, hair: "bun", hc: P.hair.brown, glasses: true, mood: "angry" })
    + k.person({ x: 244, y: 236, s: .95, age: "kid", legs: "run", arms: ["out", "back"], top: P.red2, bottom: P.blue, hair: "kid", hc: P.hair.brown, mood: "wow" }),
}));
S.tarde_2 = sc((k, h, P) => ({
  bg: office(k, h, P, { win: "night" }) + k.R(20, 60, 50, 70, P.white, 3) + k.D(`<path d="M28,74 h34 M28,88 h28 M28,102 h34 M28,116 h20" stroke="${P.gray}" stroke-width="3"/>`),
  subj: h.wallClock(128, 62, 26, 11, 0) + k.person({ x: 132, y: 236, s: .95, legs: "sit", arms: ["front", "front"], top: P.blue, bottom: P.dark, hair: "short", hc: P.hair.black, beard: true, mood: "tired", skin: P.skin[1] })
    + k.table(30, 160, 230, 56) + h.laptop(196, 158, 58) + h.deskLamp(36, 160) + k.cup(250, 158, P.white),
}));
S.temprano_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallGreen, window: false }) + h.win(26, 30, 100, 80, "dawn"),
  subj: k.bed(170, 236, 120, P.blue2) + h.nightstand(22, 236, 54, 56) + h.alarm(49, 180, .75, 6, 0, true)
    + k.person({ x: 120, y: 236, s: .95, arms: ["up", "up"], top: P.lilac, bottom: P.lilac, hair: "curly", hc: P.hair.brown, mood: "eat", skin: P.skin[1] }),
}));
S.temprano_2 = sc((k, h, P) => ({
  bg: k.flat(`<rect width="300" height="300" fill="${P.sun}"/><circle cx="270" cy="236" r="40" fill="${P.orange}"/><rect y="236" width="300" height="64" fill="${P.grayD}"/>`) + k.R(0, 236, 300, 8, P.grayL, 0),
  subj: h.storefront(12, 236, 180, 170, { name: "PANADERÍA", col: P.tan, awn: P.brown }) + k.food.bread(44, 186, .44) + k.food.bread(84, 186, .44) + k.food.bread(64, 160, .38) + k.L("M280,236 V80", P.dark, 5) + h.wallClock(280, 62, 15, 7, 0, { rim: P.dark })
    + k.person({ x: 230, y: 238, s: .9, arms: ["hold", "hold"], top: P.white, bottom: P.dark, hair: "short", hc: P.hair.brown, mood: "laugh" }) + k.C(220, 98, 8, P.white) + k.C(230, 92, 9, P.white) + k.C(240, 98, 8, P.white) + k.R(212, 101, 36, 9, P.white, 3)
    + k.R(198, 160, 64, 26, P.leaf, 4) + k.text(230, 178, "ABIERTO", 11, P.white),
}));

// ---------- día / semana / mes / año ----------
S.dia_1 = sc((k, h, P) => ({
  bg: k.bg.park({ sun: false }) + h.sun(232, 64, 26),
  subj: k.person({ x: 140, y: 236, s: 1, arms: ["up", "up"], top: P.gold, bottom: P.blue2, hair: "long", hc: P.hair.blond, mood: "laugh", dress: true })
    + h.flower(60, 240, 1, P.pink) + h.flower(84, 246, .8, P.purple) + h.flower(210, 244, .9, P.red2) + h.flower(236, 250, .8, P.gold) + k.bird(80, 100, .8) + k.bird(118, 76, .6, P.red2),
}));
S.dia_2 = sc((k, h, P) => {
  const cx = 150, cy = 150, r = 112, d = [...Array(24)].map((_, i) => { const a = i * Math.PI / 12, l = i % 6 ? .9 : .82; return `<path d="M${(cx + Math.sin(a) * r * .97).toFixed(1)},${(cy - Math.cos(a) * r * .97).toFixed(1)} L${(cx + Math.sin(a) * r * l).toFixed(1)},${(cy - Math.cos(a) * r * l).toFixed(1)}" stroke="${P.ink}" stroke-width="${i % 6 ? 2 : 4}" stroke-linecap="round"/>`; }).join("");
  return {
    bg: k.bg.halo(P.cream, P.paper, P.wall3),
    subj: k.C(cx, cy, r + 6, P.dark) + k.P(`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}Z`, P.sky) + k.P(`M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}Z`, P.navy)
      + h.sun(cx, cy - 60, 20) + h.moon(cx - 4, cy + 62, 18) + h.stars([[cx - 50, cy + 40, .8], [cx + 46, cy + 50, .7], [cx + 30, cy + 80, .6]]) + k.D(d)
      + k.C(cx, cy, 34, P.white) + k.text(cx, cy + 14, "24", 38, P.ink) + k.text(cx, cy + 28, "h", 11, P.grayD),
  };
});
S.semana_1 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false }) + k.plant(268, 236, .7),
  subj: h.week(16, 40, 268, [1, 2, 3, 4, 5, 6, 7], { h: 70, col: P.blue }) + k.person({ x: 150, y: 236, s: .85, arms: ["down", "up"], top: P.red, bottom: P.navy, hair: "short", hc: P.hair.black, skin: P.skin[3], mood: "laugh" }),
}));
S.semana_2 = sc((k, h, P) => {
  const db = (x, y, s) => k.D(`<path d="M${x - s},${y} h${2 * s}" stroke="${P.dark}" stroke-width="${s * .35}"/><rect x="${x - s * 1.25}" y="${y - s * .6}" width="${s * .45}" height="${s * 1.2}" fill="${P.dark}" rx="1"/><rect x="${x + s * .8}" y="${y - s * .6}" width="${s * .45}" height="${s * 1.2}" fill="${P.dark}" rx="1"/>`);
  return {
    bg: k.bg.room({ wall: P.wallBlue, floor: P.floor2, window: false }) + k.flat(`<rect x="70" y="224" width="160" height="16" rx="4" fill="${P.blue}"/>`) + k.R(240, 160, 50, 8, P.grayD, 2) + k.R(248, 168, 6, 68, P.grayD, 2) + k.R(276, 168, 6, 68, P.grayD, 2) + h.dumbbell(266, 150, .5) + h.dumbbell(266, 186, .5),
    subj: h.week(16, 22, 190, [db, null, db, null, db, null, null], { col: P.blue2 }) + k.person({ x: 150, y: 236, s: .9, arms: ["up", "up"], top: P.red2, bottom: P.dark, hair: "pony", hc: P.hair.brown, skin: P.skin[1], mood: "angry" })
      + h.dumbbell(114, 108, .6) + h.dumbbell(186, 108, .6),
  };
});
S.mes_1 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false, wall: P.wall }) + k.plant(30, 236, .7),
  subj: h.month(22, 26, 196, 170, "JUNIO", { n: 30, circle: [30], col: P.teal }) + k.person({ x: 250, y: 236, s: .9, arms: ["point", "down"], top: P.gold, bottom: P.blue, hair: "long", hc: P.hair.brown }),
}));
S.mes_2 = sc((k, h, P) => {
  const m = (x, name, c) => h.month(x, 22, 62, 60, name, { n: 30, circle: [1], col: c, nums: false, icons: { 1: (cx, cy, s) => k.D(`<rect x="${cx - 4}" y="${cy - 3}" width="8" height="6" fill="${P.leaf}"/>`) } });
  return {
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.R(20, 92, 110, 144, P.brownD, 3) + k.R(28, 100, 94, 136, P.wood, 3) + k.C(112, 170, 4, P.gold) + k.R(56, 108, 38, 16, P.paper, 3) + k.text(75, 121, "3B", 12, P.ink),
    subj: m(70, "ENERO", P.blue2) + m(140, "FEBRERO", P.red2) + m(210, "MARZO", P.leaf)
      + k.person({ x: 80, y: 236, s: .88, arms: ["down", "front"], top: P.grayD, bottom: P.dark, hair: "bald", hc: P.hair.gray, must: true, glasses: true })
      + k.person({ x: 210, y: 236, s: .92, arms: ["front", "down"], top: P.orange, bottom: P.navy, hair: "long", hc: P.hair.black, skin: P.skin[3] }) + h.money(148, 160, .8),
  };
});
S.ano_1 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.garland(40, 260, 30, 8),
  subj: h.balloon(48, 96, P.red2, 80) + h.balloon(262, 90, P.blue2, 86) + k.person({ x: 110, y: 236, s: 1, age: "kid", arms: ["down", "up"], top: P.teal, bottom: P.navy, hair: "kid", hc: P.hair.brown, mood: "laugh" }) + h.hat(110, 120, .9, P.red2)
    + k.table(130, 168, 140, 48) + h.cake(200, 166, 96, 5, P.rose) + k.text(200, 80, "5", 50, P.red2, 900),
}));
S.ano_2 = sc((k, h, P) => {
  const M = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"], C = [P.blue2, P.blue2, P.leaf, P.leaf, P.leaf, P.gold, P.gold, P.gold, P.orange, P.orange, P.orange, P.blue2];
  return {
    bg: k.bg.room({ window: false, wall: P.wall3 }) + k.plant(272, 236, .6),
    subj: k.R(20, 20, 260, 196, P.paper, 6) + M.map((m, i) => h.month(30 + (i % 4) * 62, 30 + Math.floor(i / 4) * 62, 56, 56, m, { n: 30, col: C[i], nums: false })).join(""),
  };
});
S.hora_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wall2, window: false }) + k.R(70, 140, 160, 12, P.wood, 3),
  subj: h.wallClock(44, 64, 26, 8, 0) + h.wallClock(256, 64, 26, 10, 0, { span: [8, 10] }) + h.arrow(80, 30, 220, 30, P.red2, 4, -14)
    + k.R(92, 66, 116, 74, P.dark, 4) + k.flat(`<rect x="98" y="72" width="104" height="62" fill="${P.navy}"/>`) + h.mountain(130, 134, 60, 40, P.leafD) + h.mountain(170, 134, 70, 52, P.leaf) + h.moon(186, 88, 8)
    + k.person({ x: 104, y: 252, s: .9, face: "back", top: P.red, hair: "long", hc: P.hair.brown }) + k.person({ x: 196, y: 252, s: .9, face: "back", top: P.blue, hair: "short", hc: P.hair.black })
    + k.R(30, 188, 240, 70, P.teal, 18) + k.P("M140,196 h22 l-4,30 h-14Z", P.red2) + k.C(144, 194, 6, P.cream) + k.C(152, 190, 7, P.cream) + k.C(159, 195, 6, P.cream),
}));
S.hora_2 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false, wall: P.wall }) + h.win(222, 40, 62, 56, "night"),
  subj: h.wallClock(150, 54, 30, 9, 0)
    + k.person({ x: 70, y: 236, s: .82, legs: "sit", top: P.blue2, hair: "short", hc: P.hair.brown, beard: true, mood: "laugh" }) + k.person({ x: 150, y: 236, s: .95, age: "kid", legs: "sit", top: P.gold, hair: "pony", hc: P.hair.brown, mood: "eat" }) + k.person({ x: 230, y: 236, s: .82, legs: "sit", top: P.red, hair: "long", hc: P.hair.black })
    + k.table(20, 172, 260, 44) + k.plate(70, 170, 54) + k.plate(150, 170, 54) + k.plate(230, 170, 54) + h.pot(110, 166, .48, P.red2) + h.glass(188, 170, .6, P.red2) + h.glass(268, 170, .55, P.blueL),
}));
S.minuto_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "day", wx: 216, wy: 30, cab: 20 }) + h.counter(214, 236, 80, 76) + k.R(226, 150, 50, 14, P.white, 3) + k.food.egg(240, 152, .3) + k.food.egg(260, 152, .3),
  subj: h.stopwatch(64, 152, 40, "3:00") + h.stove(112, 236, 96) + k.R(126, 108, 68, 44, P.grayD, 7) + k.E(160, 108, 34, 7, P.blueL) + k.E(154, 108, 10, 7, P.white) + h.bubbles([[140, 104, 3], [172, 106, 3], [164, 102, 2.4]]) + k.line("M146,96 q-6,-8 0,-16 q6,-8 0,-16 M172,96 q-6,-8 0,-16 q6,-8 0,-16", P.white, 3),
}));
S.minuto_2 = sc((k, h, P) => ({
  bg: k.bg.park({ sun: false }),
  subj: h.stopwatch(224, 82, 40, "10:00") + k.person({ x: 120, y: 236, s: 1, legs: "run", arms: ["back", "out"], top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.black, skin: P.skin[2], shoes: P.teal }) + h.sweat([[150, 92], [96, 100]]),
}));

// ---------- days of the week: a tear-off page with the day's name, plus that day's activity ----------
const day = (h, name, x = 18, y = 18, o = {}) => h.dayPage(x, y, name, o);
S.lunes_1 = sc((k, h, P) => ({
  bg: k.bg.street() + k.R(196, 140, 60, 20, P.paper, 3) + k.text(226, 155, "OFICINA", 10, P.ink),
  subj: day(h, "lunes") + k.person({ x: 150, y: 236, s: 1, legs: "walk", arms: ["down", "down"], top: P.navy, bottom: P.dark, hair: "short", hc: P.hair.black, skin: P.skin[2], glasses: true }) + h.briefcase(180, 220, 1.05),
}));
S.lunes_2 = sc((k, h, P) => ({
  bg: k.bg.classroom() + k.text(115, 76, "Hello!", 28, P.white, 700) + k.text(115, 110, "A B C", 18, P.gold, 700),
  subj: day(h, "lunes", 210, 26, { w: 76, h: 66 }) + k.person({ x: 50, y: 236, s: .9, arms: ["down", "point"], top: P.purple, bottom: P.dark, hair: "bun", hc: P.hair.red, glasses: true })
    + k.person({ x: 186, y: 236, s: .85, age: "kid", legs: "sit", arms: ["down", "up"], top: P.gold, bottom: P.navy, hair: "kid", hc: P.hair.black, skin: P.skin[3], mood: "laugh" }) + h.schoolDesk(186, 236, 72) + k.R(168, 162, 36, 8, P.blue2, 2),
}));
S.martes_1 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="226" width="300" height="74" fill="${P.tan}"/>`),
  subj: day(h, "martes") + k.L("M120,236 V90 M280,236 V90", P.wood, 6) + k.P("M110,96 h180 l-8,26 h-164Z", P.red2) + k.D([0, 1, 2, 3, 4, 5].map(i => `<path d="M${122 + i * 28},96 v26" stroke="#fff" stroke-width="12" opacity=".75"/>`).join(""))
    + k.person({ x: 200, y: 200, s: .75, arms: ["down", "down"], top: P.leaf, hair: "short", hc: P.hair.gray, must: true }) + k.R(116, 168, 168, 68, P.woodL, 3)
    + k.R(124, 150, 48, 20, P.brown, 2) + k.food.apple(136, 150, .3) + k.food.apple(158, 150, .3, P.red) + k.R(178, 150, 48, 20, P.brown, 2) + k.food.banana(200, 156, .55) + k.R(232, 150, 46, 20, P.brown, 2) + k.food.carrot(246, 162, .5) + k.food.carrot(262, 162, .5)
    + k.person({ x: 62, y: 236, s: .95, arms: ["down", "hold"], top: P.blue2, bottom: P.dark, hair: "long", hc: P.hair.brown, dress: true }) + h.basket(78, 196, 44),
}));
S.martes_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,214 H300 V300 H0Z" fill="${P.teal}"/><path d="M20,224 H280 L296,292 H4Z" fill="none" stroke="#fff" stroke-width="3"/><path d="M150,224 V292" stroke="#fff" stroke-width="3"/>`),
  subj: day(h, "martes") + k.L("M22,236 V196 M278,236 V196", P.dark, 4) + k.D([...Array(9)].map((_, i) => `<path d="M${30 + i * 30},198 V236" stroke="${P.white}" stroke-width="1.2"/>`).join("") + `<path d="M22,206 H278 M22,218 H278 M22,230 H278" stroke="${P.white}" stroke-width="1.2"/>`) + k.R(20, 194, 260, 5, P.white, 2)
    + k.person({ x: 150, y: 270, s: 1, legs: "run", arms: ["down", "up"], top: P.white, bottom: P.red2, hair: "pony", hc: P.hair.black, skin: P.skin[2], hat: "cap" }) + h.racket(192, 140, 1.1, 30) + h.tennisBall(226, 96, 8),
}));
S.miercoles_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false }) + k.L("M150,40 H296", P.grayD, 2) + k.R(170, 40, 22, 30, P.red2, 2) + k.R(206, 40, 26, 36, P.gold, 2) + k.R(248, 40, 20, 26, P.teal, 2),
  subj: day(h, "miércoles") + h.washer(130, 236, 84) + k.person({ x: 70, y: 236, s: .95, arms: ["down", "hold"], top: P.orange, bottom: P.blue, hair: "curly", hc: P.hair.black, skin: P.skin[3] }) + h.basket(78, 196, 50) + h.basket(250, 236, 60),
}));
S.miercoles_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }),
  subj: day(h, "miércoles", 108, 16)
    + k.person({ x: 60, y: 236, s: .9, legs: "sit", top: P.grayD, hair: "bald", hc: P.hair.gray, glasses: true, beard: true, mood: "laugh" }) + k.person({ x: 150, y: 236, s: .9, age: "kid", legs: "sit", top: P.blue2, hair: "kid", hc: P.hair.brown }) + k.person({ x: 240, y: 236, s: .9, legs: "sit", top: P.purple, hair: "bun", hc: P.hair.gray, glasses: true })
    + k.table(18, 170, 264, 46) + k.plate(60, 168, 58) + k.plate(150, 168, 58) + k.plate(240, 168, 58) + h.pot(196, 166, .5, P.orange, true) + k.food.bread(104, 166, .3),
}));
S.jueves_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.white, floor: P.grayL, window: false }) + k.R(220, 30, 50, 50, P.white, 4) + k.flat(`<path d="M239,40 h12 v14 h14 v12 h-14 v14 h-12 v-14 h-14 v-12 h14Z" fill="${P.red2}"/>`) + k.R(120, 40, 70, 80, P.paper, 3) + k.text(155, 62, "E", 18, P.ink) + k.text(155, 82, "F P", 12, P.ink) + k.text(155, 98, "T O Z", 9, P.ink),
  subj: day(h, "jueves") + k.R(150, 168, 130, 24, P.blueL, 6) + k.R(158, 192, 8, 44, P.grayD, 2) + k.R(264, 192, 8, 44, P.grayD, 2)
    + k.person({ x: 214, y: 236, s: .85, legs: "sit", top: P.gold, bottom: P.blue, hair: "short", hc: P.hair.brown, mood: "sick" })
    + k.person({ x: 92, y: 236, s: 1, arms: ["down", "front"], top: P.white, bottom: P.blue, hair: "long", hc: P.hair.black, skin: P.skin[2], glasses: true }) + k.line("M78,140 q14,26 28,0 M92,154 v18", P.dark, 2.4) + k.C(92, 176, 5, P.grayD),
}));
S.jueves_2 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wall, window: false }) + h.win(110, 30, 90, 80, "day"),
  subj: day(h, "jueves") + h.pottedPlant(170, 236, 1, P.pink) + h.pottedPlant(234, 236, .8) + h.pottedPlant(276, 236, .6, P.gold)
    + k.person({ x: 86, y: 236, s: .95, arms: ["down", "front"], top: P.teal, bottom: P.navy, hair: "bun", hc: P.hair.brown }) + h.wateringCan(126, 172, .9) + h.drops([[176, 140], [168, 152], [182, 156]]),
}));
S.viernes_1 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.garland(110, 290, 28, 7) + k.R(250, 150, 36, 86, P.dark, 4) + k.C(268, 178, 11, P.grayD) + k.C(268, 212, 14, P.grayD),
  subj: day(h, "viernes") + h.balloon(130, 92, P.gold, 60) + h.balloon(232, 86, P.purple, 70)
    + k.person({ x: 90, y: 236, s: .9, arms: ["up", "out"], top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.black, dress: true, mood: "laugh", skin: P.skin[3] }) + k.person({ x: 180, y: 236, s: .9, arms: ["out", "up"], top: P.teal, bottom: P.dark, hair: "curly", hc: P.hair.brown, mood: "laugh" })
    + h.notes([[140, 120], [236, 140, 1.2], [36, 130]]),
}));
S.viernes_2 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false, wall: P.wall2 }) + h.win(206, 26, 76, 60, "night"),
  subj: day(h, "viernes") + k.person({ x: 70, y: 236, s: .9, legs: "sit", arms: ["down", "front"], top: P.gold, hair: "short", hc: P.hair.brown, mood: "eat" }) + k.person({ x: 232, y: 236, s: .9, legs: "sit", arms: ["front", "down"], top: P.blue2, hair: "pony", hc: P.hair.black, mood: "laugh", skin: P.skin[2] })
    + k.table(20, 172, 260, 44) + k.E(150, 168, 62, 12, P.woodL) + k.g("translate(150 158) scale(1 .45) translate(-150 -158)", h.pizza(150, 158, 56)) + k.P("M106,150 l-18,-16 l14,-8 q10,8 4,24Z", P.tan) + k.C(98, 140, 3, P.redD),
}));
S.sabado_1 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + k.flat(`<rect y="190" width="300" height="110" fill="${P.tile}"/>`),
  subj: day(h, "sábado") + k.R(20, 206, 260, 70, P.blue2, 8) + k.D(`<path d="M30,226 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 M30,252 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`)
    + k.L("M240,210 V170 q0,-10 10,-10 M262,210 V170 q0,-10 10,-10", P.gray, 5) + k.D(`<path d="M240,184 h22 M240,198 h22" stroke="${P.gray}" stroke-width="4"/>`)
    + k.person({ x: 140, y: 202, s: .9, arms: ["up", "up"], top: P.red2, bottom: P.skin[0], hair: "short", hc: P.hair.black, mood: "laugh", shoes: P.skin[0] }) + k.head({ x: 70, y: 236, r: 16, hair: "long", hc: P.hair.blond, mood: "happy" }) + k.E(70, 246, 26, 6, P.blueL),
}));
S.sabado_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false }) + h.win(206, 36, 70, 60, "day"),
  subj: day(h, "sábado", 112, 18) + k.person({ x: 120, y: 236, s: .95, arms: ["front", "front"], top: P.leaf, bottom: P.blue, hair: "pony", hc: P.hair.red, mood: "happy" }) + h.mop(150, 252) + h.bucket(236, 236, P.red2)
    + h.sparkle([[60, 250, 1.2], [200, 262, 1], [262, 252, .9], [96, 274, .8]], P.white),
}));
S.domingo_1 = sc((k, h, P) => ({
  bg: k.bg.park(),
  subj: day(h, "domingo") + k.person({ x: 110, y: 236, s: 1, legs: "walk", arms: ["down", "out"], top: P.purple, bottom: P.navy, hair: "short", hc: P.hair.blond, mood: "laugh" }) + k.dog(220, 240, .7, P.tan, P.brown) + k.line("M172,142 Q200,170 214,176", P.red2, 3),
}));
S.domingo_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.win(206, 34, 72, 60, "day"),
  subj: day(h, "domingo") + h.armchair(140, 236, P.red) + k.person({ x: 140, y: 236, s: .92, legs: "sit", arms: ["front", "front"], top: P.blue2, bottom: P.dark, hair: "bald", hc: P.hair.gray, glasses: true, must: true })
    + h.newspaper(140, 196, 86, 56) + k.R(232, 186, 50, 8, P.woodL, 3) + k.R(252, 194, 8, 42, P.wood, 2) + k.cup(256, 186, P.white, true),
}));

// ---------- months: a month page plus what that month means ----------
const monthPage = (h, P, name, x = 16, y = 16, o = {}) => h.month(x, y, o.w || 92, o.h || 84, name, { n: o.n || 31, start: o.start || 2, nums: false, col: o.col || P.red2, ...o });
S.enero_1 = sc((k, h, P) => ({
  bg: k.flat(`<rect width="300" height="300" fill="${P.grayL}"/><path d="M0,200 C80,186 180,214 300,196 V300 H0Z" fill="${P.white}"/>`) + h.snow(10, 10, 280, 220, 34),
  subj: monthPage(h, P, "ENERO", 16, 16, { col: P.blue2 }) + k.C(228, 214, 28, P.white) + k.C(228, 170, 21, P.white) + k.C(228, 136, 15, P.white) + k.P("M228,138 l14,3 l-14,3Z", P.orange) + k.D(`<circle cx="223" cy="132" r="2" fill="${P.ink}"/><circle cx="233" cy="132" r="2" fill="${P.ink}"/>`) + k.R(214, 116, 28, 6, P.dark, 2) + k.R(219, 98, 18, 20, P.dark, 2)
    + k.person({ x: 120, y: 236, s: 1, arms: ["hold", "hold"], top: P.brownD, bottom: P.navy, hair: "short", hc: P.hair.brown, mood: "sad", shoes: P.dark }) + h.scarf(120, 236, 1) + h.beanie(120, 112, 22, P.red2),
}));
S.enero_2 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false, wall: P.wall }) + k.plant(272, 236, .6),
  subj: h.month(20, 26, 170, 150, "ENERO", { n: 31, start: 2, col: P.blue2, circle: [12], hl: [12], nums: false, icons: { 12: (cx, cy) => k.D(`<rect x="${cx - 8}" y="${cy - 2}" width="16" height="9" rx="2" fill="${P.rose}"/><rect x="${cx - 1}" y="${cy - 9}" width="2.4" height="7" fill="${P.blue2}"/><circle cx="${cx}" cy="${cy - 11}" r="2" fill="${P.orange}"/>`) } })
    + k.person({ x: 228, y: 236, s: .95, arms: ["point", "down"], top: P.red2, bottom: P.navy, hair: "long", hc: P.hair.black, mood: "laugh", skin: P.skin[2] }) + h.hat(228, 100, .8, P.gold),
}));
S.abril_1 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ sun: false, sky: P.grayL }) + h.cloud(150, 40, 1.4, P.gray) + h.cloud(250, 60, 1, P.gray) + h.rain(10, 70, 280, 150, P.blue2, 26),
  subj: monthPage(h, P, "ABRIL", 16, 16, { n: 30, col: P.leaf }) + h.flower(60, 250, 1, P.pink) + h.flower(84, 256, .8, P.gold) + h.flower(240, 252, 1, P.purple) + h.flower(264, 258, .8, P.red2)
    + k.person({ x: 150, y: 240, s: .95, arms: ["down", "up"], top: P.gold, bottom: P.blue, hair: "short", hc: P.hair.black, shoes: P.red2, mood: "laugh" }) + h.umbrella(186, 86, 1.05, P.red2) + h.puddle(150, 244, 96),
}));
S.abril_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + k.L("M110,236 V110 A80,80 0 0 1 270,110 V236", P.white, 10) + [[110, 150], [116, 110], [140, 66], [190, 46], [240, 66], [264, 110], [270, 150]].map(([x, y], i) => k.C(x, y, 9, [P.rose, P.pink, P.white][i % 3])).join(""),
  subj: monthPage(h, P, "ABRIL", 16, 16, { n: 30, col: P.pink, circle: [18], icons: { 18: (cx, cy) => k.D(`<path d="M${cx},${cy + 4} l-5,-5 a3,3 0 0 1 5,-4 a3,3 0 0 1 5,4Z" fill="${P.red2}"/>`) } })
    + k.E(158, 134, 26, 50, P.white) + k.person({ x: 160, y: 236, s: .95, dress: true, arms: ["down", "hold"], top: P.white, bottom: P.white, hair: "bun", hc: P.hair.brown, mood: "laugh", shoes: P.white })
    + k.C(171, 164, 9, P.pink) + k.C(162, 168, 7, P.rose) + k.C(178, 172, 6, P.red2)
    + k.person({ x: 226, y: 236, s: 1, arms: ["hold", "down"], top: P.navy, bottom: P.navy, hair: "short", hc: P.hair.black, skin: P.skin[3], mood: "laugh" }) + k.P("M220,140 l6,8 l6,-8Z", P.red2),
}));
S.julio_1 = sc((k, h, P) => ({
  bg: k.bg.beach(),
  subj: monthPage(h, P, "JULIO", 16, 16, { col: P.orange }) + k.L("M200,252 L214,130", P.dark, 4) + k.P("M150,150 Q210,90 278,128 Q214,124 150,150Z", P.red2) + k.D(`<path d="M182,134 Q206,112 214,124 M240,114 Q232,118 214,128" stroke="#fff" stroke-width="5" fill="none"/>`)
    + k.person({ x: 100, y: 250, s: .9, arms: ["down", "wave"], top: P.teal, bottom: P.skin[1], skin: P.skin[1], hair: "long", hc: P.hair.brown, shoes: P.skin[1], mood: "laugh" }) + k.person({ x: 160, y: 254, s: .9, age: "kid", arms: ["down", "hold"], top: P.gold, bottom: P.skin[0], hair: "kid", hc: P.hair.blond, shoes: P.skin[0] })
    + h.bucket(240, 262, P.gold) + k.ball(46, 258, 14, P.red2),
}));
S.julio_2 = sc((k, h, P) => ({
  bg: k.bg.park({ sun: false }) + h.sun(240, 60, 24),
  subj: monthPage(h, P, "JULIO", 16, 16, { col: P.orange }) + k.person({ x: 100, y: 236, s: .95, age: "kid", arms: ["down", "front"], top: P.red2, bottom: P.blue, hair: "kid", hc: P.hair.black, mood: "laugh", skin: P.skin[3] }) + h.icecream(132, 178, 1.1, P.rose)
    + k.person({ x: 200, y: 236, s: .95, age: "kid", arms: ["front", "down"], top: P.gold, bottom: P.leaf, hair: "pony", hc: P.hair.red, mood: "laugh" }) + h.icecream(168, 180, 1.1, P.leaf),
}));
S.diciembre_1 = sc((k, h, P) => ({
  bg: k.bg.store(),
  subj: monthPage(h, P, "DICIEMBRE", 16, 128, { w: 96, col: P.red2 }) + k.person({ x: 186, y: 236, s: 1, arms: ["front", "front"], top: P.leafD, bottom: P.dark, hair: "long", hc: P.hair.brown, skin: P.skin[1], mood: "laugh" })
    + h.gift(186, 210, 1, P.red2, P.gold) + h.gift(186, 172, .7, P.blue2, P.white) + h.gift(260, 236, .8, P.purple, P.gold) + h.gift(124, 236, .7, P.gold, P.red2),
}));
S.diciembre_2 = sc((k, h, P) => ({
  bg: k.bg.night() + [[30, 150, 40], [76, 120, 30], [196, 130, 34], [240, 160, 50]].map(([x, y, w]) => k.R(x, y, w, 236 - y, P.navy, 0)).join(""),
  subj: h.fireworks(60, 70, 34, P.gold) + h.fireworks(250, 108, 28, P.pink) + h.fireworks(200, 40, 22, P.blueL)
    + h.month(86, 60, 128, 170, "DICIEMBRE", { n: 31, start: 1, col: P.red2, circle: [31], hl: [31] }),
}));

// ---------- cumpleaños / reloj ----------
S.cumpleanos_1 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.garland(30, 270, 26, 8),
  subj: h.balloon(40, 90, P.purple, 80) + h.balloon(266, 84, P.gold, 90) + k.person({ x: 110, y: 236, s: 1, age: "kid", arms: ["down", "up"], top: P.pink, bottom: P.navy, hair: "pony", hc: P.hair.brown, mood: "laugh", dress: true }) + h.hat(110, 120, .9, P.blue2)
    + k.person({ x: 226, y: 236, s: .95, arms: ["front", "front"], top: P.teal, bottom: P.dark, hair: "long", hc: P.hair.brown, mood: "laugh" })
    + k.table(116, 176, 130, 40) + h.cake(170, 174, 84, 6, P.rose) + h.gift(226, 174, .55, P.red2, P.gold),
}));
S.cumpleanos_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.garland(30, 270, 26, 8),
  subj: h.balloon(36, 96, P.red2, 80) + h.balloon(272, 86, P.blue2, 90) + k.dog(110, 236, .95, P.tan, P.brown) + h.hat(110, 124, 1, P.red2)
    + h.cake(212, 236, 74, 1, P.white) + k.R(194, 186, 36, 7, P.cream, 3) + k.C(194, 186, 5, P.cream) + k.C(194, 193, 5, P.cream) + k.C(230, 186, 5, P.cream) + k.C(230, 193, 5, P.cream) + h.gift(268, 236, .6, P.purple, P.gold),
}));
S.reloj_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "day", wx: 214, wy: 30 }) + h.counter(196, 236, 96, 76),
  subj: h.wallClock(160, 80, 46, 4, 10) + k.person({ x: 64, y: 236, s: .85, arms: ["point", "down"], top: P.gold, bottom: P.navy, hair: "short", hc: P.hair.brown, mood: "wow" })
    + k.table(110, 174, 80, 42) + k.food.apple(150, 166, .35) + k.food.banana(140, 172, .4),
}));
S.reloj_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.win(26, 30, 64, 54, "day"),
  subj: k.person({ x: 96, y: 236, s: 1.05, arms: ["down", "front"], top: P.blue, bottom: P.dark, hair: "bald", hc: P.hair.white, must: true, glasses: true, mood: "laugh" })
    + k.R(128, 144, 12, 16, P.gold, 3) + k.C(134, 152, 6, P.gold) + k.line("M142,146 L192,112", P.gold, 2.4)
    + h.calloutRing(228, 96, 52) + k.R(210, 42, 36, 30, P.gold, 6) + k.R(210, 120, 36, 30, P.gold, 6) + h.clock(228, 96, 28, 10, 10, { rim: P.gold }),
}));

// ---------- parts of the day ----------
S.la_manana_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "dawn", wx: 200, wy: 26, ww: 84, wh: 70 }),
  subj: k.person({ x: 110, y: 236, s: .95, legs: "sit", arms: ["down", "front"], top: P.rose, bottom: P.navy, hair: "short", hc: P.hair.black, skin: P.skin[3], mood: "eat" })
    + k.table(30, 176, 240, 40) + k.plate(176, 174, 64) + h.toast(168, 172, .7) + h.toast(186, 172, .7) + h.glass(70, 174, .8, P.orange) + k.cup(250, 174, P.white, true),
}));
S.la_manana_2 = sc((k, h, P) => ({
  bg: k.flat(`<rect width="300" height="300" fill="${P.sun}"/><circle cx="60" cy="210" r="40" fill="${P.orange}"/>`) + k.flat(`<path d="M0,206 C80,186 170,220 300,196 V300 H0Z" fill="${P.grass}"/><path d="M0,240 C100,226 200,256 300,236 V300 H0Z" fill="${P.grass2}"/>`),
  subj: k.tree(170, 240, 1.5) + k.bird(130, 116, .9, P.blue2) + k.bird(196, 92, .8, P.red2) + k.bird(214, 140, .8, P.gold) + h.notes([[152, 92], [222, 64, 1.1], [244, 116], [112, 84, .9]], P.ink),
}));
S.la_tarde_1 = sc((k, h, P) => ({
  bg: k.bg.park({ sun: false, sky: P.tan }) + k.C(56, 120, 24, P.orange),
  subj: k.person({ x: 90, y: 236, s: .95, age: "kid", legs: "run", arms: ["up", "out"], top: P.gold, bottom: P.navy, hair: "kid", hc: P.hair.brown, mood: "laugh" }) + k.ball(150, 120, 16, P.red2)
    + k.person({ x: 214, y: 236, s: .95, age: "kid", arms: ["up", "up"], top: P.teal, bottom: P.red2, hair: "pony", hc: P.hair.black, mood: "laugh", skin: P.skin[3] }),
}));
S.la_tarde_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.win(26, 34, 80, 66, "dusk"),
  subj: h.wallClock(200, 60, 22, 5, 0) + h.armchair(130, 236, P.purple) + k.person({ x: 130, y: 236, s: .92, legs: "sit", arms: ["down", "front"], top: P.gold, bottom: P.dark, hair: "bun", hc: P.hair.gray, glasses: true })
    + k.cup(170, 170, P.white, true) + k.R(222, 186, 60, 8, P.woodL, 3) + k.R(248, 194, 8, 42, P.wood, 2) + h.teapot(250, 186, .8, P.teal),
}));
S.noche_1 = sc((k, h, P) => ({
  bg: k.bg.night() + h.stars([[30, 90, .8], [120, 60, 1], [210, 30, .9], [170, 120, .7], [110, 150, .6], [280, 200, .7]]),
  subj: k.person({ x: 96, y: 236, s: 1, arms: ["point", "front"], top: P.red2, bottom: P.blue, hair: "curly", hc: P.hair.black, skin: P.skin[3], mood: "wow" }) + h.telescope(186, 236) + h.stars([[200, 60, 1.6], [240, 100, 1.3]], P.gold),
}));
S.noche_2 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.lilac, window: false }) + h.win(170, 30, 80, 66, "night"),
  subj: k.person({ x: 116, y: 236, s: .9, legs: "sit", arms: ["front", "front"], top: P.blue2, bottom: P.blue2, hair: "kid", hc: P.hair.brown, age: "kid" })
    + k.R(50, 150, 18, 86, P.wood, 4) + k.R(56, 180, 220, 40, P.woodL, 6) + k.R(80, 172, 196, 30, P.purple, 12) + h.book(116, 196, 56, 22, P.gold)
    + h.nightstand(232, 236, 50, 40) + h.deskLamp(244, 196) + k.flat(`<path d="M264,148 L230,196 H300 Z" fill="${P.sun}" opacity=".4"/>`),
}));
S.mediodia_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wall, window: false }) + h.win(206, 26, 76, 70, "noon"),
  subj: h.wallClock(110, 60, 28, 12, 0) + k.person({ x: 76, y: 236, s: .9, legs: "sit", top: P.leaf, hair: "long", hc: P.hair.red, mood: "eat" }) + k.person({ x: 224, y: 236, s: .9, legs: "sit", top: P.blue2, hair: "short", hc: P.hair.black, mood: "laugh", skin: P.skin[2] })
    + k.table(20, 170, 260, 46) + k.plate(76, 168, 58) + k.plate(224, 168, 58) + h.bowl(150, 166, .8, P.white, false) + h.salad(150, 150, .8) + h.glass(112, 168, .6, P.blueL) + h.glass(188, 168, .6, P.red2),
}));
S.mediodia_2 = sc((k, h, P) => ({
  bg: k.bg.street() + k.flat(`<rect width="300" height="80" fill="${P.sky}"/>`) + k.L("M262,236 V120", P.dark, 4),
  subj: h.sun(150, 44, 26) + h.wallClock(262, 110, 16, 12, 0, { rim: P.dark }) + k.flat(`<ellipse cx="140" cy="240" rx="26" ry="5" fill="#0003"/>`)
    + k.person({ x: 140, y: 236, s: 1, arms: ["head", "hold"], top: P.white, bottom: P.tan, hair: "short", hc: P.hair.brown, mood: "tired", hat: "sun" }) + h.sweat([[110, 106], [172, 100], [168, 124]]) + h.glass(150, 172, .7, P.blueL),
}));
S.fin_de_semana_1 = sc((k, h, P) => ({
  bg: k.bg.outdoor(),
  subj: h.week(66, 18, 168, [null, null, null, null, null, tick, tick], { hl: [5, 6], col: P.leaf }) + h.picnic(150, 250, 190) + h.hamper(206, 236)
    + k.person({ x: 104, y: 238, s: .85, legs: "sit", arms: ["down", "wave"], top: P.red, bottom: P.blue, hair: "long", hc: P.hair.brown, mood: "laugh" }) + k.person({ x: 158, y: 238, s: .78, age: "kid", legs: "sit", arms: ["front", "down"], top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.brown }) + k.food.apple(186, 166, .3),
}));
S.fin_de_semana_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.win(220, 104, 64, 52, "day"),
  subj: h.week(66, 18, 168, [X, X, X, X, X, tick, tick], { hl: [5, 6], col: P.red2 }) + k.sofa(40, 236, 170, P.blue2) + k.person({ x: 126, y: 236, s: .95, legs: "sit", arms: ["head", "head"], top: P.gold, bottom: P.dark, hair: "short", hc: P.hair.black, mood: "laugh", skin: P.skin[2] })
    + h.laptop(254, 236, 50, false) + h.briefcase(254, 228, .8) + k.D(`<path d="M230,180 l46,46 M276,180 l-46,46" stroke="${P.red2}" stroke-width="5" stroke-linecap="round"/>`),
}));
S.calendario_1 = sc((k, h, P) => ({
  bg: kitchen(k, h, P) + h.counter(10, 236, 80, 76),
  subj: h.month(70, 24, 150, 132, "MAYO", { n: 31, start: 3, col: P.teal, circle: [9, 21], hl: [9, 21] }) + k.person({ x: 244, y: 236, s: .92, arms: ["point", "down"], top: P.red2, bottom: P.navy, hair: "bun", hc: P.hair.black, glasses: true }),
}));
S.calendario_2 = sc((k, h, P) => ({
  bg: office(k, h, P, { win: "day" }),
  subj: k.P("M90,170 L104,60 H226 L240,170Z", P.grayD) + h.month(100, 58, 130, 110, "MAYO", { n: 31, start: 3, col: P.blue2, circle: [17] })
    + k.table(30, 170, 240, 46) + k.person({ x: 262, y: 236, s: .8, arms: ["point", "down"], top: P.leaf, bottom: P.dark, hair: "short", hc: P.hair.red }) + k.L("M209,151 L216,134", P.red2, 5),
}));

// ---------- despertador ----------
const sleeper = (k, h, P, x, mood = "sleep", hc = P.hair.brown) => k.bed(x, 236, 200, P.blue2) + k.head({ x: x + 36, y: 144, r: 20, hair: "short", hc, mood }) + k.R(x + 54, 150, 140, 38, P.blue2, 12);
S.despertador_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallGreen, window: false }) + h.win(150, 30, 80, 64, "dawn"),
  subj: h.nightstand(18, 236, 60, 60) + h.alarm(48, 176, 1.05, 7, 0, true, P.red2) + sleeper(k, h, P, 96) + h.zzz(146, 110, .8),
}));
S.despertador_2 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.lilac, window: false }) + h.win(200, 30, 80, 64, "night"),
  subj: k.bed(30, 236, 240, P.purple) + k.person({ x: 150, y: 236, s: 1, legs: "sit", arms: ["front", "front"], top: P.blueL, bottom: P.blueL, hair: "long", hc: P.hair.blond, mood: "tired" }) + h.alarm(150, 196, 1, 6, 0, false, P.gold),
}));

// ---------- ya / todavía / anoche ----------
S.ya_1 = sc((k, h, P) => ({
  bg: k.bg.street(),
  subj: h.busStop(130, 236) + h.bus(270, 236, .9, P.gold) + h.cloud(186, 214, .45, P.grayL) + h.cloud(170, 200, .3, P.grayL)
    + k.person({ x: 70, y: 236, s: .95, legs: "run", arms: ["back", "point"], top: P.teal, bottom: P.dark, hair: "short", hc: P.hair.black, mood: "sad" }),
}));
S.ya_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false }) + h.win(206, 36, 70, 60, "day") + h.rug(150, 240, 220),
  subj: k.person({ x: 56, y: 236, s: .95, arms: ["out", "out"], top: P.red, bottom: P.blue, hair: "long", hc: P.hair.brown, mood: "laugh" })
    + k.person({ x: 150, y: 236, s: .62, age: "kid", legs: "walk", arms: ["out", "out"], top: P.white, bottom: P.blueL, hair: "kid", hc: P.hair.blond, mood: "laugh" })
    + k.person({ x: 244, y: 236, s: .95, arms: ["front", "front"], top: P.teal, bottom: P.dark, hair: "short", hc: P.hair.brown, beard: true, mood: "wow" }) + h.sparkle([[122, 150], [180, 150]]),
}));
S.todavia_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallGreen, window: false }) + h.win(26, 30, 80, 64, "noon"),
  subj: h.wallClock(150, 58, 26, 11, 0) + sleeper(k, h, P, 40, "sleep", P.hair.black) + h.zzz(84, 112, .8)
    + k.person({ x: 256, y: 236, s: .88, arms: ["hip", "hip"], top: P.red2, bottom: P.navy, hair: "bun", hc: P.hair.brown, mood: "angry" }),
}));
S.todavia_2 = sc((k, h, P) => ({
  bg: k.bg.street(),
  subj: h.storefront(70, 236, 170, 160, { name: "TIENDA", col: P.wall3, awn: P.teal }) + k.R(184, 140, 40, 18, P.red2, 3) + k.text(204, 153, "CERRADO", 8, P.white)
    + k.person({ x: 50, y: 236, s: .9, arms: ["down", "hip"], top: P.gold, bottom: P.dark, hair: "curly", hc: P.hair.black, mood: "tired", skin: P.skin[3] }) + k.person({ x: 120, y: 236, s: .9, face: "back", top: P.purple, bottom: P.dark, hair: "long", hc: P.hair.brown })
    + h.wallClock(266, 70, 18, 8, 55, { rim: P.dark }) + k.L("M266,236 V90", P.dark, 4),
}));
S.anoche_1 = sc((k, h, P) => ({
  bg: k.bg.night() + k.flat(`<path d="M0,236 h300 v64 h-300Z" fill="${P.brownD}"/>`) + k.R(0, 196, 300, 8, P.grayD, 2) + k.D([30, 60, 90, 120, 150, 180, 210, 240, 270].map(x => `<rect x="${x - 1}" y="204" width="2" height="32" fill="${P.grayD}"/>`).join("")),
  subj: k.D(`<path d="M0,40 Q150,90 300,40" fill="none" stroke="${P.gray}" stroke-width="1.5"/>`) + [30, 70, 110, 150, 190, 230, 270].map(x => k.C(x, 40 + 50 * (1 - ((x - 150) / 150) ** 2) * .5, 5, P.gold)).join("")
    + k.person({ x: 76, y: 236, s: .9, legs: "sit", arms: ["down", "front"], top: P.red2, hair: "long", hc: P.hair.black, mood: "laugh" }) + k.person({ x: 224, y: 236, s: .9, legs: "sit", arms: ["front", "down"], top: P.blue2, hair: "short", hc: P.hair.brown, mood: "laugh" })
    + k.table(40, 172, 220, 44) + k.plate(110, 170, 50) + k.plate(190, 170, 50) + k.R(144, 140, 12, 30, P.cream, 2) + k.E(150, 132, 5, 9, P.orange) + h.glass(126, 170, .5, P.redD) + h.glass(174, 170, .5, P.redD),
}));
S.anoche_2 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "day", wx: 214, wy: 140, ww: 66, wh: 56 }),
  subj: h.think(196, 18, 96, 80, h.win(166, 30, 56, 50, "night") + h.clock(240, 56, 15, 3, 0), [150, 110])
    + k.person({ x: 110, y: 236, s: .95, legs: "sit", arms: ["down", "front"], top: P.grayD, bottom: P.navy, hair: "curly", hc: P.hair.brown, mood: "tired" }) + k.D(`<path d="M94,124 q6,4 12,0 M114,124 q6,4 12,0" stroke="${P.purple}" stroke-width="2.4" fill="none"/>`)
    + k.table(30, 172, 180, 44) + k.cup(150, 170, P.red2, true),
}));

// ---------- empezar / terminar / celebrar ----------
S.empezar_1 = sc((k, h, P) => ({
  bg: k.bg.classroom() + k.text(115, 92, "Buenos días", 18, P.white, 700),
  subj: h.wallClock(264, 140, 17, 9, 0) + k.person({ x: 60, y: 236, s: .9, arms: ["down", "wave"], top: P.teal, bottom: P.dark, hair: "short", hc: P.hair.gray, beard: true, glasses: true, mood: "laugh" })
    + k.person({ x: 134, y: 236, s: .8, age: "kid", legs: "sit", top: P.gold, bottom: P.navy, hair: "kid", hc: P.hair.black }) + h.schoolDesk(134, 236, 64)
    + k.person({ x: 204, y: 236, s: .8, age: "kid", legs: "sit", top: P.rose, bottom: P.navy, hair: "pony", hc: P.hair.brown, skin: P.skin[2] }) + h.schoolDesk(204, 236, 64),
}));
S.empezar_2 = sc((k, h, P) => ({
  bg: k.flat(`<rect width="300" height="300" fill="${P.navy}"/><rect y="200" width="300" height="20" fill="${P.wood}"/>`) + k.flat(`<path d="M120,0 L80,200 H220 L180,0Z" fill="${P.sun}" opacity=".25"/>`),
  subj: k.P("M0,0 H110 Q80,100 70,200 H0Z", P.red2) + k.P("M300,0 H190 Q220,100 230,200 H300Z", P.red2) + k.R(0, 0, 300, 22, P.redD, 0)
    + k.person({ x: 150, y: 200, s: .9, arms: ["down", "mouth"], top: P.purple, bottom: P.dark, hair: "long", hc: P.hair.black, dress: true, mood: "laugh", skin: P.skin[3] }) + k.R(143, 92, 6, 12, P.dark, 2) + h.notes([[196, 96], [100, 110], [210, 130, .8]], P.gold)
    + [40, 100, 160, 220, 280].map((x, i) => k.head({ x, y: 262 + (i % 2) * 6, r: 22, face: "back", hair: i % 2 ? "long" : "short", hc: [P.hair.brown, P.hair.black, P.hair.blond][i % 3] }) + k.R(x - 24, 280 + (i % 2) * 6, 48, 30, [P.teal, P.gold, P.blue2, P.red, P.leaf][i], 12)).join(""),
}));
S.terminar_1 = sc((k, h, P) => ({
  bg: office(k, h, P, { win: "dusk" }),
  subj: h.wallClock(70, 62, 26, 5, 0) + k.person({ x: 150, y: 236, s: .95, arms: ["up", "up"], top: P.blue2, bottom: P.dark, hair: "long", hc: P.hair.red, mood: "laugh" })
    + k.table(40, 176, 220, 40) + h.laptop(96, 174, 50, false) + h.briefcase(214, 174, .9) + k.cup(70, 168, P.white),
}));
S.terminar_2 = sc((k, h, P) => ({
  bg: kitchen(k, h, P, { win: "day", wx: 30, wy: 30 }),
  subj: k.person({ x: 150, y: 236, s: 1, age: "kid", legs: "sit", arms: ["up", "up"], top: P.gold, bottom: P.navy, hair: "kid", hc: P.hair.black, mood: "laugh", skin: P.skin[3] })
    + k.table(40, 176, 220, 40) + k.plate(214, 174, 66) + h.bowl(214, 172, .7, P.blue2, false) + k.L("M236,172 l20,-14", P.gray, 4) + k.E(258, 157, 6, 4, P.gray) + h.sparkle([[100, 80], [200, 70]]),
}));
S.celebrar_1 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.win(26, 40, 64, 56, "night"),
  subj: h.xmasTree(232, 236, 1.05) + h.gift(196, 236, .6, P.red2, P.gold) + h.gift(270, 236, .55, P.blue2, P.white)
    + k.person({ x: 66, y: 236, s: .95, arms: ["down", "up"], top: P.red2, bottom: P.dark, hair: "short", hc: P.hair.brown, beard: true, mood: "laugh" }) + k.person({ x: 140, y: 236, s: .95, age: "kid", arms: ["up", "up"], top: P.leaf, bottom: P.navy, hair: "pony", hc: P.hair.brown, mood: "laugh" }),
}));
S.celebrar_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + k.flat(`<path d="M0,226 H300" stroke="#fff" stroke-width="3"/>`),
  subj: h.confetti(10, 10, 280, 120, 26) + k.person({ x: 60, y: 236, s: .9, arms: ["up", "up"], top: P.red2, bottom: P.white, hair: "short", hc: P.hair.black, mood: "laugh", skin: P.skin[3] })
    + k.person({ x: 150, y: 236, s: 1, arms: ["up", "up"], top: P.red2, bottom: P.white, hair: "curly", hc: P.hair.brown, mood: "laugh" }) + h.trophy(150, 96, .8)
    + k.person({ x: 240, y: 236, s: .9, arms: ["up", "up"], top: P.red2, bottom: P.white, hair: "pony", hc: P.hair.blond, mood: "laugh" }) + k.text(150, 186, "10", 16, P.white),
}));

// ---------- próximo / pasado ----------
S.proximo_1 = sc((k, h, P) => ({
  bg: k.bg.street() + k.R(170, 186, 110, 8, P.woodL, 2) + k.R(178, 194, 6, 42, P.grayD, 1) + k.R(266, 194, 6, 42, P.grayD, 1),
  subj: h.busStop(30, 236) + k.L("M110,236 V120", P.grayD, 5) + k.R(50, 70, 120, 54, P.dark, 6) + k.D(`<rect x="55" y="75" width="110" height="44" rx="3" fill="${P.navy}"/>`) + k.text(110, 108, "5 min", 26, P.gold) + k.R(64, 54, 92, 16, P.gold, 3) + k.text(110, 67, "BUS 12", 11, P.ink)
    + k.person({ x: 220, y: 236, s: .95, arms: ["point", "down"], top: P.orange, bottom: P.navy, hair: "long", hc: P.hair.black, skin: P.skin[2], mood: "laugh" }),
}));
S.proximo_2 = sc((k, h, P) => {
  const plane = (cx, cy, s) => k.D(`<path d="M${cx - s},${cy} h${2 * s} M${cx},${cy - s * .2} l${-s * .5},${-s * .8} M${cx},${cy + s * .2} l${-s * .5},${s * .8}" stroke="${P.blue}" stroke-width="${s * .4}" stroke-linecap="round"/>`);
  return {
    bg: k.bg.room({ wall: P.wallGreen, window: false }),
    subj: h.week(30, 18, 200, [X, X, X, "v", null, null, null], { col: P.gray, h: 38 }) + h.week(30, 62, 200, [plane, plane, plane, null, null, null, null], { col: P.red2, h: 38, hl: [0, 1, 2] })
      + k.R(70, 196, 120, 40, P.teal, 6) + k.P("M70,196 L60,150 H180 L190,196Z", P.teal) + k.R(80, 186, 30, 14, P.red2, 3) + k.R(116, 184, 34, 16, P.gold, 3) + k.R(154, 188, 26, 12, P.white, 3)
      + k.person({ x: 240, y: 236, s: .9, arms: ["front", "down"], top: P.purple, bottom: P.dark, hair: "short", hc: P.hair.brown, mood: "laugh" }) + h.sparkle([[260, 108]]),
  };
});
S.pasado_1 = sc((k, h, P) => {
  const mtn = (cx, cy, s) => k.D(`<path d="M${cx - s * 1.1},${cy + s * .7} L${cx},${cy - s * .8} L${cx + s * 1.1},${cy + s * .7}Z" fill="${P.grayD}"/>`);
  return {
    bg: k.bg.outdoor({ trees: false }) + h.mountain(200, 210, 220, 150, P.grayD) + h.mountain(80, 210, 160, 100, P.gray),
    subj: h.week(18, 14, 170, [mtn, mtn, null, null, null, null, null], { col: P.red2, h: 34, hl: [0, 1] }) + h.week(18, 52, 170, [null, null, null, "v", null, null, null], { col: P.gray, h: 34 })
      + k.person({ x: 150, y: 250, s: .95, legs: "walk", arms: ["down", "hold"], top: P.red, bottom: P.brownD, hair: "short", hc: P.hair.black, hat: "cap", shoes: P.brownD }) + k.L("M164,190 L184,252", P.wood, 4) + k.R(110, 150, 22, 40, P.gold, 6),
  };
});
S.pasado_2 = sc((k, h, P) => {
  const car = (cx, cy, s) => k.D(`<rect x="${cx - s * 1.6}" y="${cy - s * .5}" width="${s * 3.2}" height="${s}" rx="2" fill="${P.red2}"/><circle cx="${cx - s}" cy="${cy + s * .6}" r="${s * .4}" fill="${P.dark}"/><circle cx="${cx + s}" cy="${cy + s * .6}" r="${s * .4}" fill="${P.dark}"/>`);
  return {
    bg: k.bg.street(),
    subj: h.month(20, 16, 84, 80, "FEBRERO", { n: 28, start: 3, nums: false, col: P.red2, circle: [10], icons: { 10: car } }) + h.month(116, 16, 84, 80, "MARZO", { n: 31, start: 3, nums: false, col: P.gray }) + h.arrow(150, 108, 66, 108, P.red2, 3.5, 10)
      + k.car(110, 252, P.red2, 1.05) + k.P("M100,186 l14,-10 v20Z M128,186 l-14,-10 v20Z", P.gold) + k.C(114, 186, 5, P.gold)
      + k.person({ x: 236, y: 236, s: .95, arms: ["down", "up"], top: P.teal, bottom: P.dark, hair: "long", hc: P.hair.brown, mood: "laugh" }) + k.R(268, 90, 8, 16, P.gold, 2) + k.C(272, 86, 6, P.gold),
  };
});

// ---------- mientras ----------
S.mientras_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false }) + k.flat([0, 1, 2, 3, 4, 5].map(i => `<path d="M0,${40 + i * 32} H300" stroke="#fff" stroke-width="1.5" opacity=".6"/>`).join("")),
  subj: k.R(50, 230, 200, 10, P.white, 3) + h.shower(90, 240) + k.person({ x: 130, y: 236, s: 1, arms: ["hold", "mouth"], top: P.skin[1], bottom: P.skin[1], skin: P.skin[1], hair: "curly", hc: P.hair.brown, mood: "eat", shoes: P.skin[1] })
    + k.D(`<rect x="60" y="186" width="140" height="48" rx="3" fill="${P.blueL}" opacity=".55" stroke="${P.white}" stroke-width="3"/>`) + h.bubbles([[110, 76, 6], [150, 80, 5], [130, 70, 4]]) + k.L("M40,30 H270", P.gray, 4) + k.P("M180,30 h90 v206 q-30,-14 -50,0 q-20,-14 -40,0Z", P.lilac)
    + h.notes([[60, 70, 1.2], [200, 64 + 10, 1], [44, 110]], P.ink),
}));
S.mientras_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.win(206, 30, 70, 60, "day") + h.rug(190, 250, 190),
  subj: k.sofa(20, 236, 140, P.teal) + k.person({ x: 90, y: 236, s: .92, legs: "sit", arms: ["front", "front"], top: P.red, bottom: P.dark, hair: "long", hc: P.hair.black, glasses: true }) + h.book(90, 166, 70, 34, P.purple)
    + k.person({ x: 210, y: 250, s: .75, age: "kid", legs: "sit", arms: ["down", "front"], top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.black, mood: "laugh" }) + h.toyBlocks(262, 252) + k.R(160, 236, 20, 20, P.leaf, 3),
}));

// ---------- clock phrases ----------
S.a_que_hora_1 = sc((k, h, P) => ({
  bg: k.bg.room({ wall: P.wall3, floor: P.grayD, window: false }) + k.flat(`<rect y="226" width="300" height="10" fill="${P.gold}"/>`),
  subj: k.R(30, 26, 200, 104, P.dark, 6) + k.text(130, 50, "TRENES", 14, P.gold) + [["MADRID", "9:15"], ["SEVILLA", "10:40"], ["BILBAO", "?"]].map(([c, t], i) => k.text(90, 76 + i * 22, c, 13, P.white, 700) + k.text(186, 76 + i * 22, t, 13, t === "?" ? P.red2 : P.gold, 800)).join("")
    + h.wallClock(262, 60, 24, 10, 0) + k.person({ x: 140, y: 236, s: .95, arms: ["point", "down"], top: P.leaf, bottom: P.navy, hair: "bun", hc: P.hair.brown, mood: "wow" }) + h.suitcase(196, 236, .9, P.red2)
    + k.text(56, 200, "?", 44, P.red2, 900),
}));
S.a_que_hora_2 = sc((k, h, P) => ({
  bg: kitchen(k, h, P),
  subj: h.wallClock(70, 62, 26, 7, 30) + k.text(112, 52, "?", 34, P.red2, 900) + h.stove(150, 236, 100) + h.pot(200, 152, .9, P.red2)
    + k.person({ x: 210, y: 236, s: .95, arms: ["down", "down"], top: P.purple, bottom: P.dark, hair: "long", hc: P.hair.black, skin: P.skin[2], face: "back" })
    + k.person({ x: 90, y: 236, s: .95, age: "kid", arms: ["up", "down"], top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.black, mood: "wow", skin: P.skin[2] }),
}));
S.que_hora_es_1 = sc((k, h, P) => ({
  bg: k.bg.street(),
  subj: k.person({ x: 80, y: 236, s: 1, arms: ["down", "point"], top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.brown, mood: "wow" }) + k.text(80, 76, "?", 34, P.red2, 900)
    + k.person({ x: 210, y: 236, s: 1, arms: ["front", "down"], top: P.teal, bottom: P.dark, hair: "long", hc: P.hair.black, skin: P.skin[3] }) + k.R(165, 148, 12, 14, P.gold, 3) + k.C(171, 155, 5, P.gold)
    + h.calloutRing(236, 54, 28) + h.clock(236, 54, 20, 4, 15, { rim: P.gold }),
}));
S.que_hora_es_2 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }),
  subj: h.wallClock(150, 90, 56, 3, 0) + k.person({ x: 66, y: 236, s: .85, age: "kid", arms: ["down", "point"], top: P.gold, bottom: P.blue, hair: "pony", hc: P.hair.brown, mood: "laugh" })
    + k.person({ x: 236, y: 236, s: .9, arms: ["head", "down"], top: P.blue2, bottom: P.dark, hair: "short", hc: P.hair.black, mood: "wow" }) + k.text(256, 92, "?", 30, P.red2, 900),
}));
S.y_media_1 = sc((k, h, P) => ({
  bg: k.bg.halo(P.cream, P.paper, P.wall),
  subj: h.wallClock(150, 150, 100, 2, 30, { half: true }),
}));
S.y_media_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }),
  subj: h.house(40, 236, 220, 130, P.wall2) + k.R(100, 90, 100, 22, P.paper, 3) + k.text(150, 106, "COLEGIO", 14, P.ink) + h.clock(150, 64, 18, 8, 30, { half: true })
    + k.door(122, 236, 56, 90, P.blue) + h.win(56, 124, 50, 44, "day") + h.win(196, 124, 50, 44, "day")
    + h.backpack(70, 200, P.gold) + k.person({ x: 90, y: 238, s: .9, age: "kid", arms: ["down", "wave"], top: P.red2, bottom: P.navy, hair: "kid", hc: P.hair.brown })
    + k.person({ x: 212, y: 238, s: .9, age: "kid", arms: ["wave", "down"], top: P.leaf, bottom: P.navy, hair: "pony", hc: P.hair.black, skin: P.skin[3] }),
}));
S.en_punto_1 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false, sun: false }) + k.flat(`<rect y="226" width="300" height="74" fill="${P.tan}"/>`),
  subj: k.R(100, 70, 100, 166, P.wall2, 2) + k.P("M92,72 L150,14 L208,72Z", P.red) + h.clock(150, 118, 34, 12, 0, { rim: P.gold }) + k.R(134, 186, 32, 50, P.brownD, 14)
    + k.line("M66,92 q-8,10 0,20 M54,86 q-12,16 0,32 M234,92 q8,10 0,20 M246,86 q12,16 0,32", P.ink, 3) + k.bird(50, 190, .8) + k.bird(250, 200, .7, P.gray),
}));
S.en_punto_2 = sc((k, h, P) => ({
  bg: k.bg.outdoor({ trees: false }) + h.house(80, 236, 210, 150, P.yellow),
  subj: h.clock(186, 66, 20, 6, 0, { rim: P.dark }) + k.door(150, 236, 72, 130, P.red, .6) + k.person({ x: 196, y: 236, s: .9, arms: ["down", "front"], top: P.teal, bottom: P.dark, hair: "bun", hc: P.hair.brown, mood: "laugh" })
    + k.person({ x: 70, y: 236, s: .95, legs: "walk", arms: ["down", "hold"], top: P.blue2, bottom: P.dark, hair: "short", hc: P.hair.black, mood: "laugh" }) + h.gift(84, 184, .5, P.red2, P.gold),
}));
S.feliz_cumpleanos_1 = sc((k, h, P) => ({
  bg: k.bg.living({ window: false, frame: false }) + h.garland(30, 270, 24, 8),
  subj: h.balloon(130, 70, P.red2, 60) + k.person({ x: 246, y: 236, s: .9, legs: "sit", arms: ["front", "front"], top: P.purple, bottom: P.dark, hair: "bun", hc: P.hair.gray, glasses: true, mood: "laugh" }) + h.hat(246, 110, .8, P.gold)
    + k.table(136, 182, 154, 34) + h.cake(178, 180, 74, 8, P.rose)
    + k.person({ x: 80, y: 236, s: 1, age: "kid", arms: ["down", "front"], top: P.gold, bottom: P.blue, hair: "kid", hc: P.hair.brown, mood: "laugh" }) + h.gift(116, 192, .7, P.blue2, P.white),
}));
S.feliz_cumpleanos_2 = sc((k, h, P) => ({
  bg: k.bg.room({ window: false, wall: P.wall }) + k.door(220, 236, 64, 140, P.woodL),
  subj: k.person({ x: 76, y: 236, s: 1, arms: ["front", "down"], top: P.red2, bottom: P.navy, hair: "short", hc: P.hair.black, mood: "wow", skin: P.skin[2] }) + h.hat(76, 92, .85, P.blue2)
    + k.person({ x: 186, y: 236, s: 1, arms: ["front", "up"], top: P.teal, bottom: P.dark, hair: "long", hc: P.hair.red, mood: "laugh" }) + h.gift(132, 176, .8, P.gold, P.red2) + h.balloon(226, 50, P.purple, 40) + h.confetti(100, 20, 120, 50, 10),
}));
S.por_fin_1 = sc((k, h, P) => ({
  bg: office(k, h, P, { win: "dusk", wx: 214 }),
  subj: day(h, "viernes", 20, 18) + k.person({ x: 150, y: 236, s: .95, arms: ["up", "up"], top: P.gold, bottom: P.dark, hair: "short", hc: P.hair.brown, mood: "laugh", beard: true }) + h.confetti(110, 40, 90, 40, 8)
    + k.table(40, 176, 220, 40) + h.laptop(220, 174, 46, false) + k.cup(80, 168, P.white),
}));
S.por_fin_2 = sc((k, h, P) => ({
  bg: k.bg.classroom() + k.text(115, 90, "EXAMEN", 20, P.white, 700),
  subj: k.person({ x: 90, y: 236, s: .95, age: "kid", legs: "sit", arms: ["up", "up"], top: P.red2, bottom: P.navy, hair: "kid", hc: P.hair.brown, mood: "laugh" }) + h.schoolDesk(90, 236, 80) + k.R(46, 162, 40, 8, P.white, 2) + k.line("M56,160 l5,5 l10,-10", P.leafD, 3)
    + k.person({ x: 220, y: 236, s: .85, age: "kid", legs: "sit", arms: ["front", "down"], top: P.blue2, bottom: P.navy, hair: "pony", hc: P.hair.black, mood: "tired", skin: P.skin[2] }) + h.schoolDesk(220, 236, 72) + k.R(200, 162, 40, 8, P.white, 2) + k.L("M232,162 l10,-14", P.gold, 3),
}));
export default S;
