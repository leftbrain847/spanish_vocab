// Scenes for the "numeros" group (numbers and quantity). One function per sentence: <wordId>_<n>.
// Helpers live in kit(k) below so every repeated object (cake, glass, balloon, hand...) has one look.

const kit = (k) => {
  const P = k.PAL, H = {};
  const range = (n) => [...Array(n).keys()];
  H.range = range;

  // ---------- small things ----------
  H.star = (x, y, r, c = P.gold) => {
    let d = "";
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + "," + (y + Math.sin(a) * rr).toFixed(1); }
    return k.P(d + "Z", c);
  };
  H.balloon = (x, y, c, len = 70, toX = x) => k.line(`M${x},${y + 24} Q${x + 8},${y + 24 + len / 2} ${toX},${y + 24 + len}`, P.grayD, 1.6)
    + k.E(x, y, 17, 21, c) + k.P(`M${x - 4},${y + 24} l4,-5 l4,5Z`, c) + k.D(`<ellipse cx="${x - 6}" cy="${y - 7}" rx="4" ry="7" fill="#fff" opacity=".45" transform="rotate(25 ${x - 6} ${y - 7})"/>`);
  H.flower = (x, y, c, stem = 46, s = 1) => k.L(`M${x},${y} V${y - stem}`, P.leafD, 4 * s)
    + k.E(x - 8 * s, y - stem * .45, 8 * s, 4 * s, P.leaf, -30) + k.E(x + 8 * s, y - stem * .6, 8 * s, 4 * s, P.leaf, 30)
    + range(6).map(i => { const a = i * Math.PI / 3; return k.C(x + Math.cos(a) * 9 * s, y - stem + Math.sin(a) * 9 * s, 7 * s, c); }).join("") + k.C(x, y - stem, 6 * s, P.gold);
  H.cookie = (x, y, r = 14) => k.C(x, y, r, P.tan) + k.D([[-.4, -.3], [.35, -.35], [.1, .3], [-.35, .4], [.5, .25]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .13}" fill="${P.brownD}"/>`).join(""));
  H.coin = (x, y, r = 11) => k.C(x, y, r, P.gold) + k.D(`<circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="${P.orange}" stroke-width="1.6"/>`);
  H.coinStack = (x, y, n, r = 11) => range(n).map(i => k.E(x, y - i * 5, r, r * .38, P.gold) + k.D(`<path d="M${x - r},${y - i * 5} a${r},${r * .38} 0 0 0 ${2 * r},0" fill="none" stroke="${P.orange}" stroke-width="1.2"/>`)).join("");
  H.tomato = (x, y, r = 14) => k.C(x, y, r, P.red2) + k.P(`M${x - 7},${y - r + 2} l4,-3 l3,4 l3,-5 l3,5 l4,-2 l-3,5 h-12Z`, P.leaf) + k.D(`<ellipse cx="${x - r * .4}" cy="${y - r * .3}" rx="${r * .2}" ry="${r * .35}" fill="#fff" opacity=".4"/>`);
  H.egg = (x, y, s = 1) => k.E(x, y, 11 * s, 14 * s, P.cream);
  H.candle = (x, y, c) => k.R(x - 3, y - 24, 6, 24, c, 2) + k.line(`M${x},${y - 24} v-3`, P.ink, 1.4) + k.E(x, y - 32, 4, 7, P.gold) + k.D(`<ellipse cx="${x}" cy="${y - 30}" rx="1.8" ry="3.5" fill="${P.orange}"/>`);
  // a shirt on a hanger (front view), centre top at x,y
  H.shirt = (x, y, c = P.blue2, s = 1) => k.line(`M${x},${y} v-8 q0,-8 6,-8 q6,0 6,6`, P.grayD, 2.4) + k.line(`M${x - 34 * s},${y + 12 * s} L${x},${y} L${x + 34 * s},${y + 12 * s}`, P.grayD, 3)
    + k.P(`M${x - 18 * s},${y + 4 * s} L${x - 52 * s},${y + 22 * s} L${x - 42 * s},${y + 48 * s} L${x - 30 * s},${y + 42 * s} V${y + 110 * s} H${x + 30 * s} V${y + 42 * s} L${x + 42 * s},${y + 48 * s} L${x + 52 * s},${y + 22 * s} L${x + 18 * s},${y + 4 * s} Q${x},${y + 18 * s} ${x - 18 * s},${y + 4 * s}Z`, c)
    + k.line(`M${x},${y + 14 * s} V${y + 108 * s}`, "#0003", 1.6) + k.D(range(4).map(i => `<circle cx="${x}" cy="${y + (28 + i * 22) * s}" r="${2 * s}" fill="${P.paper}"/>`).join(""));
  H.shoe = (x, y, c = P.red2, s = 1, flip = false) => k.g(flip ? `translate(${2 * x},0) scale(-1,1)` : "",
    k.P(`M${x - 26 * s},${y} V${y - 20 * s} Q${x - 26 * s},${y - 26 * s} ${x - 18 * s},${y - 26 * s} H${x - 4 * s} Q${x + 2 * s},${y - 12 * s} ${x + 18 * s},${y - 12 * s} Q${x + 30 * s},${y - 10 * s} ${x + 30 * s},${y}Z`, c)
    + k.R(x - 27 * s, y - 4 * s, 58 * s, 6 * s, P.paper, 3) + k.line(`M${x - 6 * s},${y - 22 * s} l6,4 M${x - 2 * s},${y - 18 * s} l6,4`, P.paper, 1.8));
  H.sock = (x, y, c = P.red2, s = 1, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x - 10 * s},${y} V${y + 52 * s} Q${x - 10 * s},${y + 70 * s} ${x + 8 * s},${y + 70 * s} H${x + 26 * s} Q${x + 34 * s},${y + 70 * s} ${x + 34 * s},${y + 60 * s} Q${x + 34 * s},${y + 50 * s} ${x + 14 * s},${y + 48 * s} V${y}Z`, c) + k.R(x - 11 * s, y - 2 * s, 26 * s, 10 * s, P.white, 3));
  H.peg = (x, y) => k.R(x - 3, y - 6, 6, 14, P.woodLL, 2);
  // a glass seen from the side, bottom at y; level 0..1
  H.glass = (x, y, level = 0, h = 70, w = 40) => {
    const top = y - h, wl = level > 0 ? y - 4 - (h - 8) * level : y;
    return k.P(`M${x - w / 2},${top} H${x + w / 2} L${x + w / 2 - 5},${y} H${x - w / 2 + 5}Z`, P.cloud)
      + (level > 0 ? k.D(`<path d="M${x - w / 2 + 2 + (5 * (top - wl + h)) / h},${wl} H${x + w / 2 - 2 - (5 * (top - wl + h)) / h} L${x + w / 2 - 6},${y - 3} H${x - w / 2 + 6}Z" fill="${P.blue2}" opacity=".85"/>`) : "")
      + k.line(`M${x - w / 2},${top} L${x - w / 2 + 5},${y} H${x + w / 2 - 5} L${x + w / 2},${top}`, P.grayD, 1.6) + k.D(`<path d="M${x - w / 2 + 6},${top + 6} v${h * .5}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`);
  };
  H.jug = (x, y, c = P.blueL) => k.L(`M${x + 24},${y - 60} q22,4 18,24 q-4,14 -18,14`, c, 7) + k.P(`M${x - 24},${y - 70} H${x + 24} L${x + 28},${y} H${x - 28}Z M${x - 24},${y - 70} l-10,-4 l12,-6Z`, c);
  H.bottle = (x, y, c = P.teal, lying = false) => k.g(lying ? `rotate(-90 ${x} ${y})` : "", k.R(x - 14, y - 64, 28, 64, c, 8) + k.R(x - 6, y - 84, 12, 24, c, 3) + k.R(x - 7, y - 90, 14, 7, P.red2, 2) + k.R(x - 14, y - 44, 28, 20, P.paper, 2));
  H.bowl = (x, y, c = P.blue2, w = 60, fill = null) => (fill ? k.E(x, y - w * .3, w * .44, w * .12, fill) : "") + k.P(`M${x - w / 2},${y - w * .32} H${x + w / 2} Q${x + w / 2},${y} ${x},${y} Q${x - w / 2},${y} ${x - w / 2},${y - w * .32}Z`, c);
  H.petBowl = (x, y, c = P.red2) => k.P(`M${x - 22},${y - 14} H${x + 22} L${x + 28},${y} H${x - 28}Z`, c) + k.D(`<ellipse cx="${x}" cy="${y - 14}" rx="22" ry="4" fill="${P.brown}"/>`);
  H.rice = (x, y, w = 60, hgt = 28) => k.P(`M${x - w / 2},${y} Q${x - w / 2},${y - hgt} ${x},${y - hgt} Q${x + w / 2},${y - hgt} ${x + w / 2},${y}Z`, P.white) + k.D(range(Math.round(w * hgt / 60)).map(i => `<ellipse cx="${x - w * .38 + ((i * 37) % 100) / 100 * w * .76}" cy="${y - 3 - ((i * 53) % 100) / 100 * hgt * .7}" rx="2.6" ry="1.3" fill="${P.grayL}"/>`).join(""));
  H.pizza = (x, y, r = 50, skip = []) => range(8).filter(i => !skip.includes(i)).map(i => H.slice(x, y, r, i)).join("");
  H.slice = (x, y, r, i, dx = 0, dy = 0) => {
    const a0 = i * Math.PI / 4, a1 = a0 + Math.PI / 4, X = x + dx, Y = y + dy, pt = (a, rr) => `${(X + Math.cos(a) * rr).toFixed(1)},${(Y + Math.sin(a) * rr * .6).toFixed(1)}`;
    const am = (a0 + a1) / 2;
    return k.P(`M${X},${Y} L${pt(a0, r)} A${r},${r * .6} 0 0 1 ${pt(a1, r)}Z`, P.tan) + k.D(`<path d="M${X},${Y} L${pt(a0, r * .86)} A${r * .86},${r * .6 * .86} 0 0 1 ${pt(a1, r * .86)}Z" fill="${P.gold}"/><ellipse cx="${(X + Math.cos(am) * r * .55).toFixed(1)}" cy="${(Y + Math.sin(am) * r * .33).toFixed(1)}" rx="${r * .1}" ry="${r * .07}" fill="${P.red2}"/>`);
  };
  H.tray = (x, y, w, hh, c = P.grayL) => k.R(x, y, w, hh, c, 6) + k.D(`<rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${hh - 10}" rx="4" fill="none" stroke="${P.gray}" stroke-width="1.5"/>`);
  H.box = (x, y, w, hh, open = false) => k.R(x, y - hh, w, hh, P.tan, 3) + (open ? k.P(`M${x},${y - hh} l-18,-22 l${w * .4},4 l12,18Z`, P.yellow) + k.P(`M${x + w},${y - hh} l18,-24 l${-w * .4},6 l-12,18Z`, P.yellow) : "") + k.line(`M${x + w / 2},${y - hh} v${hh}`, P.brown, 2);

  // ---------- bigger props ----------
  // birthday cake on a plate; base at y. n candles, or label = number candles ("15")
  H.cake = (x, y, { n = 0, label = null, w = 120, c = P.rose } = {}) => {
    let g = k.E(x, y, w / 2 + 14, 9, P.white) + k.R(x - w / 2, y - 52, w, 50, c, 8) + k.P(`M${x - w / 2},${y - 44} ` + range(6).map(i => `q${w / 12},14 ${w / 6},0`).join(" ") + ` V${y - 52} H${x - w / 2}Z`, P.paper)
      + k.D(range(5).map(i => `<circle cx="${x - w / 2 + 14 + i * (w - 28) / 4}" cy="${y - 20}" r="3.5" fill="${[P.red2, P.gold, P.teal, P.purple, P.blue2][i]}"/>`).join(""));
    const ct = [P.blue2, P.red2, P.gold, P.teal, P.purple, P.orange, P.pink];
    if (n) g += range(n).map(i => H.candle(x - w / 2 + 12 + (n === 1 ? (w - 24) / 2 : i * (w - 24) / (n - 1)), y - 52, ct[i % ct.length])).join("");
    if (label) {
      const cw = 30, x0 = x - (label.length - 1) * cw / 2;
      g += [...label].map((d, i) => k.R(x0 + i * cw - 12, y - 100, 24, 48, P.paper, 6) + k.text(x0 + i * cw, y - 60, d, 44, [P.blue2, P.red2, P.teal][i % 3], 900) + k.line(`M${x0 + i * cw},${y - 100} v-4`, P.ink, 1.4) + k.E(x0 + i * cw, y - 112, 4.5, 8, P.gold)).join("");
    }
    return g;
  };
  H.bunting = (y = 30, cols = [P.red2, P.gold, P.teal, P.blue2, P.pink]) => k.flat(`<path d="M0,${y} Q150,${y + 26} 300,${y}" stroke="${P.ink}" stroke-width="1.4" fill="none"/>` + range(9).map(i => { const x = 16 + i * 33, yy = y + Math.sin(Math.PI * x / 300) * 18; return `<path d="M${x - 11},${yy} h22 l-11,20Z" fill="${cols[i % cols.length]}"/>`; }).join(""));
  H.thermo = (x, y, val, { min = -10, max = 40, unit = "°" } = {}) => {
    const top = y - 170, bot = y - 30, lvl = bot - (val - min) / (max - min) * (bot - top);
    return k.R(x - 30, top - 14, 60, 190, P.paper, 14) + k.R(x - 7, top, 14, bot - top + 6, P.white, 7) + k.R(x - 4, lvl, 8, bot - lvl + 6, P.red2, 4) + k.C(x, y - 22, 13, P.red2)
      + k.D(range(6).map(i => { const yy = bot - i * (bot - top) / 5; return `<path d="M${x + 9},${yy} h9" stroke="${P.grayD}" stroke-width="2"/>`; }).join("") + `<path d="M${x - 22},${lvl} h12" stroke="${P.ink}" stroke-width="3"/>`)
      + k.R(x + 30, lvl - 20, 66, 40, P.white, 8) + k.text(x + 63, lvl + 13, `${val}${unit}`, 30, P.red2);
  };
  H.tag = (x, y, txt, w = 70, rot = -8) => k.g(`rotate(${rot} ${x} ${y})`, k.P(`M${x - w / 2 + 14},${y - 22} H${x + w / 2} V${y + 22} H${x - w / 2 + 14} L${x - w / 2},${y}Z`, P.gold) + k.D(`<circle cx="${x - w / 2 + 12}" cy="${y}" r="4" fill="${P.paper}"/>`) + k.text(x + 7, y + 9, txt, 24, P.ink));
  H.note = (x, y, txt, c = P.blue2, w = 170, hh = 86) => k.R(x - w / 2, y - hh / 2, w, hh, c, 6) + k.D(`<rect x="${x - w / 2 + 8}" y="${y - hh / 2 + 8}" width="${w - 16}" height="${hh - 16}" rx="4" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="${x + w * .2}" cy="${y}" r="${hh * .26}" fill="#fff" opacity=".35"/>`)
    + k.text(x - w * .22, y + 17, txt, 46, P.white, 900) + k.text(x + w * .2, y + 10, "€", 30, P.white, 900) + k.text(x + w / 2 - 20, y - hh / 2 + 24, txt, 14, P.white);
  // analog clock with numerals; hours h (0-12), minutes m
  H.clockAt = (x, y, r, h, m = 0, rim = P.dark) => {
    const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
    return k.C(x, y, r + 5, rim) + k.C(x, y, r, P.paper) + k.D(range(12).map(i => { const a = (i + 1) * Math.PI / 6; return `<text x="${(x + Math.sin(a) * r * .76).toFixed(1)}" y="${(y - Math.cos(a) * r * .76 + r * .1).toFixed(1)}" font-size="${r * .28}" font-weight="800" fill="${P.ink}" text-anchor="middle" font-family="-apple-system,Helvetica,Arial,sans-serif">${i + 1}</text>`; }).join("")
      + `<path d="M${x},${y} L${(x + Math.sin(ma) * r * .72).toFixed(1)},${(y - Math.cos(ma) * r * .72).toFixed(1)}" stroke="${P.ink}" stroke-width="${r * .07}" stroke-linecap="round"/><path d="M${x},${y} L${(x + Math.sin(ha) * r * .48).toFixed(1)},${(y - Math.cos(ha) * r * .48).toFixed(1)}" stroke="${P.red2}" stroke-width="${r * .11}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r * .07}" fill="${P.ink}"/>`);
  };
  H.alarm = (x, y, r, h, m = 0) => k.L(`M${x - r * .6},${y + r * .8} l-8,14 M${x + r * .6},${y + r * .8} l8,14`, P.dark, 5) + k.C(x - r * .72, y - r * .82, r * .36, P.red2) + k.C(x + r * .72, y - r * .82, r * .36, P.red2) + H.clockAt(x, y, r, h, m, P.red2);
  // open hand, palm toward viewer; fingers = how many stand up (thumb counts last); wrist at x,y
  H.hand = (x, y, s = 1, fingers = 5, skin = P.skin[0], sleeve = P.blue) => {
    const up = [[-24, 92, 0], [-8, 104, 0], [8, 100, 0], [23, 86, 0]];
    let g = k.R(x - 30 * s, y - 4 * s, 60 * s, 40 * s, sleeve, 10 * s);
    g += up.map(([dx, len], i) => { const raised = i < Math.min(fingers, 4); const L = raised ? len : 52; return k.R(x + (dx - 7) * s, y - L * s, 14 * s, (L - 30) * s, skin, 7 * s); }).join("");
    g += k.R(x - 32 * s, y - 62 * s, 64 * s, 64 * s, skin, 18 * s);
    g += fingers >= 5 ? k.L(`M${x - 26 * s},${y - 24 * s} L${x - 50 * s},${y - 54 * s}`, skin, 15 * s) : k.L(`M${x - 26 * s},${y - 24 * s} L${x - 6 * s},${y - 40 * s}`, skin, 14 * s);
    g += k.line(up.slice(0, 4).map(([dx], i) => i < Math.min(fingers, 4) ? "" : `M${x + (dx - 6) * s},${y - 50 * s} h${12 * s}`).join(" "), "#0002", 1.6 * s);
    return g + k.line(`M${x - 14 * s},${y - 22 * s} q${14 * s},${8 * s} ${30 * s},0`, "#0002", 1.6 * s);
  };
  H.podium = (x, y) => k.R(x - 105, y - 60, 70, 60, P.grayL, 3) + k.R(x - 35, y - 90, 70, 90, P.gold, 3) + k.R(x + 35, y - 40, 70, 40, P.tan, 3)
    + k.text(x - 70, y - 18, "2", 30, P.white, 900) + k.text(x, y - 34, "1", 34, P.white, 900) + k.text(x + 70, y - 10, "3", 26, P.white, 900);
  H.medal = (x, y, c) => k.line(`M${x - 8},${y - 26} L${x},${y - 8} L${x + 8},${y - 26}`, P.blue, 3) + k.C(x, y, 8, c);
  H.duck = (x, y, s = 1, c = P.gold) => k.E(x, y - 16 * s, 24 * s, 16 * s, c) + k.P(`M${x - 22 * s},${y - 22 * s} l${-10 * s},${-8 * s} l${4 * s},${12 * s}Z`, c) + k.C(x + 16 * s, y - 36 * s, 12 * s, c)
    + k.P(`M${x + 26 * s},${y - 38 * s} l${12 * s},${3 * s} l${-12 * s},${5 * s}Z`, P.orange) + k.E(x - 4 * s, y - 16 * s, 12 * s, 7 * s, c === P.gold ? P.yellow : P.white, -10)
    + k.L(`M${x - 4 * s},${y - 2 * s} v${4 * s} M${x + 6 * s},${y - 2 * s} v${4 * s}`, P.orange, 3 * s) + k.D(`<circle cx="${x + 19 * s}" cy="${y - 39 * s}" r="${2 * s}" fill="${P.ink}"/>`);
  H.spider = (x, y, s = 1) => {
    let g = "";
    [[-1, 0], [1, 0]].forEach(([sg]) => [-34, -12, 10, 32].forEach((a, i) => {
      const ky = y + a * .7 * s, kx = x + sg * (54 - Math.abs(a) * .3) * s, fy = ky + (i < 2 ? -14 : 30) * s + (i === 0 ? -14 * s : 0), fx = kx + sg * 26 * s;
      g += k.L(`M${x + sg * 12 * s},${y + a * .35 * s} L${kx},${ky - 20 * s} L${fx},${fy}`, P.ink, 6 * s);
    }));
    return g + k.E(x, y + 22 * s, 30 * s, 34 * s, P.dark) + k.C(x, y - 18 * s, 22 * s, P.ink)
      + k.D(`<circle cx="${x - 8 * s}" cy="${y - 20 * s}" r="${6 * s}" fill="#fff"/><circle cx="${x + 8 * s}" cy="${y - 20 * s}" r="${6 * s}" fill="#fff"/><circle cx="${x - 7 * s}" cy="${y - 19 * s}" r="${2.6 * s}" fill="${P.ink}"/><circle cx="${x + 9 * s}" cy="${y - 19 * s}" r="${2.6 * s}" fill="${P.ink}"/><path d="M${x - 6 * s},${y - 8 * s} q${6 * s},${5 * s} ${12 * s},0" stroke="#fff" stroke-width="${2 * s}" fill="none"/>`);
  };
  H.fridge = (x, y, w = 90, hh = 190, open = false) => {
    let g = k.R(x, y - hh, w, hh, P.white, 8);
    if (!open) return g + k.line(`M${x},${y - hh * .62} h${w}`, P.grayL, 2.4) + k.R(x + w - 14, y - hh * .9, 6, 30, P.gray, 3) + k.R(x + w - 14, y - hh * .52, 6, 40, P.gray, 3);
    g += k.D(`<rect x="${x + 6}" y="${y - hh + 6}" width="${w - 12}" height="${hh - 12}" rx="4" fill="${P.blueL}" opacity=".6"/>`) + [.25, .5, .75].map(f => k.R(x + 6, y - hh + hh * f, w - 12, 4, P.grayL, 1)).join("");
    g += k.P(`M${x + w},${y - hh} L${x + w + 46},${y - hh + 14} V${y - 6} L${x + w},${y}Z`, P.cloud) + k.R(x + w + 10, y - hh * .5, 26, 5, P.grayL, 2) + k.R(x + w + 10, y - hh * .25, 26, 5, P.grayL, 2);
    return g;
  };
  H.bus = (x, y, num, c = P.gold) => k.R(x, y - 120, 240, 104, c, 14) + range(4).map(i => k.R(x + 12 + i * 46, y - 106, 38, 38, P.blueL, 4)).join("") + k.R(x + 198, y - 106, 32, 80, P.blueL, 4)
    + k.R(x + 194, y - 132, 44, 26, P.dark, 4) + k.text(x + 216, y - 112, num, 22, P.gold, 900) + k.R(x, y - 56, 240, 8, P.white, 2)
    + k.C(x + 50, y - 16, 18, P.dark) + k.C(x + 190, y - 16, 18, P.dark) + k.D(`<circle cx="${x + 50}" cy="${y - 16}" r="7" fill="${P.grayL}"/><circle cx="${x + 190}" cy="${y - 16}" r="7" fill="${P.grayL}"/>`);
  H.house = (x, y, w = 150, hh = 110, c = P.cream, roof = P.red, lit = null) => k.P(`M${x - 12},${y - hh} L${x + w / 2},${y - hh - 60} L${x + w + 12},${y - hh}Z`, roof) + k.R(x, y - hh, w, hh, c, 2)
    + (lit ? [[0.12, .2], [0.62, .2], [0.12, .58], [0.62, .58]].map(([fx, fy]) => k.R(x + w * fx, y - hh + hh * fy, w * .26, hh * .26, lit, 2)).join("") : "");
  H.building = (x, y, cols, rows, { cw = 26, ch = 24, gap = 12, c = P.blue2, lit = P.blueL, door = true } = {}) => {
    const w = cols * cw + (cols + 1) * gap, hh = rows * (ch + gap) + gap + (door ? 50 : 0);
    let g = k.R(x, y - hh, w, hh, c, 3) + k.R(x - 6, y - hh - 8, w + 12, 10, P.grayD, 2);
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) g += k.R(x + gap + q * (cw + gap), y - hh + gap + r * (ch + gap), cw, ch, typeof lit === "function" ? lit(r, q) : lit, 2);
    if (door) g += k.R(x + w / 2 - 18, y - 46, 36, 46, P.wood, 3) + k.C(x + w / 2 + 10, y - 22, 2.5, P.gold);
    return g;
  };
  H.shelf = (x, y, w) => k.R(x, y, w, 9, P.wood, 2) + k.R(x + 10, y + 9, 8, 14, P.wood, 2) + k.R(x + w - 18, y + 9, 8, 14, P.wood, 2);
  H.bookRow = (x, y, cols, w = 30, hgt = (i) => 62) => cols.map((c, i) => k.book(x + i * (w + 4), y, w, hgt(i), c) + k.D(`<rect x="${x + i * (w + 4) + 4}" y="${y - hgt(i) + 12}" width="${w - 8}" height="4" fill="#fff" opacity=".6"/>`)).join("");
  H.bookcase = (x, y, w, shelves, perRow) => {
    const sh = 46, cs = [P.red2, P.blue, P.gold, P.teal, P.purple, P.orange, P.leafD, P.pink, P.blue2, P.brown];
    let g = k.R(x, y - shelves * sh - 12, w, shelves * sh + 12, P.wood, 4);
    for (let r = 0; r < shelves; r++) {
      const by = y - r * sh - 6, bw = (w - 16) / perRow;
      g += k.R(x + 6, by - sh + 8, w - 12, sh - 8, P.brownD, 2);
      g += range(perRow).map(i => k.R(x + 8 + i * bw, by - 30 - ((i * 7 + r * 3) % 9), bw - 2, 30 + ((i * 7 + r * 3) % 9), cs[(i * 3 + r * 5) % cs.length], 2)).join("");
      g += k.R(x + 4, by, w - 8, 5, P.woodL, 1);
    }
    return g;
  };
  H.board = (x, y, w, hh, txt, size = 40) => k.R(x, y, w, hh, P.woodL, 4) + k.R(x + 6, y + 6, w - 12, hh - 12, P.leafD, 2) + k.text(x + w / 2, y + hh / 2 + size * .36, txt, size, P.white, 700);
  H.easelBoard = (x, y, w, hh, txt, size) => k.L(`M${x + 20},${y + hh} L${x + 6},236 M${x + w - 20},${y + hh} L${x + w - 6},236`, P.wood, 7) + H.board(x, y, w, hh, txt, size) + k.R(x + 10, y + hh - 4, w - 20, 6, P.wood, 2);
  H.phone = (x, y, w = 110, hh = 200) => k.R(x - w / 2, y - hh / 2, w, hh, P.dark, 16) + k.R(x - w / 2 + 7, y - hh / 2 + 16, w - 14, hh - 32, P.blueL, 4);
  H.landline = (x, y, ring = false) => k.P(`M${x - 34},${y} L${x - 26},${y - 34} H${x + 26} L${x + 34},${y}Z`, P.red2) + k.R(x - 40, y - 48, 80, 16, P.redD, 8) + k.D(range(9).map(i => `<circle cx="${x - 12 + (i % 3) * 12}" cy="${y - 24 + Math.floor(i / 3) * 7}" r="2.2" fill="${P.paper}"/>`).join(""))
    + (ring ? k.line(`M${x - 52},${y - 52} q-8,10 0,20 M${x - 62},${y - 58} q-12,16 0,32 M${x + 52},${y - 52} q8,10 0,20 M${x + 62},${y - 58} q12,16 0,32`, P.red2, 3) : "");
  H.scale = (x, y, txt, w = 120) => k.R(x - w / 2, y - 26, w, 26, P.white, 8) + k.R(x - w * .3, y - 22, w * .6, 19, P.dark, 3) + k.text(x, y - 7, txt, 16, P.gold, 800);
  H.marketScale = (x, y, txt) => k.R(x - 50, y - 40, 100, 40, P.white, 8) + k.R(x - 36, y - 32, 72, 24, P.dark, 4) + k.text(x, y - 13, txt, 20, P.gold, 800) + k.R(x - 8, y - 56, 16, 18, P.grayL, 2) + k.E(x, y - 60, 60, 10, P.grayL);
  H.puzzle = (x, y, cols, rows, sz, missing) => {
    const cs = [P.sky, P.blue2, P.gold, P.leaf, P.grass, P.sun, P.teal, P.blueL, P.grass2, P.leafD, P.yellow, P.cloud];
    let g = k.R(x - 6, y - 6, cols * sz + 12, rows * sz + 12, P.wood, 4);
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
      const i = r * cols + q; if (i === missing) { g += k.R(x + q * sz, y + r * sz, sz, sz, P.brownD, 2); continue; }
      g += k.R(x + q * sz + 1, y + r * sz + 1, sz - 2, sz - 2, cs[(i * 5) % cs.length], 3);
    }
    return g;
  };
  H.piece = (x, y, sz, c) => k.R(x, y, sz, sz, c, 3) + k.C(x + sz, y + sz / 2, sz * .18, c) + k.C(x + sz / 2, y, sz * .18, c);
  H.bench = (x, y, w = 120) => k.R(x, y - 64, w, 10, P.woodL, 3) + k.R(x, y - 48, w, 10, P.woodL, 3) + k.R(x - 6, y - 34, w + 12, 10, P.wood, 3) + k.R(x + 6, y - 26, 8, 26, P.dark, 2) + k.R(x + w - 14, y - 26, 8, 26, P.dark, 2);
  H.goal = (x, y, w = 120, hh = 70) => k.L(`M${x},${y} V${y - hh} H${x + w} V${y}`, P.white, 6) + k.D(range(7).map(i => `<path d="M${x + i * w / 6},${y - hh} v${hh}" stroke="#fff" stroke-width="1" opacity=".7"/>`).join("") + range(4).map(i => `<path d="M${x},${y - i * hh / 4} h${w}" stroke="#fff" stroke-width="1" opacity=".7"/>`).join(""));
  H.bigTree = (x, y, tw = 54, th = 130) => k.R(x - tw / 2, y - th, tw, th, P.trunk, 6) + k.C(x, y - th - 40, 70, P.leaf) + k.C(x - 52, y - th - 10, 44, P.leafD) + k.C(x + 54, y - th - 16, 46, P.leaf) + k.C(x + 14, y - th - 80, 40, P.leafD);
  H.bigCup = (x, y, c, s = 1.4) => k.g(`translate(${x} ${y}) scale(${s})`, k.cup(0, 0, c, true));
  H.halfApple = (x, y, s = 1) => k.food.apple(x, y, s) + k.E(x, y + 4 * s, 27 * s, 24 * s, P.cream) + k.D(`<path d="M${x},${y - 14 * s} V${y + 18 * s}" stroke="${P.tan}" stroke-width="${2 * s}"/><ellipse cx="${x - 5 * s}" cy="${y + 4 * s}" rx="${2.4 * s}" ry="${4 * s}" fill="${P.brownD}"/><ellipse cx="${x + 5 * s}" cy="${y + 4 * s}" rx="${2.4 * s}" ry="${4 * s}" fill="${P.brownD}"/>`);
  H.stairs = (x, y, n, sw = 40, sh = 30, c = P.woodL) => range(n).map(i => k.R(x + i * sw, y - (i + 1) * sh, (n - i) * sw, sh, c, 2) + k.text(x + i * sw + sw / 2, y - i * sh - 8, String(i + 1), 16, P.paper)).join("");
  H.cart = (x, y) => k.R(x, y - 80, 90, 60, P.white, 6) + k.R(x - 4, y - 140, 98, 12, P.red2, 4) + k.L(`M${x + 8},${y - 128} V${y - 80} M${x + 82},${y - 128} V${y - 80}`, P.grayD, 4) + k.C(x + 20, y - 14, 14, P.dark) + k.C(x + 70, y - 14, 14, P.dark)
    + range(3).map(i => k.P(`M${x + 18 + i * 26},${y - 54} l8,-20 l8,20Z`, P.tan) + k.C(x + 26 + i * 26, y - 78, 9, [P.rose, P.cream, P.brown][i])).join("");
  H.cone = (x, y, c = P.rose) => k.P(`M${x - 8},${y} l8,22 l8,-22Z`, P.tan) + k.C(x, y - 4, 9, c);
  H.laptop = (x, y, w = 150) => k.R(x - w / 2, y - w * .62, w, w * .58, P.dark, 8) + k.R(x - w / 2 + 8, y - w * .62 + 8, w - 16, w * .58 - 16, P.blue2, 3) + k.P(`M${x - w / 2 - 14},${y} L${x - w / 2},${y - w * .05} H${x + w / 2} L${x + w / 2 + 14},${y}Z`, P.grayL);
  H.speedSign = (x, y, num) => k.R(x - 4, y - 160, 8, 160, P.gray, 2) + k.C(x, y - 170, 36, P.red2) + k.C(x, y - 170, 27, P.white) + k.text(x, y - 160, num, 28, P.ink, 900);
  H.counter = (y = 196, c = P.woodL) => k.R(0, y, 300, 236 - y + 4, c, 0) + k.R(0, y, 300, 10, P.wood, 0);
  H.awning = (cols = [P.red2, P.white]) => k.flat(range(10).map(i => `<path d="M${i * 30},20 h30 v34 q-15,12 -30,0Z" fill="${cols[i % 2]}"/>`).join(""));
  H.crate = (x, y, w = 70, hh = 36, fill = null) => (fill || "") + k.R(x, y - hh, w, hh, P.woodLL, 3) + k.line(`M${x + 4},${y - hh / 2} h${w - 8}`, P.wood, 2);
  H.fence = (y = 236, c = P.paper) => k.flat(range(16).map(i => `<path d="M${i * 20 + 4},${y} v-56 l6,-8 l6,8 v56Z" fill="${c}"/>`).join("") + `<rect y="${y - 44}" width="300" height="6" fill="${c}"/><rect y="${y - 20}" width="300" height="6" fill="${c}"/>`);
  H.snow = () => k.flat(`<path d="M0,206 C80,186 170,220 300,196 V300 H0Z" fill="${P.white}"/><path d="M0,240 C100,226 200,256 300,236 V300 H0Z" fill="${P.cloud}"/>` + [[30, 40], [120, 30], [180, 70], [60, 110], [270, 120], [150, 130], [230, 30], [20, 170], [110, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`).join(""));
  H.snowman = (x, y) => k.C(x, y - 26, 28, P.white) + k.C(x, y - 70, 20, P.white) + k.P(`M${x},${y - 72} l16,4 l-16,4Z`, P.orange) + k.D(`<circle cx="${x - 6}" cy="${y - 76}" r="2.4" fill="${P.ink}"/><circle cx="${x + 6}" cy="${y - 76}" r="2.4" fill="${P.ink}"/>`) + k.R(x - 16, y - 96, 32, 8, P.dark, 2) + k.R(x - 10, y - 114, 20, 20, P.dark, 3);
  H.scarf = (x, y, s = 1, c = P.red2) => k.R(x - 20 * s, y - 104 * s, 40 * s, 12 * s, c, 6 * s) + k.R(x + 4 * s, y - 98 * s, 12 * s, 30 * s, c, 4 * s);
  H.umbrella = (x, y) => k.R(x - 3, y - 150, 6, 150, P.white, 2) + k.P(`M${x - 80},${y - 140} Q${x},${y - 210} ${x + 80},${y - 140} Q${x + 60},${y - 150} ${x + 40},${y - 140} Q${x + 20},${y - 150} ${x},${y - 140} Q${x - 20},${y - 150} ${x - 40},${y - 140} Q${x - 60},${y - 150} ${x - 80},${y - 140}Z`, P.red2) + k.D(`<path d="M${x - 40},${y - 140} Q${x - 20},${y - 190} ${x},${y - 176} M${x + 40},${y - 140} Q${x + 20},${y - 190} ${x},${y - 176}" stroke="#fff" stroke-width="10" fill="none" opacity=".5"/>`);
  H.mountain = () => k.flat(`<path d="M10,236 L150,58 L290,236Z" fill="${P.grayD}"/><path d="M150,58 L120,96 L136,92 L150,104 L164,90 L180,96Z" fill="${P.white}"/>`);
  H.flag = (x, y, c = P.red2) => k.R(x - 2, y - 50, 4, 50, P.dark, 1) + k.P(`M${x + 2},${y - 50} l28,8 l-28,8Z`, c);
  H.tape = (x, y) => k.R(x - 4, y - 120, 8, 120, P.white, 2) + k.R(x + 120, y - 120, 8, 120, P.white, 2);
  H.calendar = (x, y, w, hh, head, rows, cols, label, cell, fs = 0) => {
    let g = k.R(x, y, w, hh, P.white, 6) + k.R(x, y, w, 30, P.red2, 6) + k.text(x + w / 2, y + 22, head, 18, P.white);
    g += range(Math.ceil(w / 40)).map(i => k.R(x + 16 + i * 40, y - 8, 6, 16, P.grayD, 3)).join("");
    const cw = (w - 16) / cols, chh = (hh - 44) / rows;
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const i = r * cols + q; g += k.R(x + 8 + q * cw + 2, y + 36 + r * chh + 2, cw - 4, chh - 4, cell(i), 4) + k.text(x + 8 + q * cw + cw / 2, y + 36 + r * chh + chh / 2 + 6, label(i), fs || Math.min(18, cw * .42), P.ink); }
    return g;
  };
  H.nightSky = (o = {}) => `<rect width="300" height="300" fill="${P.navy}"/>` + k.C(250, 54, 22, P.cream) + k.flat(`<circle cx="260" cy="48" r="18" fill="${P.navy}"/>`) + k.flat(`<path d="M0,226 C90,206 200,236 300,214 V300 H0Z" fill="${P.blue}"/>`);
  H.pond = () => k.flat(`<ellipse cx="190" cy="262" rx="140" ry="30" fill="${P.blue2}"/>`);
  H.basket = (x, y, w = 150) => k.P(`M${x - w / 2},${y - 50} H${x + w / 2} L${x + w / 2 - 14},${y} H${x - w / 2 + 14}Z`, P.tan) + k.line(range(4).map(i => `M${x - w / 2 + 6},${y - 40 + i * 11} H${x + w / 2 - 6}`).join(" "), P.brown, 1.8);
  H.sleepEyes = (x, base, s = 1) => k.line(`M${x - 9 * s},${base - 60 * s} q3,2.5 6,0 M${x + 3 * s},${base - 60 * s} q3,2.5 6,0`, P.ink, 1.8 * s);
  H.rug = (x, y, w = 220, c = P.teal) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="18" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${w / 2 - 12}" ry="12" fill="none" stroke="${P.paper}" stroke-width="2" opacity=".6"/>`);
  H.lamp = (x, y) => k.R(x - 3, y - 150, 6, 150, P.dark, 2) + k.C(x, y - 156, 12, P.gold) + k.D(`<circle cx="${x}" cy="${y - 156}" r="22" fill="${P.sun}" opacity=".4"/>`);
  H.nightstand = (x, y, w = 60) => k.R(x, y - 50, w, 50, P.woodL, 4) + k.R(x + 6, y - 40, w - 12, 16, P.woodLL, 3) + k.C(x + w / 2, y - 32, 2.5, P.wood);
  H.desk = (x, y, w) => k.table(x, y, w, 236 - y - 20);
  return H;
};

const S = (fn) => (k) => fn(k, kit(k), k.PAL);

export default {
  // ---------- cardinal numbers ----------
  cero_1: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.goal(14, 228, 96, 60) + k.tree(276, 206, .5),
    subj: k.R(146, 112, 8, 96, P.dark, 2) + k.R(56, 30, 188, 90, P.dark, 10) + k.R(72, 40, 66, 8, P.red2, 3) + k.R(162, 40, 66, 8, P.blue2, 3)
      + k.text(105, 108, "0", 58, P.gold, 900) + k.text(150, 100, "–", 40, P.white, 900) + k.text(195, 108, "0", 58, P.gold, 900)
      + k.person({ x: 62, y: 262, s: .62, top: P.red2, bottom: P.white, arms: ["out", "down"], mood: "tired" })
      + k.person({ x: 238, y: 262, s: .62, top: P.blue2, bottom: P.white, hair: "curly", hc: P.hair.black, skin: P.skin[3], arms: ["down", "out"], mood: "tired" })
      + k.ball(150, 244, 13, P.white),
  })),
  cero_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ sun: false, trees: false, sky: P.grayL }) + H.snow() + H.snowman(262, 250),
    subj: H.thermo(64, 240, 0)
      + k.person({ x: 196, y: 262, s: .86, top: P.red, bottom: P.blue, arms: ["hold", "hold"], mood: "sad", hat: "cap" }) + H.scarf(196, 262, .86, P.teal),
  })),
  uno_1: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.flower(40, 262, P.pink, 30, .8) + H.flower(270, 266, P.gold, 30, .8),
    subj: k.tree(130, 240, 1.55) + k.L("M140,178 Q190,170 250,156", P.trunk, 8) + k.L("M226,162 l10,-14", P.trunk, 4) + k.E(244, 150, 8, 4, P.leaf, -30)
      + k.bird(222, 146, 1.4, P.red2),
  })),
  uno_2: S((k, H, P) => ({
    bg: k.bg.living() + H.bunting(18),
    subj: k.table(86, 170, 160, 46) + H.cake(166, 170, { label: "1", w: 100 })
      + k.person({ x: 54, y: 246, s: .62, age: "kid", hair: "bald", hc: P.hair.blond, top: P.yellow, bottom: P.yellow, arms: ["up", "up"], mood: "laugh" })
      + k.person({ x: 266, y: 236, s: .84, hair: "long", hc: P.hair.brown, top: P.teal, dress: true, arms: ["out", "down"], mood: "happy" }),
  })),
  dos_1: S((k, H, P) => ({
    bg: k.bg.living({ window: false }) + k.lamp(276, 236),
    subj: k.sofa(56, 236, 160, P.blue2) + k.cat(102, 192, .85, P.orange) + k.cat(176, 192, .85, P.gray),
  })),
  dos_2: S((k, H, P) => ({
    bg: k.bg.kitchen() + k.plant(276, 236, .7),
    subj: k.table(40, 160, 210, 56) + k.plate(110, 160, 74) + k.plate(190, 160, 74) + H.bigCup(110, 158, P.red2) + H.bigCup(190, 158, P.blue2),
  })),
  tres_1: S((k, H, P) => ({
    bg: k.bg.living({ wall: P.wall3 }),
    subj: k.table(62, 164, 186, 52) + k.food.apple(96, 136, .7) + k.food.apple(155, 136, .7) + k.food.apple(214, 136, .7),
  })),
  tres_2: S((k, H, P) => ({
    bg: k.bg.park({ trees: false }) + k.tree(150, 200, .6),
    subj: k.person({ x: 60, y: 270, s: .95, age: "kid", top: P.red2, bottom: P.blue, arms: ["up", "out"], mood: "laugh" })
      + k.person({ x: 150, y: 270, s: .95, age: "kid", hair: "pony", hc: P.hair.red, top: P.gold, bottom: P.navy, arms: ["out", "down"], mood: "happy" })
      + k.person({ x: 240, y: 270, s: .95, age: "kid", hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.dark, arms: ["down", "wave"], mood: "laugh" })
      + k.ball(104, 258, 13),
  })),
  cuatro_1: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wallBlue, frame: true }) + k.lamp(266, 236) + k.plant(40, 236, .8),
    subj: H.shelf(64, 172, 172) + H.bookRow(80, 172, [P.red2, P.blue, P.gold, P.teal], 32, (i) => [70, 80, 64, 74][i]),
  })),
  cuatro_2: S((k, H, P) => ({
    bg: k.bg.outdoor(),
    subj: [[64, 112], [136, 78], [204, 128], [120, 160]].map(([x, y], i) => k.bird(x, y, 1.45, [P.blue2, P.red2, P.teal, P.purple][i])).join(""),
  })),
  cinco_1: S((k, H, P) => {
    const hx = 160, hy = 262, s = 1.4, tips = [[hx - 74, hy - 62], [hx - 34, hy - 114], [hx - 11, hy - 130], [hx + 11, hy - 124], [hx + 32, hy - 105]];
    return {
      bg: k.bg.room({ wall: P.wall3, frame: true }) + k.plant(270, 236, .8),
      subj: H.hand(hx, hy, s, 5) + tips.map(([x, y], i) => k.C(x, y - 26, 11, P.white) + k.text(x, y - 20, String(i + 1), 16, P.red2)).join(""),
    };
  }),
  cinco_2: S((k, H, P) => ({
    bg: k.bg.living({ frame: false }),
    subj: k.R(40, 200, 220, 36, P.wood, 4) + k.R(44, 84, 212, 118, P.grayL, 6) + k.R(50, 96, 200, 100, P.blue2, 3) + k.R(50, 180, 200, 16, P.tan, 2)
      + k.E(70, 170, 6, 18, P.leaf, -10) + k.E(84, 164, 6, 22, P.leafD, 10) + k.E(232, 168, 6, 20, P.leaf, 12)
      + [[100, 120, P.orange], [190, 116, P.gold], [146, 146, P.red2], [96, 166, P.purple], [206, 160, P.pink]].map(([x, y, c]) => k.fish(x, y, .82, c)).join("")
      + k.D(`<circle cx="120" cy="108" r="3" fill="#fff" opacity=".7"/><circle cx="124" cy="100" r="2" fill="#fff" opacity=".7"/>`),
  })),
  seis_1: S((k, H, P) => ({
    bg: k.bg.living({ frame: false }) + H.rug(150, 274, 270, P.teal),
    subj: k.cat(150, 206, 1, P.orange) + H.basket(150, 236, 180)
      + [P.orange, P.gray, P.dark, P.tan, P.gray, P.orange].map((c, i) => k.cat(36 + i * 45, 290, .5, c)).join(""),
  })),
  seis_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.fence(236),
    subj: [P.red2, P.gold, P.purple, P.pink, P.blue2, P.orange].map((c, i) => H.flower(46 + i * 42, 270, c, 62, 1.15)).join(""),
  })),
  siete_1: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wallGreen, window: false }) + k.plant(268, 236, .7) + k.chair(14, 236),
    subj: H.calendar(24, 52, 252, 140, "SEMANA", 1, 7, (i) => "LMXJVSD"[i], (i) => i > 4 ? P.rose : P.cloud, 26),
  })),
  siete_2: S((k, H, P) => ({
    bg: k.bg.kitchen() + H.bunting(108),
    subj: k.person({ x: 46, y: 236, s: .95, age: "kid", hair: "kid", top: P.purple, bottom: P.blue, arms: ["up", "up"], mood: "laugh" })
      + k.table(66, 176, 214, 40) + H.cake(176, 176, { n: 7, w: 150 }),
  })),
  ocho_1: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.flat(`<path d="M300,0 L180,0 M300,0 L200,60 M300,0 L250,110 M300,0 L300,130 M210,0 Q240,30 222,48 M240,0 Q262,40 246,80 M270,0 Q290,50 276,104" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`) + k.plant(40, 236, .7),
    subj: k.line("M150,0 V112", P.white, 2) + H.spider(150, 150, 1.15),
  })),
  ocho_2: S((k, H, P) => ({
    bg: k.bg.bedroom({ frame: false }),
    subj: k.bed(16, 236, 128, P.purple) + H.nightstand(148, 236, 72) + H.alarm(184, 148, 30, 8, 0)
      + k.person({ x: 258, y: 236, s: .8, hair: "short", top: P.blueL, bottom: P.blueL, shoes: P.blueL, arms: ["up", "up"], mood: "tired" }),
  })),
  nueve_1: S((k, H, P) => {
    const cols = [P.red2, P.gold, P.blue2, P.teal, P.purple, P.pink, P.orange, P.leaf, P.red];
    const pos = [[46, 70], [98, 62], [150, 58], [202, 62], [254, 70], [72, 124], [124, 118], [176, 118], [228, 124]];
    return {
      bg: k.bg.living() + H.bunting(14),
      subj: pos.map(([x, y], i) => H.balloon(x, y, cols[i], 200 - y - 24, 150)).join("") + H.box(118, 236, 64, 40) + k.R(118, 206, 64, 8, P.red2, 2) + k.R(146, 196, 8, 40, P.red2, 2),
    };
  }),
  nueve_2: S((k, H, P) => ({
    bg: k.bg.street(),
    subj: k.P("M50,92 L150,40 L250,92Z", P.redD) + k.R(60, 90, 180, 146, P.cream, 2) + k.window(72, 112, 44, 44) + k.window(184, 112, 44, 44)
      + k.door(122, 236, 56, 104, P.blue) + k.R(130, 98, 40, 32, P.white, 5) + k.text(150, 124, "9", 30, P.blue, 900)
      + k.person({ x: 212, y: 236, s: .62, hair: "pony", hc: P.hair.black, top: P.red2, bottom: P.dark, arms: ["down", "wave"], mood: "happy" }),
  })),
  diez_1: S((k, H, P) => ({
    bg: H.nightSky(),
    subj: [[34, 52], [76, 52], [118, 52], [160, 52], [202, 52], [54, 106], [96, 106], [138, 106], [180, 106], [222, 106]].map(([x, y]) => H.star(x, y, 15, P.gold)).join("")
      + k.person({ x: 246, y: 272, s: .75, age: "kid", face: "back", top: P.red2, bottom: P.blue, arms: ["up", "down"] }),
  })),
  diez_2: S((k, H, P) => ({
    bg: k.bg.store() + H.counter(196) + k.R(18, 150, 60, 46, P.grayD, 6) + k.R(26, 128, 44, 24, P.dark, 4),
    subj: k.book(104, 196, 92, 114, P.teal) + k.R(104, 82, 12, 114, P.blue, 3) + k.D(`<rect x="126" y="104" width="56" height="10" rx="3" fill="#fff" opacity=".8"/><rect x="132" y="120" width="44" height="6" rx="3" fill="#fff" opacity=".6"/>`)
      + H.tag(232, 120, "10 €", 84, -10),
  })),
  once_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 48, y: 236, s: 1, age: "kid", hair: "short", hc: P.hair.brown, top: P.green, bottom: P.blue, arms: ["down", "up"], mood: "laugh" })
      + k.table(78, 174, 204, 42) + H.cake(184, 174, { label: "11", w: 116, c: P.lilac }),
  })),
  once_2: S((k, H, P) => ({
    bg: k.bg.street(),
    subj: H.bus(4, 262, "11", P.gold) + k.R(274, 116, 6, 146, P.grayD, 2) + k.C(277, 106, 16, P.blue2) + k.text(277, 112, "BUS", 9, P.white)
      + k.person({ x: 274, y: 274, s: .55, hair: "long", hc: P.hair.red, top: P.purple, bottom: P.dark, arms: ["wave", "down"] }),
  })),
  doce_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: H.clockAt(150, 64, 34, 12, 0)
      + k.person({ x: 92, y: 236, s: .9, legs: "sit", top: P.red2, arms: ["down", "hold"], mood: "eat" })
      + k.person({ x: 208, y: 236, s: .9, legs: "sit", hair: "long", hc: P.hair.black, skin: P.skin[2], top: P.teal, arms: ["hold", "down"], mood: "happy" })
      + k.table(26, 176, 248, 40) + k.plate(92, 176, 70) + H.rice(92, 172, 40, 16) + k.plate(208, 176, 70) + k.food.carrot(214, 168, .5) + k.food.egg(196, 170, .45),
  })),
  doce_2: S((k, H, P) => {
    const m = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
    const sc = [P.blueL, P.blueL, P.wallGreen, P.wallGreen, P.wallGreen, P.sun, P.sun, P.sun, P.wall2, P.wall2, P.wall2, P.blueL];
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.plant(272, 236, .6),
      subj: H.calendar(22, 30, 256, 190, "AÑO", 3, 4, (i) => m[i], (i) => sc[i]),
    };
  }),
  quince_1: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.bunting(20) + k.tree(278, 206, .5),
    subj: k.person({ x: 46, y: 250, s: .95, hair: "long", hc: P.hair.brown, top: P.pink, dress: true, arms: ["up", "up"], mood: "laugh" })
      + k.P("M34,126 L46,90 L58,126Z", P.purple) + k.C(46, 90, 4, P.gold)
      + k.table(84, 184, 176, 32) + H.cake(172, 184, { label: "15", w: 116, c: P.white }),
  })),
  quince_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.goal(70, 206, 160, 80),
    subj: k.person({ x: 150, y: 276, s: 1.2, face: "back", hair: "short", hc: P.hair.black, top: P.red2, bottom: P.white, arms: ["up", "up"] })
      + k.text(150, 206, "15", 44, P.white, 900),
  })),
  veinte_1: S((k, H, P) => ({
    bg: k.bg.store() + H.counter(206) + k.R(222, 186, 56, 24, P.brown, 6),
    subj: k.person({ x: 150, y: 290, s: 1, hair: "short", hc: P.hair.black, skin: P.skin[1], top: P.red, arms: ["up", "up"], mood: "laugh" })
      + H.note(150, 88, "20", P.blue2, 168, 76) + k.C(110, 126, 7, P.skin[1]) + k.C(190, 126, 7, P.skin[1]),
  })),
  veinte_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(34, 236, .8) + k.tree(268, 236, .8),
    subj: H.building(77, 240, 4, 5, { cw: 24, ch: 20, gap: 10, c: P.red, lit: P.blueL }),
  })),
  treinta_1: S((k, H, P) => ({
    bg: k.bg.living() + H.bunting(16),
    subj: k.person({ x: 52, y: 236, s: .95, hair: "long", hc: P.hair.brown, top: P.purple, dress: true, arms: ["down", "up"], mood: "laugh" })
      + k.table(92, 176, 180, 40) + H.cake(182, 176, { label: "30", w: 120, c: P.rose }),
  })),
  treinta_2: S((k, H, P) => ({
    bg: k.bg.beach() + H.umbrella(250, 258),
    subj: H.thermo(56, 252, 30)
      + k.person({ x: 232, y: 270, s: .82, hat: "sun", glasses: true, top: P.gold, bottom: P.blue2, shoes: P.red, arms: ["head", "down"], mood: "tired" })
      + k.D(`<path d="M206,150 q-4,8 0,10 q4,-2 0,-10Z M258,156 q-4,8 0,10 q4,-2 0,-10Z" fill="${P.blue2}"/>`),
  })),
  cincuenta_1: S((k, H, P) => ({
    bg: k.bg.store() + k.L("M30,236 V54 H270 V236", P.grayD, 5),
    subj: H.shirt(70, 70, P.leaf, .85) + H.shirt(230, 70, P.rose, .85) + H.shirt(150, 70, P.blue2, 1.2) + H.tag(214, 170, "50 €", 88, -8),
  })),
  cincuenta_2: S((k, H, P) => ({
    bg: k.bg.street(),
    subj: H.speedSign(60, 236, "50") + k.car(196, 286, P.red2, 1.25) + k.line("M86,252 h-30 M96,266 h-40 M88,280 h-26", P.white, 3),
  })),
  cien_1: S((k, H, P) => ({
    bg: k.bg.living() + H.bunting(16),
    subj: k.person({ x: 54, y: 236, s: .95, hair: "bun", hc: P.hair.gray, glasses: true, top: P.lilac, dress: true, arms: ["down", "up"], mood: "laugh" })
      + k.table(96, 176, 180, 40) + H.cake(186, 176, { label: "100", w: 130, c: P.cream }),
  })),
  cien_2: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wallGreen, frame: true }) + k.lamp(270, 236),
    subj: k.table(14, 214, 272, 2) + k.P("M150,210 Q100,196 34,206 V74 Q100,64 150,80Z", P.paper) + k.P("M150,210 Q200,196 266,206 V74 Q200,64 150,80Z", P.white)
      + k.line("M150,80 V210", P.grayL, 2)
      + k.D([0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M48,${98 + i * 13} q40,-6 88,2 M164,${100 + i * 13} q40,-8 88,-2" stroke="${P.grayL}" stroke-width="3" fill="none"/>`).join(""))
      + k.text(60, 196, "99", 16, P.grayD) + k.C(232, 184, 20, P.gold) + k.text(232, 192, "100", 20, P.red2, 900),
  })),
  mil_1: S((k, H, P) => ({
    bg: k.bg.store() + H.counter(200),
    subj: H.laptop(128, 200, 156) + k.D(`<circle cx="128" cy="150" r="18" fill="#fff" opacity=".35"/>`) + H.tag(232, 122, "1000 €", 112, -10),
  })),
  mil_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false, sunX: 60 }) + H.mountain(),
    subj: H.flag(150, 60, P.red2) + k.person({ x: 186, y: 108, s: .42, top: P.red2, bottom: P.blue, arms: ["up", "up"], mood: "laugh" })
      + k.R(58, 160, 8, 80, P.wood, 2) + k.R(14, 124, 96, 42, P.woodL, 6) + k.text(62, 154, "1000 m", 22, P.paper),
  })),
  // ---------- ordinals ----------
  primero_1: S((k, H, P) => {
    const bib = (x, y, s, n) => k.R(x - 11 * s, y - 86 * s, 22 * s, 20 * s, P.white, 3) + k.text(x, y - 70 * s, n, 17 * s, P.ink, 900);
    return {
      bg: k.bg.park({ trees: false }) + k.tree(274, 200, .55),
      subj: k.person({ x: 48, y: 226, s: .55, legs: "run", top: P.blue2, bottom: P.dark, arms: ["out", "out"], mood: "tired" }) + bib(48, 226, .55, "2")
        + k.person({ x: 250, y: 222, s: .5, legs: "run", hair: "pony", hc: P.hair.blond, top: P.teal, bottom: P.dark, arms: ["out", "out"], mood: "tired" }) + bib(250, 222, .5, "3")
        + H.tape(84, 250) + k.L("M92,150 L138,160", P.red2, 5) + k.L("M168,160 L204,150", P.red2, 5)
        + k.person({ x: 150, y: 262, s: .95, legs: "run", top: P.red2, bottom: P.dark, arms: ["up", "up"], mood: "laugh" }) + bib(150, 262, .95, "1"),
    };
  }),
  primero_2: S((k, H, P) => ({
    bg: k.bg.park({ trees: false }) + k.tree(40, 200, .55),
    subj: H.cart(204, 250)
      + k.person({ x: 26, y: 262, s: .8, age: "kid", hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.blue, mood: "happy" })
      + k.person({ x: 76, y: 262, s: .8, age: "kid", top: P.teal, bottom: P.dark, mood: "happy" })
      + k.person({ x: 126, y: 262, s: .8, age: "kid", hair: "long", hc: P.hair.red, top: P.purple, bottom: P.dark, mood: "happy" })
      + k.person({ x: 178, y: 262, s: .86, age: "kid", hair: "pony", hc: P.hair.brown, top: P.pink, bottom: P.navy, arms: ["down", "out"], mood: "laugh" })
      + H.cone(222, 186, P.rose),
  })),
  segundo_1: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.bunting(18),
    subj: H.podium(150, 246)
      + k.person({ x: 150, y: 156, s: .6, top: P.grayL, bottom: P.gray, shoes: P.grayD, arms: ["up", "down"], mood: "happy" })
      + k.person({ x: 220, y: 206, s: .6, hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.grayL, bottom: P.gray, shoes: P.grayD, mood: "happy" })
      + k.person({ x: 80, y: 186, s: .7, hair: "long", hc: P.hair.red, top: P.pink, dress: true, arms: ["up", "up"], mood: "laugh" }) + H.medal(80, 140, P.grayL),
  })),
  segundo_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(36, 236, .7),
    subj: H.building(84, 240, 3, 3, { cw: 30, ch: 32, gap: 14, c: P.wall2, lit: (r, q) => r === 1 && q === 1 ? P.gold : P.blueL })
      + ["3", "2", "1"].map((n, r) => k.C(260, 72 + r * 46, 14, P.white) + k.text(260, 79 + r * 46, n, 18, r === 1 ? P.red2 : P.grayD, 900)).join("")
      + k.head({ x: 157, y: 116, r: 10, hair: "long", hc: P.hair.black, mood: "laugh" }) + k.C(176, 98, 4, P.skin[0]),
  })),
  tercero_1: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wall3, frame: true }) + k.plant(268, 236, .7),
    subj: H.shelf(46, 186, 208) + H.bookRow(60, 186, [P.blue, P.blue, P.red2, P.blue, P.blue], 34, (i) => [72, 78, 80, 70, 76][i])
      + [0, 1, 2, 3, 4].map(i => k.text(77 + i * 38, 186 - [72, 78, 80, 70, 76][i] - 10, String(i + 1), 18, i === 2 ? P.red2 : P.grayD, 900)).join(""),
  })),
  tercero_2: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wallBlue, wx: 30, wy: 30 }),
    subj: H.stairs(40, 236, 5, 44, 32) + k.cat(150, 140, .72, P.dark),
  })),
  ultimo_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(30, 176, 180, 40) + k.plate(100, 174, 100) + H.cookie(100, 164, 17)
      + k.D(`<circle cx="70" cy="173" r="2" fill="${P.tan}"/><circle cx="130" cy="172" r="2.4" fill="${P.tan}"/><circle cx="120" cy="176" r="1.6" fill="${P.tan}"/>`)
      + k.R(156, 112, 44, 64, P.cloud, 8) + k.R(152, 104, 52, 12, P.red2, 4) + k.line("M160,124 v40", "#fff", 3)
      + k.person({ x: 248, y: 236, s: .98, age: "kid", hair: "kid", top: P.orange, bottom: P.blue, arms: ["point", "down"], mood: "wow" }),
  })),
  ultimo_2: S((k, H, P) => ({
    bg: k.bg.park({ trees: false }) + H.pond() + k.tree(40, 200, .55),
    subj: H.duck(234, 226, 1.4, P.white) + H.duck(166, 228, .6) + H.duck(124, 228, .6) + H.duck(82, 228, .6) + H.duck(30, 232, .42),
  })),
  // ---------- quantity ----------
  mucho_1: S((k, H, P) => ({
    bg: k.bg.living({ frame: false }),
    subj: H.bookcase(24, 236, 176, 4, 9) + k.person({ x: 244, y: 236, s: .9, hair: "short", hc: P.hair.black, glasses: true, top: P.teal, arms: ["point", "hip"], mood: "laugh" }),
  })),
  mucho_2: S((k, H, P) => {
    const cs = [P.red2, P.gold, P.purple, P.pink, P.blue2, P.orange, P.white];
    return {
      bg: k.bg.outdoor({ trees: false }) + H.fence(236),
      subj: H.range(11).map(i => H.flower(18 + i * 26.4, 236, cs[(i * 3) % 7], 44, .8)).join("") + H.range(10).map(i => H.flower(31 + i * 26.4, 270, cs[(i * 3 + 1) % 7], 48, 1)).join(""),
    };
  }),
  poco_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(40, 180, 220, 36) + H.glass(150, 180, .12, 110, 64)
      + k.person({ x: 268, y: 236, s: .8, age: "kid", hair: "pony", hc: P.hair.blond, top: P.red2, bottom: P.blue, arms: ["point", "down"], mood: "sad" }),
  })),
  poco_2: S((k, H, P) => ({
    bg: k.bg.street(),
    subj: k.car(80, 260, P.red2, .8) + k.car(244, 292, P.blue2, .8),
  })),
  mas_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(10, 192, 280, 24)
      + k.person({ x: 86, y: 236, s: 1, age: "kid", hair: "kid", top: P.gold, bottom: P.blue, arms: ["up", "up"], mood: "laugh" }) + H.bowl(86, 118, P.blue2, 66)
      + k.person({ x: 222, y: 236, s: 1, hair: "bun", hc: P.hair.brown, top: P.teal, dress: true, arms: ["hold", "hold"], mood: "happy" })
      + k.R(190, 146, 64, 40, P.grayD, 8) + k.R(184, 142, 76, 8, P.gray, 4) + k.line("M206,134 q-6,-10 0,-20 M226,134 q-6,-10 0,-20", "#ffffffcc", 3),
  })),
  mas_2: S((k, H, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.person({ x: 76, y: 236, s: 1, age: "kid", hair: "long", hc: P.hair.brown, top: P.pink, arms: ["up", "down"], mood: "laugh" })
      + k.person({ x: 224, y: 236, s: 1, age: "kid", hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.blue2, mood: "sad" })
      + k.table(20, 192, 112, 24) + k.table(168, 192, 112, 24)
      + [[48, 178], [76, 178], [104, 178], [62, 156], [90, 156]].map(([x, y]) => k.food.apple(x, y, .4)).join("")
      + [[208, 178], [240, 178]].map(([x, y]) => k.food.apple(x, y, .4)).join(""),
  })),
  menos_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 262, y: 236, s: .88, hair: "curly", hc: P.hair.brown, top: P.purple, arms: ["point", "down"], mood: "happy" })
      + k.table(20, 180, 240, 36) + k.plate(90, 178, 104) + H.rice(90, 175, 76, 44) + k.plate(196, 178, 104) + H.rice(196, 175, 40, 14),
  })),
  menos_2: S((k, H, P) => ({
    bg: k.bg.classroom(),
    subj: k.text(115, 86, "5 − 2 = 3", 32, P.white, 700)
      + [0, 1, 2, 3, 4].map(i => k.C(68 + i * 24, 108, 7, i > 2 ? P.grayL : P.gold) + (i > 2 ? k.line(`M${60 + i * 24},100 l16,16 M${76 + i * 24},100 l-16,16`, P.red2, 3) : "")).join("")
      + k.person({ x: 240, y: 236, s: .95, hair: "short", hc: P.hair.gray, glasses: true, beard: true, top: P.blue, arms: ["point", "down"], mood: "happy" }),
  })),
  todo_1: S((k, H, P) => ({
    bg: k.bg.living({ window: false }),
    subj: k.sofa(40, 236, 196, P.blue2) + [[86, P.orange], [140, P.gray], [194, P.tan]].map(([x, c]) => k.cat(x, 192, .74, c, c) + H.sleepEyes(x, 192, .74)).join("")
      + k.cat(262, 284, .62, P.dark, P.dark) + H.sleepEyes(262, 284, .62),
  })),
  todo_2: S((k, H, P) => ({
    bg: H.nightSky(),
    subj: H.house(22, 238, 104, 96, P.cream, P.red, P.gold) + H.house(174, 238, 104, 96, P.wall2, P.blue, P.gold)
      + k.D(`<circle cx="74" cy="190" r="60" fill="${P.sun}" opacity=".15"/><circle cx="226" cy="190" r="60" fill="${P.sun}" opacity=".15"/>`) + H.lamp(150, 250),
  })),
  nada_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: H.fridge(140, 236, 92, 196, true) + k.person({ x: 76, y: 236, s: .95, hair: "short", hc: P.hair.brown, top: P.red2, arms: ["hip", "out"], mood: "sad" }),
  })),
  nada_2: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 130, y: 236, s: 1.05, age: "kid", legs: "sit", hair: "kid", top: P.gold, arms: ["hip", "hip"], mood: "angry" })
      + k.person({ x: 254, y: 236, s: .88, hair: "long", hc: P.hair.black, top: P.teal, arms: ["point", "down"], mood: "sad" })
      + k.table(30, 182, 224, 34) + k.plate(130, 180, 100) + H.rice(116, 176, 46, 20) + k.C(150, 170, 9, P.leaf) + k.C(160, 174, 8, P.leafD) + k.food.carrot(140, 178, .4),
  })),
  algo_1: S((k, H, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.L("M196,210 C230,214 232,180 220,170", P.gray, 9) + H.box(86, 236, 112, 84, true) + k.R(88, 152, 108, 12, P.ink, 2)
      + k.D(`<circle cx="128" cy="160" r="6" fill="#fff"/><circle cx="152" cy="160" r="6" fill="#fff"/><circle cx="129" cy="161" r="3" fill="${P.ink}"/><circle cx="153" cy="161" r="3" fill="${P.ink}"/>`)
      + k.person({ x: 256, y: 236, s: .9, age: "kid", hair: "curly", hc: P.hair.red, top: P.purple, arms: ["point", "down"], mood: "wow" }),
  })),
  algo_2: S((k, H, P) => ({
    bg: k.bg.bedroom(),
    subj: k.bed(24, 236, 186, P.purple) + k.R(34, 220, 176, 16, P.ink, 2)
      + k.D(`<ellipse cx="108" cy="228" rx="7" ry="5" fill="${P.gold}"/><ellipse cx="128" cy="228" rx="7" ry="5" fill="${P.gold}"/><circle cx="108" cy="228" r="2.4" fill="${P.ink}"/><circle cx="128" cy="228" r="2.4" fill="${P.ink}"/>`)
      + k.person({ x: 258, y: 236, s: .95, age: "kid", hair: "kid", top: P.blueL, bottom: P.blueL, shoes: P.blueL, arms: ["point", "down"], mood: "wow" }),
  })),
  nadie_1: S((k, H, P) => ({
    bg: k.bg.park(),
    subj: H.bench(40, 242, 120) + k.L("M196,246 L212,112 H268 L284,246", P.red2, 6) + k.line("M228,112 V200 M252,112 V200", P.grayD, 2) + k.R(222, 198, 36, 8, P.wood, 2)
      + k.E(96, 250, 7, 4, P.orange, 30) + k.E(150, 270, 7, 4, P.gold, -20),
  })),
  nadie_2: S((k, H, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.sofa(124, 236, 160, P.lilac) + k.R(16, 174, 84, 10, P.woodL, 3) + k.R(24, 184, 8, 52, P.wood, 2) + k.R(84, 184, 8, 52, P.wood, 2) + H.landline(58, 174, true),
  })),
  alguien_1: S((k, H, P) => ({
    bg: k.bg.living({ frame: false }) + k.plant(140, 236, .7),
    subj: k.door(24, 236, 88, 176, P.woodL) + k.R(36, 74, 64, 60, P.blueL, 3) + k.C(68, 100, 13, P.dark) + k.P("M44,134 Q46,114 68,114 Q90,114 92,134Z", P.dark)
      + k.line("M118,120 q8,6 0,12 M126,114 q12,12 0,24", P.ink, 2.4)
      + k.person({ x: 236, y: 236, s: .95, hair: "long", hc: P.hair.blond, top: P.red2, arms: ["point", "down"], mood: "wow" }),
  })),
  alguien_2: S((k, H, P) => ({
    bg: k.bg.park({ trees: false }),
    subj: k.person({ x: 186, y: 250, s: .85, hair: "short", hc: P.hair.black, top: P.gold, bottom: P.blue, arms: ["front", "down"], mood: "wink" }) + H.bigTree(150, 252, 66, 170)
      + k.person({ x: 50, y: 262, s: .8, age: "kid", hair: "pony", hc: P.hair.red, top: P.teal, arms: ["head", "head"], mood: "sleep" }),
  })),
  cada_1: S((k, H, P) => ({
    bg: k.bg.park({ trees: false }),
    subj: [[60, P.red2, P.red2], [150, P.blue2, P.blue2], [240, P.gold, P.gold]].map(([x, c], i) =>
      k.person({ x, y: 266, s: .92, age: "kid", hair: ["short", "pony", "curly"][i], hc: [P.hair.brown, P.hair.blond, P.hair.black][i], skin: P.skin[i * 2], top: c, bottom: P.dark, arms: ["down", "up"], mood: "laugh" })
      + H.balloon(x + 30, 76, c, 52, x + 30)).join(""),
  })),
  cada_2: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: [[60, P.orange, P.red2], [150, P.gray, P.blue2], [240, P.dark, P.gold]].map(([x, c, b]) => k.cat(x, 238, .78, c) + H.petBowl(x, 280, b)).join(""),
  })),
  otro_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(116, 180, 170, 36) + k.plate(204, 178, 104) + H.cookie(178, 168, 14) + H.cookie(206, 166, 14) + H.cookie(232, 170, 14)
      + k.person({ x: 66, y: 236, s: 1, age: "kid", hair: "kid", hc: P.hair.blond, top: P.red2, bottom: P.blue, arms: ["hold", "point"], mood: "happy" })
      + H.cookie(56, 178, 12),
  })),
  otro_2: S((k, H, P) => ({
    bg: k.bg.bedroom(),
    subj: k.chair(186, 236, P.woodL) + H.shoe(220, 236, P.red2, .7)
      + k.person({ x: 90, y: 236, s: 1, hair: "short", hc: P.hair.brown, top: P.blue2, bottom: P.dark, shoes: P.white, arms: ["down", "point"], mood: "wow" })
      + H.shoe(102, 238, P.red2, .42),
  })),
  varios_1: S((k, H, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.table(30, 176, 240, 40) + k.R(60, 160, 80, 16, P.red2, 3) + k.R(66, 144, 70, 16, P.blue, 3) + k.R(58, 128, 78, 16, P.gold, 3)
      + k.book(160, 176, 34, 60, P.teal) + k.book(198, 176, 28, 52, P.purple)
      + k.P("M234,172 l20,-10 l20,10 l-2,6 l-18,-8 l-18,8Z", P.paper) + k.line("M254,162 v8", P.grayL, 1.4),
  })),
  varios_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + H.goal(196, 218, 96, 56),
    subj: k.person({ x: 50, y: 262, s: .8, age: "kid", legs: "run", top: P.red2, bottom: P.white, arms: ["out", "out"], mood: "laugh" })
      + k.person({ x: 120, y: 250, s: .8, age: "kid", legs: "run", hair: "pony", hc: P.hair.black, top: P.blue2, bottom: P.white, arms: ["out", "up"], mood: "happy" })
      + k.person({ x: 190, y: 268, s: .8, age: "kid", legs: "run", hair: "curly", hc: P.hair.black, skin: P.skin[4], top: P.red2, bottom: P.white, arms: ["up", "out"], mood: "laugh" })
      + k.person({ x: 254, y: 266, s: .8, age: "kid", top: P.gold, bottom: P.dark, arms: ["out", "out"], mood: "wow" }) + k.ball(152, 270, 12, P.white),
  })),
  ninguno_1: S((k, H, P) => ({
    bg: k.bg.street(),
    subj: k.R(36, 120, 30, 76, P.dark, 6) + k.R(47, 196, 8, 44, P.dark, 2) + k.C(51, 136, 9, P.grayD) + k.C(51, 158, 9, P.grayD) + k.C(51, 180, 9, P.leaf)
      + k.line("M120,238 v26 M180,238 v26 M240,238 v26", P.white, 3) + k.bird(210, 256, .8, P.dark),
  })),
  ninguno_2: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(24, 180, 252, 36) + [70, 122, 174, 226].map(x => H.glass(x, 180, 0, 66, 40)).join("") + H.bottle(150, 240, P.teal, true),
  })),
  casi_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(30, 190, 240, 26) + H.jug(78, 190, P.blueL) + H.glass(176, 190, .86, 130, 72) + k.line("M130,60 h92", P.red2, 3) + k.D(`<path d="M134,60 h84" stroke="#fff" stroke-width="1" stroke-dasharray="6 6"/>`),
  })),
  casi_2: S((k, H, P) => ({
    bg: k.bg.living({ frame: false }),
    subj: H.puzzle(36, 74, 4, 3, 30, 6) + k.person({ x: 222, y: 236, s: 1, legs: "sit", hair: "pony", hc: P.hair.brown, top: P.purple, arms: ["down", "out"], mood: "happy" })
      + H.piece(272, 128, 24, P.teal) + k.table(16, 182, 272, 34),
  })),
  la_mitad_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(24, 186, 180, 30) + k.plate(100, 184, 104) + H.halfApple(100, 160, .7)
      + k.person({ x: 240, y: 236, s: 1, age: "kid", hair: "long", hc: P.hair.black, top: P.gold, bottom: P.blue, arms: ["down", "hold"], mood: "eat" }) + H.halfApple(256, 176, .42),
  })),
  la_mitad_2: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 40, y: 236, s: .9, legs: "sit", top: P.red2, arms: ["down", "point"], mood: "happy" })
      + k.person({ x: 260, y: 236, s: .9, legs: "sit", hair: "long", hc: P.hair.red, top: P.teal, mood: "laugh" })
      + k.table(10, 180, 280, 36) + [2, 3, 4, 5].map(i => H.slice(124, 168, 52, i)).join("") + [6, 7, 0, 1].map(i => H.slice(124, 168, 52, i, 50, 0)).join(""),
  })),
  el_par_1: S((k, H, P) => ({
    bg: k.bg.store() + H.counter(206),
    subj: k.R(40, 166, 120, 40, P.orange, 3) + k.R(34, 154, 132, 16, P.orange, 4) + k.line("M40,186 h120", P.redD, 2)
      + H.shoe(198, 196, P.blue2, 1) + H.shoe(232, 206, P.blue2, 1),
  })),
  el_par_2: S((k, H, P) => ({
    bg: k.bg.outdoor({ trees: false }) + k.tree(26, 220, .9) + k.R(278, 80, 6, 160, P.grayD, 2) + H.basket(76, 262, 100),
    subj: k.line("M30,90 Q150,112 280,88", P.grayD, 2) + H.sock(112, 100, P.red2, 1) + H.sock(168, 102, P.red2, 1) + H.peg(118, 100) + H.peg(174, 102)
      + k.R(220, 96, 48, 70, P.blue2, 4) + H.peg(244, 96),
  })),
  la_docena_1: S((k, H, P) => ({
    bg: k.bg.store() + H.counter(214),
    subj: k.R(34, 66, 232, 46, P.gray, 6) + k.R(30, 108, 240, 100, P.grayL, 8)
      + H.range(12).map(i => { const x = 58 + (i % 6) * 37, y = 140 + Math.floor(i / 6) * 40; return k.D(`<circle cx="${x}" cy="${y + 6}" r="15" fill="${P.gray}"/>`) + k.E(x, y, 13, 16, P.tan); }).join(""),
  })),
  la_docena_2: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.table(20, 196, 260, 20) + H.tray(36, 84, 228, 110) + H.range(12).map(i => H.cookie(72 + (i % 4) * 52, 108 + Math.floor(i / 4) * 32, 13)).join("")
      + k.E(266, 112, 16, 26, P.red2, 20),
  })),
  el_numero_1: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.plant(274, 236, .6),
    subj: H.easelBoard(26, 46, 160, 116, "7", 84)
      + k.person({ x: 222, y: 236, s: 1, age: "kid", hair: "kid", top: P.red2, bottom: P.blue, arms: ["up", "down"], mood: "happy" }) + k.R(176, 112, 12, 6, P.white, 2),
  })),
  el_numero_2: S((k, H, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.R(30, 214, 150, 10, P.woodL, 3) + k.R(44, 224, 10, 12, P.wood, 2) + k.R(156, 224, 10, 12, P.wood, 2) + H.phone(106, 120, 118, 196) + k.text(106, 60, "612 345 678", 16, P.ink, 900)
      + H.range(12).map(i => k.C(74 + (i % 3) * 32, 90 + Math.floor(i / 3) * 32, 12, P.white) + k.text(74 + (i % 3) * 32, 96 + Math.floor(i / 3) * 32, "123456789*0#"[i], 14, P.blue, 800)).join("")
      + k.person({ x: 236, y: 236, s: .95, hair: "long", hc: P.hair.brown, skin: P.skin[2], top: P.teal, arms: ["point", "down"], mood: "laugh" }),
  })),
  el_kilo_1: S((k, H, P) => ({
    bg: k.bg.store() + H.awning() + H.counter(190) + H.crate(18, 190, 76, 30) + H.tomato(34, 154, 11) + H.tomato(56, 152, 11) + H.tomato(78, 156, 11),
    subj: H.marketScale(170, 190, "1 kg") + [[146, 116], [170, 114], [194, 116], [158, 96], [182, 96]].map(([x, y]) => H.tomato(x, y, 14)).join(""),
  })),
  el_kilo_2: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wallBlue, floor: P.tile, window: false }) + k.R(-10, 160, 96, 64, P.white, 14) + k.R(-14, 154, 104, 12, P.cloud, 6) + k.R(10, 222, 10, 14, P.grayD, 2) + k.R(62, 222, 10, 14, P.grayD, 2) + k.L("M74,154 v-22 h-14", P.gray, 6)
      + k.R(232, 100, 60, 6, P.gray, 3) + k.R(244, 104, 38, 70, P.pink, 4) + k.plant(270, 236, .6),
    subj: k.cat(162, 222, 1.15, P.gray) + H.scale(162, 244, "5 kg", 150),
  })),
  // ---------- verbs ----------
  contar_1: S((k, H, P) => {
    const hx = 178, hy = 154, s = .62;
    return {
      bg: k.bg.classroom(),
      subj: k.person({ x: 140, y: 270, s: 1.05, age: "kid", hair: "kid", hc: P.hair.black, top: P.gold, bottom: P.blue, arms: ["down", "up"], mood: "happy" })
        + H.hand(hx, hy, s, 3, P.skin[0], P.gold)
        + [[-34, -84], [-4, -100], [26, -84]].map(([dx, dy], i) => k.C(hx + dx, hy + dy, 12, P.white) + k.text(hx + dx, hy + dy + 6, String(i + 1), 16, P.red2)).join(""),
    };
  }),
  contar_2: S((k, H, P) => ({
    bg: k.bg.living({ frame: true }),
    subj: k.person({ x: 88, y: 236, s: .95, legs: "sit", hair: "bald", hc: P.hair.gray, glasses: true, beard: true, top: P.brown, arms: ["down", "hold"], mood: "happy" })
      + k.table(20, 184, 260, 32) + H.coinStack(170, 182, 4) + H.coinStack(204, 182, 6) + H.coinStack(238, 182, 3) + H.coin(130, 174, 10) + H.coin(100, 160, 10),
  })),
  sumar_1: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wall3, window: false }) + k.plant(276, 236, .5),
    subj: H.easelBoard(16, 46, 180, 110, "3 + 4 = 7", 34)
      + k.person({ x: 236, y: 236, s: 1, age: "kid", hair: "pony", hc: P.hair.brown, top: P.purple, bottom: P.dark, arms: ["up", "down"], mood: "happy" }) + k.R(190, 112, 12, 6, P.white, 2),
  })),
  sumar_2: S((k, H, P) => ({
    bg: k.bg.room({ wall: P.wallBlue, window: false }),
    subj: H.board(46, 28, 208, 70, "2 + 3 = 5", 38) + k.table(10, 196, 280, 20)
      + [44, 82].map(x => k.food.apple(x, 178, .48)).join("") + k.text(118, 190, "+", 40, P.ink, 900)
      + [156, 194, 232].map(x => k.food.apple(x, 178, .48, P.leaf)).join(""),
  })),
  repartir_1: S((k, H, P) => ({
    bg: k.bg.kitchen(),
    subj: k.person({ x: 150, y: 236, s: 1, hair: "bun", hc: P.hair.brown, top: P.teal, dress: true, arms: ["down", "out"], mood: "happy" })
      + H.slice(212, 142, 26, 1, 0, 0)
      + k.person({ x: 46, y: 236, s: .9, age: "kid", legs: "sit", hair: "kid", top: P.red2, arms: ["down", "down"], mood: "laugh" })
      + k.person({ x: 254, y: 236, s: .9, age: "kid", legs: "sit", hair: "pony", hc: P.hair.black, top: P.gold, arms: ["down", "down"], mood: "happy" })
      + k.table(10, 190, 280, 26) + H.pizza(150, 178, 40, [0, 3]) + k.plate(54, 188, 62) + H.slice(44, 180, 30, 7, 0, 0),
  })),
  repartir_2: S((k, H, P) => ({
    bg: k.bg.classroom(),
    subj: k.person({ x: 58, y: 236, s: .85, age: "kid", legs: "sit", hair: "curly", hc: P.hair.black, top: P.red2, mood: "happy" }) + k.table(14, 192, 92, 24) + k.R(40, 182, 40, 10, P.blue, 2)
      + k.person({ x: 248, y: 236, s: .85, age: "kid", legs: "sit", hair: "pony", hc: P.hair.blond, top: P.gold, arms: ["down", "down"], mood: "laugh" }) + k.table(202, 192, 92, 24)
      + k.person({ x: 150, y: 236, s: 1, hair: "short", hc: P.hair.gray, glasses: true, top: P.blue, bottom: P.dark, arms: ["hold", "out"], mood: "happy" })
      + k.R(136, 150, 44, 10, P.blue, 2) + k.R(138, 140, 42, 10, P.blue, 2) + k.R(134, 130, 46, 10, P.blue, 2) + k.R(204, 132, 34, 26, P.blue, 3),
  })),

};
