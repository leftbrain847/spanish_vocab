// Scenes for the "tecnologia" group: phones, computers, screens and media.
// T(k) builds this group's helpers (devices, screen contents, settings). Every scene is (k) => ({ bg, subj }).
// Devices carry no logos or brand marks.

const T = (k) => {
  const P = k.PAL, S = P.skin, HC = P.hair, h = { P, S, HC };
  h.u = (o) => (o.s || 1) * (o.age === "kid" ? .8 : 1);
  h.hd = (o) => ({ x: o.x, y: o.y - 124 * h.u(o), r: (o.age === "kid" ? 25 : 22) * h.u(o) });
  // person whose arms can be a kit keyword, null, or [X, Y] / [X, Y, [qx, qy]] absolute hand points; o.mid is drawn before custom arms
  h.P = (o) => {
    const u = h.u(o), arms = [], custom = [];
    (o.arms || ["down", "down"]).forEach((a, i) => { if (Array.isArray(a)) custom.push([i, a]); else if (a) arms[i] = a; });
    let g = k.person({ ...o, arms });
    if (o.mid) g += o.mid;
    const skin = o.skin || S[0], top = o.top || P.blue;
    for (const [i, [X, Y, q]] of custom) {
      const sg = i ? 1 : -1, sx = o.x + sg * 21 * u, sy = o.y - 92 * u;
      g += k.L(q ? `M${sx},${sy} Q${q[0]},${q[1]} ${X},${Y}` : `M${sx},${sy} L${X},${Y}`, top, 11 * u) + k.C(X, Y, 6 * u, skin);
    }
    if (o.after) g += o.after;
    return g;
  };

  // ---------- marks ----------
  h.ring = (x, y, s = 1, c = P.red2) => k.line(`M${x - 14 * s},${y - 10 * s} q${-6 * s},${10 * s} 0,${20 * s} M${x + 14 * s},${y - 10 * s} q${6 * s},${10 * s} 0,${20 * s} M${x - 21 * s},${y - 16 * s} q${-9 * s},${16 * s} 0,${32 * s} M${x + 21 * s},${y - 16 * s} q${9 * s},${16 * s} 0,${32 * s}`, c, 2.6);
  h.note = (x, y, s = 1, c = P.purple) => k.C(x, y, 5 * s, c) + k.R(x + 3 * s, y - 22 * s, 3 * s, 22 * s, c, 1) + k.P(`M${x + 6 * s},${y - 22 * s} q${8 * s},${4 * s} ${6 * s},${12 * s} q${-1 * s},${-6 * s} ${-6 * s},${-7 * s}Z`, c);
  h.heart = (x, y, s = 1, c = P.red2) => k.P(`M${x},${y + 10 * s} C${x - 18 * s},${y - 1 * s} ${x - 12 * s},${y - 14 * s} ${x},${y - 5 * s} C${x + 12 * s},${y - 14 * s} ${x + 18 * s},${y - 1 * s} ${x},${y + 10 * s}Z`, c);
  h.badge = (x, y, ok, s = 1) => k.C(x, y, 14 * s, ok ? P.teal : P.red2) + k.line(ok ? `M${x - 6 * s},${y} l${4 * s},${5 * s} l${8 * s},${-10 * s}` : `M${x - 5 * s},${y - 5 * s} l${10 * s},${10 * s} M${x + 5 * s},${y - 5 * s} l${-10 * s},${10 * s}`, P.white, 3.6 * s);
  h.bolt = (x, y, s = 1, c = P.gold) => k.P(`M${x + 3 * s},${y - 14 * s} L${x - 8 * s},${y + 2 * s} h${8 * s} l${-3 * s},${12 * s} L${x + 9 * s},${y - 4 * s} h${-8 * s}Z`, c);
  h.wifi = (x, y, s = 1, c = P.teal) => k.D(`<path d="M${x - 22 * s},${y - 14 * s} a${31 * s},${31 * s} 0 0 1 ${44 * s},0 M${x - 14 * s},${y - 6 * s} a${20 * s},${20 * s} 0 0 1 ${28 * s},0 M${x - 7 * s},${y + 1 * s} a${10 * s},${10 * s} 0 0 1 ${14 * s},0" stroke="${c}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y + 7 * s}" r="${3.4 * s}" fill="${c}"/>`);
  h.nope = (x, y, r = 22) => k.D(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.red2}" stroke-width="5"/><path d="M${x - r * .7},${y - r * .7} L${x + r * .7},${y + r * .7}" stroke="${P.red2}" stroke-width="5" stroke-linecap="round"/>`);
  h.qmark = (x, y, s = 1) => k.C(x, y, 15 * s, P.white) + k.text(x, y + 7 * s, "?", 20 * s, P.blue);
  h.think = (x, y, w, hh, tx, ty, inner = "") => k.C(tx, ty, 4, P.white) + k.C((tx * 2 + x) / 3, (ty * 2 + y + hh / 2) / 3, 7, P.white) + k.E(x, y, w / 2, hh / 2, P.white) + inner;
  h.arrow = (x1, y1, x2, y2, c = P.teal) => { const a = Math.atan2(y2 - y1, x2 - x1), l = 10; return k.D(`<path d="M${x1},${y1} L${x2},${y2}" stroke="${c}" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M${x2 + Math.cos(a) * 6},${y2 + Math.sin(a) * 6} L${x2 - Math.cos(a - .5) * l},${y2 - Math.sin(a - .5) * l} L${x2 - Math.cos(a + .5) * l},${y2 - Math.sin(a + .5) * l}Z" fill="${c}"/>`); };
  h.plane = (x, y, s = 1, c = P.white) => k.P(`M${x - 18 * s},${y} L${x + 20 * s},${y - 14 * s} L${x + 2 * s},${y + 12 * s} L${x - 2 * s},${y + 3 * s}Z`, c) + k.line(`M${x - 2 * s},${y + 3 * s} L${x + 20 * s},${y - 14 * s}`, P.grayL, 1.6);
  h.down = (x, y, s = 1, c = P.teal) => k.C(x, y, 16 * s, c) + k.line(`M${x},${y - 9 * s} v${15 * s} M${x - 6 * s},${y + 1 * s} l${6 * s},${6 * s} l${6 * s},${-6 * s}`, P.white, 3.4 * s);
  h.progress = (x, y, w, f, c = P.teal) => k.R(x, y, w, 8, P.grayL, 4) + k.R(x, y, w * f, 8, c, 4);
  h.battery = (x, y, w, f, c) => k.R(x, y, w, w * .5, P.white, 4) + k.R(x + w, y + w * .15, w * .1, w * .2, P.white, 1) + k.D(`<rect x="${x}" y="${y}" width="${w}" height="${w * .5}" rx="4" fill="none" stroke="${P.ink}" stroke-width="3"/>`) + (f > 0 ? k.R(x + 4, y + 4, (w - 8) * f, w * .5 - 8, c, 2) : "");
  h.lock = (x, y, s = 1, c = P.gold) => k.L(`M${x - 8 * s},${y - 6 * s} v${-8 * s} a${8 * s},${8 * s} 0 0 1 ${16 * s},0 v${8 * s}`, P.grayD, 4 * s) + k.R(x - 12 * s, y - 7 * s, 24 * s, 20 * s, c, 4) + k.D(`<circle cx="${x}" cy="${y + 2 * s}" r="${3 * s}" fill="${P.ink}"/>`);
  h.cable = (d, c = P.dark) => k.L(d, c, 4);

  // ---------- screen contents: (x, y, w, hh) is the visible screen rect ----------
  const D = k.D;
  h.scr = {
    chat: (x, y, w, hh, n = 3) => D([...Array(n)].map((_, i) => { const me = i % 2, bw = w * (.55 + (i % 3) * .08), bx = me ? x + w - bw - w * .07 : x + w * .07, by = y + hh * .1 + i * hh * .28; return `<rect x="${bx}" y="${by}" width="${bw}" height="${hh * .2}" rx="${hh * .08}" fill="${me ? P.teal : P.white}"/><path d="M${bx + bw * .12},${by + hh * .1} h${bw * .7}" stroke="${me ? "#fff9" : P.grayL}" stroke-width="${Math.max(1.6, hh * .04)}" stroke-linecap="round"/>`; }).join("")),
    inbox: (x, y, w, hh, n = 4, hot = -1) => D([...Array(n)].map((_, i) => { const ry = y + hh * .08 + i * (hh * .9 / n), rh = hh * .9 / n - 3, ex = x + w * .08; return `<rect x="${x + 3}" y="${ry}" width="${w - 6}" height="${rh}" rx="2" fill="${i === hot ? P.yellow : P.white}"/><rect x="${ex}" y="${ry + rh * .2}" width="${rh * .9}" height="${rh * .6}" fill="${P.paper}" stroke="${P.red2}" stroke-width="1.4"/><path d="M${ex},${ry + rh * .2} l${rh * .45},${rh * .32} l${rh * .45},${-rh * .32}" stroke="${P.red2}" stroke-width="1.4" fill="none"/><path d="M${ex + rh + 4},${ry + rh * .4} h${w * .45} M${ex + rh + 4},${ry + rh * .7} h${w * .3}" stroke="${P.grayD}" stroke-width="1.6"/>`; }).join("")),
    apps: (x, y, w, hh, hot = -1) => D([...Array(12)].map((_, i) => { const c = i % 3, r = Math.floor(i / 3), s = w * .22, gx = x + w * .08 + c * w * .31, gy = y + hh * .06 + r * hh * .235; return `<rect x="${gx}" y="${gy}" width="${s}" height="${s}" rx="${s * .25}" fill="${[P.gold, P.pink, P.leaf, P.blue2, P.orange, P.purple, P.teal, P.red2, P.lilac, P.tan, P.green, P.blue][i]}" ${i === hot ? `stroke="${P.white}" stroke-width="3"` : ""}/>`; }).join("")),
    photo: (x, y, w, hh, sky = P.sky) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${sky}"/><circle cx="${x + w * .75}" cy="${y + hh * .28}" r="${Math.min(w, hh) * .12}" fill="${P.sun}"/><path d="M${x},${y + hh} L${x + w * .32},${y + hh * .38} L${x + w * .52},${y + hh * .7} L${x + w * .7},${y + hh * .5} L${x + w},${y + hh}Z" fill="${P.leafD}"/><path d="M${x + w * .25},${y + hh * .5} L${x + w * .32},${y + hh * .38} L${x + w * .39},${y + hh * .5}Z" fill="#fff"/>`),
    news: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.blueL}"/><rect x="${x + w * .1}" y="${y + hh * .1}" width="${w * .8}" height="${hh * .12}" fill="${P.red2}"/><rect x="${x + w * .1}" y="${y + hh * .3}" width="${w * .8}" height="${hh * .3}" fill="${P.white}"/><path d="M${x + w * .14},${y + hh * .56} l${w * .2},${-hh * .14} l${w * .14},${hh * .08} l${w * .2},${-hh * .12} l${w * .18},${hh * .18}" stroke="${P.leaf}" stroke-width="2.4" fill="none"/><path d="M${x + w * .1},${y + hh * .72} h${w * .8} M${x + w * .1},${y + hh * .82} h${w * .6} M${x + w * .1},${y + hh * .92} h${w * .7}" stroke="${P.grayD}" stroke-width="2"/>`),
    login: (x, y, w, hh, err = false) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.blueL}"/><rect x="${x + w * .14}" y="${y + hh * .5}" width="${w * .72}" height="${hh * .2}" rx="3" fill="#fff" stroke="${err ? P.red2 : P.blue}" stroke-width="2"/>` + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x + w * (.24 + i * .1)}" cy="${y + hh * .6}" r="${Math.max(2, hh * .04)}" fill="${P.ink}"/>`).join("")) + h.lock(x + w / 2, y + hh * .28, Math.min(w, hh) / 70, err ? P.red2 : P.gold),
    map: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.cream}"/><rect x="${x + w * .55}" y="${y + hh * .08}" width="${w * .35}" height="${hh * .25}" fill="${P.grass}"/><path d="M${x},${y + hh * .45} H${x + w} M${x + w * .35},${y} V${y + hh} M${x},${y + hh * .8} L${x + w},${y + hh * .62}" stroke="#fff" stroke-width="${w * .09}"/><path d="M${x + w * .35},${y + hh * .9} V${y + hh * .45} H${x + w * .72}" stroke="${P.blue2}" stroke-width="3" fill="none" stroke-dasharray="5 4"/>`) + k.P(`M${x + w * .72},${y + hh * .45} l${-8},${-12} a9,9 0 1 1 16,0Z`, P.red2),
    field: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.grass2}"/><path d="M${x + w / 2},${y} V${y + hh}" stroke="#fff" stroke-width="2"/><circle cx="${x + w / 2}" cy="${y + hh / 2}" r="${hh * .2}" stroke="#fff" stroke-width="2" fill="none"/><rect x="${x}" y="${y + hh * .3}" width="${w * .1}" height="${hh * .4}" stroke="#fff" stroke-width="2" fill="none"/><rect x="${x + w * .9}" y="${y + hh * .3}" width="${w * .1}" height="${hh * .4}" stroke="#fff" stroke-width="2" fill="none"/><circle cx="${x + w * .3}" cy="${y + hh * .4}" r="3.4" fill="${P.red2}"/><circle cx="${x + w * .62}" cy="${y + hh * .62}" r="3.4" fill="${P.blue}"/><circle cx="${x + w * .7}" cy="${y + hh * .3}" r="3.4" fill="${P.red2}"/><circle cx="${x + w * .46}" cy="${y + hh * .55}" r="2.6" fill="#fff"/>`),
    game: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.navy}"/><rect x="${x}" y="${y + hh * .78}" width="${w}" height="${hh * .22}" fill="${P.leaf}"/><rect x="${x + w * .2}" y="${y + hh * .52}" width="${w * .12}" height="${hh * .26}" fill="${P.red2}"/><rect x="${x + w * .55}" y="${y + hh * .4}" width="${w * .25}" height="${hh * .1}" fill="${P.orange}"/><circle cx="${x + w * .65}" cy="${y + hh * .25}" r="${hh * .07}" fill="${P.gold}"/><circle cx="${x + w * .82}" cy="${y + hh * .25}" r="${hh * .07}" fill="${P.gold}"/>`),
    work: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><rect x="${x + w * .08}" y="${y + hh * .12}" width="${w * .4}" height="${hh * .6}" fill="${P.blueL}"/>` + [0, 1, 2, 3].map(i => `<rect x="${x + w * (.14 + i * .08)}" y="${y + hh * (.6 - i * .1)}" width="${w * .05}" height="${hh * (.12 + i * .1)}" fill="${[P.teal, P.gold, P.red2, P.blue][i]}"/>`).join("") + `<path d="M${x + w * .56},${y + hh * .2} h${w * .34} M${x + w * .56},${y + hh * .36} h${w * .28} M${x + w * .56},${y + hh * .52} h${w * .34} M${x + w * .08},${y + hh * .86} h${w * .8}" stroke="${P.grayD}" stroke-width="2"/>`),
    recipe: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><rect x="${x + w * .1}" y="${y + hh * .08}" width="${w * .8}" height="${hh * .1}" fill="${P.blue2}"/><rect x="${x + w * .2}" y="${y + hh * .3}" width="${w * .6}" height="${hh * .3}" rx="4" fill="${P.rose}"/><rect x="${x + w * .2}" y="${y + hh * .3}" width="${w * .6}" height="${hh * .08}" rx="3" fill="${P.cream}"/><circle cx="${x + w * .5}" cy="${y + hh * .26}" r="${hh * .04}" fill="${P.red2}"/><path d="M${x + w * .1},${y + hh * .72} h${w * .7} M${x + w * .1},${y + hh * .82} h${w * .5} M${x + w * .1},${y + hh * .92} h${w * .62}" stroke="${P.grayD}" stroke-width="2"/>`),
    ticket: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><rect x="${x + w * .1}" y="${y + hh * .14}" width="${w * .8}" height="${hh * .5}" rx="4" fill="${P.yellow}"/><path d="M${x + w * .62},${y + hh * .14} v${hh * .5}" stroke="${P.brown}" stroke-width="2" stroke-dasharray="3 3"/><rect x="${x + w * .16}" y="${y + hh * .3}" width="${w * .32}" height="${hh * .16}" rx="3" fill="${P.red2}"/><circle cx="${x + w * .22}" cy="${y + hh * .48}" r="2.6" fill="${P.dark}"/><circle cx="${x + w * .42}" cy="${y + hh * .48}" r="2.6" fill="${P.dark}"/><path d="M${x + w * .68},${y + hh * .3} h${w * .16} M${x + w * .68},${y + hh * .42} h${w * .12}" stroke="${P.brown}" stroke-width="2"/><rect x="${x + w * .5}" y="${y + hh * .74}" width="${w * .4}" height="${hh * .16}" rx="4" fill="${P.teal}"/>`),
    film: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.dark}"/><rect x="${x + w * .2}" y="${y + hh * .14}" width="${w * .6}" height="${hh * .42}" fill="${P.purple}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${x + w * (.22 + i * .12)}" y="${y + hh * .06}" width="${w * .06}" height="${hh * .05}" fill="#fff"/><rect x="${x + w * (.22 + i * .12)}" y="${y + hh * .59}" width="${w * .06}" height="${hh * .05}" fill="#fff"/>`).join("") + `<path d="M${x + w * .44},${y + hh * .24} v${hh * .22} l${w * .14},${-hh * .11}Z" fill="#fff"/>`),
    draw: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><path d="M${x + w * .5},${y + hh * .92} V${y + hh * .5}" stroke="${P.leafD}" stroke-width="4"/><ellipse cx="${x + w * .38}" cy="${y + hh * .72}" rx="${w * .1}" ry="${hh * .05}" fill="${P.leaf}"/>` + [0, 1, 2, 3, 4].map(i => { const a = i * 1.2566; return `<circle cx="${x + w * .5 + Math.cos(a) * w * .12}" cy="${y + hh * .36 + Math.sin(a) * w * .12}" r="${w * .09}" fill="${P.pink}"/>`; }).join("") + `<circle cx="${x + w * .5}" cy="${y + hh * .36}" r="${w * .07}" fill="${P.gold}"/><circle cx="${x + w * .84}" cy="${y + hh * .14}" r="${w * .07}" fill="${P.gold}"/>`),
    contact: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><circle cx="${x + w / 2}" cy="${y + hh * .3}" r="${w * .22}" fill="${P.lilac}"/><circle cx="${x + w / 2}" cy="${y + hh * .26}" r="${w * .09}" fill="${S[1]}"/><path d="M${x + w * .34},${y + hh * .44} q${w * .16},${-hh * .14} ${w * .32},0" fill="${P.purple}"/><circle cx="${x + w * .68}" cy="${y + hh * .42}" r="${w * .08}" fill="#3cbf6e" stroke="#fff" stroke-width="2"/><path d="M${x + w * .2},${y + hh * .64} h${w * .6}" stroke="${P.grayD}" stroke-width="3"/><path d="M${x + w * .3},${y + hh * .76} h${w * .4}" stroke="#3cbf6e" stroke-width="3"/>`),
    taxi: (x, y, w, hh) => h.scr.map(x, y, w, hh) + D(`<rect x="${x + w * .12}" y="${y + hh * .52}" width="${w * .2}" height="${hh * .1}" rx="2" fill="${P.gold}"/><rect x="${x + w * .1}" y="${y + hh * .82}" width="${w * .8}" height="${hh * .12}" rx="4" fill="${P.ink}"/>`),
    off: (x, y, w, hh) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.ink}"/>`),
    blank: (x, y, w, hh, c = P.blueL) => D(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/>`),
  };
  const fill = (kind, x, y, w, hh, arg) => typeof kind === "function" ? kind(x, y, w, hh) : (h.scr[kind] || h.scr.blank)(x, y, w, hh, arg);
  h.fill = fill;

  // ---------- devices ----------
  // smartphone centred at (x, y): body, screen, speaker slot, home bar
  h.phone = (x, y, w = 50, hh = 90, kind = "apps", rot = 0, c = P.dark, arg) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - w / 2, y - hh / 2, w, hh, c, w * .18)
    + k.flat(`<rect x="${x - w * .42}" y="${y - hh * .4}" width="${w * .84}" height="${hh * .78}" rx="3" fill="${P.blueL}"/>`)
    + fill(kind, x - w * .42, y - hh * .4, w * .84, hh * .78, arg)
    + k.D(`<rect x="${x - w * .14}" y="${y - hh * .46}" width="${w * .28}" height="${Math.max(2, hh * .025)}" rx="1" fill="${P.grayD}"/><rect x="${x - w * .16}" y="${y + hh * .42}" width="${w * .32}" height="${Math.max(2, hh * .025)}" rx="1" fill="${P.grayL}"/>`));
  h.tablet = (x, y, w = 110, hh = 80, kind = "photo", rot = 0, arg) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - w / 2, y - hh / 2, w, hh, P.dark, 9)
    + fill(kind, x - w / 2 + 8, y - hh / 2 + 7, w - 16, hh - 14, arg) + k.D(`<circle cx="${x + w / 2 - 4}" cy="${y}" r="1.8" fill="${P.grayD}"/>`));
  // laptop standing on surface y, centred at x
  h.laptop = (x, y, w = 110, kind = "work", arg) => { const hh = w * .62; return k.R(x - w / 2, y - hh - 2, w, hh, P.grayD, 6) + fill(kind, x - w / 2 + 6, y - hh + 4, w - 12, hh - 12, arg) + k.P(`M${x - w / 2 - 10},${y - 4} H${x + w / 2 + 10} L${x + w / 2 + 2},${y + 6} H${x - w / 2 - 2}Z`, P.gray) + k.D(`<rect x="${x - w * .12}" y="${y - 3}" width="${w * .24}" height="3" rx="1" fill="${P.grayD}"/>`); };
  // desktop monitor standing on surface y
  h.monitor = (x, y, w = 110, hh = 72, kind = "work", arg) => k.R(x - 24, y - 4, 48, 6, P.dark, 2) + k.R(x - 6, y - 22, 12, 20, P.dark, 2) + k.R(x - w / 2, y - hh - 20, w, hh, P.dark, 5) + fill(kind, x - w / 2 + 6, y - hh - 14, w - 12, hh - 12, arg);
  h.keyboard = (x, y, w = 90, hh = 14, c = P.grayL) => k.R(x - w / 2, y - hh, w, hh, c, 3) + k.D([...Array(3)].map((_, r) => [...Array(Math.floor(w / 9))].map((_, i) => `<rect x="${x - w / 2 + 4 + i * 9}" y="${y - hh + 2 + r * (hh - 3) / 3}" width="7" height="${(hh - 3) / 3 - 1.4}" rx="1" fill="${P.white}"/>`).join("")).join("") + `<rect x="${x - w * .25}" y="${y - (hh - 3) / 3 - 1.2}" width="${w * .5}" height="${(hh - 3) / 3 - 1.4}" rx="1" fill="${P.white}"/>`);
  h.mouse = (x, y) => k.E(x, y - 6, 8, 6, P.grayL) + k.line(`M${x},${y - 12} v6`, P.gray, 1.4);
  // big keyboard seen from the front, for close-ups (top edge y)
  h.bigKeys = (x, y, w = 240, hh = 70) => k.R(x - w / 2, y, w, hh, P.grayD, 8) + k.D([...Array(4)].map((_, r) => { const n = 12, kw = (w - 20) / n; return [...Array(n)].map((_, i) => `<rect x="${x - w / 2 + 10 + i * kw + (r % 2) * 4}" y="${y + 8 + r * (hh - 14) / 4}" width="${kw - 4}" height="${(hh - 14) / 4 - 3}" rx="2" fill="${P.grayL}"/>`).join(""); }).join("") + `<rect x="${x - w * .2}" y="${y + hh - 12}" width="${w * .4}" height="8" rx="2" fill="${P.white}"/>`);
  // television on stand feet, base y
  h.tv = (x, y, w = 140, hh = 86, kind = "photo", legs = true, arg) => (legs ? k.R(x - w * .36, y - 10, 8, 12, P.dark, 2) + k.R(x + w * .36 - 8, y - 10, 8, 12, P.dark, 2) : "") + k.R(x - w / 2, y - hh - 8, w, hh, P.dark, 6) + fill(kind, x - w / 2 + 6, y - hh - 2, w - 12, hh - 14, arg) + k.D(`<circle cx="${x + w / 2 - 10}" cy="${y - 14}" r="2" fill="${P.red2}"/>`);
  // retro radio standing on y
  h.radio = (x, y, s = 1, c = P.red) => k.L(`M${x + 16 * s},${y - 48 * s} l${22 * s},${-34 * s}`, P.grayD, 3 * s) + k.R(x - 40 * s, y - 50 * s, 80 * s, 50 * s, c, 10 * s) + k.L(`M${x - 22 * s},${y - 50 * s} q${22 * s},${-22 * s} ${44 * s},0`, P.brownD, 5 * s) + k.C(x - 16 * s, y - 25 * s, 16 * s, P.cream) + k.D(`<circle cx="${x - 16 * s}" cy="${y - 25 * s}" r="${12 * s}" fill="none" stroke="${P.brown}" stroke-width="${1.4 * s}" stroke-dasharray="${2 * s} ${2 * s}"/><circle cx="${x - 16 * s}" cy="${y - 25 * s}" r="${6 * s}" fill="none" stroke="${P.brown}" stroke-width="${1.4 * s}" stroke-dasharray="${2 * s} ${2 * s}"/>`) + k.R(x + 6 * s, y - 40 * s, 28 * s, 12 * s, P.paper, 2) + k.D(`<path d="M${x + 9 * s},${y - 34 * s} h${22 * s}" stroke="${P.grayD}" stroke-width="1" stroke-dasharray="1.5 2.5"/><path d="M${x + 22 * s},${y - 40 * s} v${12 * s}" stroke="${P.red2}" stroke-width="1.6"/>`) + k.C(x + 12 * s, y - 16 * s, 5 * s, P.dark) + k.C(x + 28 * s, y - 16 * s, 5 * s, P.dark);
  // landline phone standing on y (handset in cradle unless lifted)
  h.landline = (x, y, c = P.redD, lifted = false) => k.P(`M${x - 32},${y} l6,-34 h52 l6,34Z`, c) + k.R(x - 18, y - 30, 36, 22, P.paper, 3) + k.D([0, 1, 2].map(r => [0, 1, 2].map(q => `<circle cx="${x - 10 + q * 10}" cy="${y - 25 + r * 7}" r="2.4" fill="${P.ink}"/>`).join("")).join("")) + (lifted ? "" : k.R(x - 36, y - 46, 72, 12, c, 6) + k.R(x - 40, y - 48, 16, 16, c, 6) + k.R(x + 24, y - 48, 16, 16, c, 6));
  h.handset = (x, y, rot = 0, c = P.redD) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - 5, y - 24, 10, 48, c, 5) + k.R(x - 8, y - 30, 16, 14, c, 6) + k.R(x - 8, y + 16, 16, 14, c, 6));
  h.ear = (hd) => h.handset(hd.x + hd.r + 4, hd.y + 6, -18);
  h.headphones = (x, y, s = 1, c = P.red2) => k.L(`M${x - 26 * s},${y} A${27 * s},${30 * s} 0 0 1 ${x + 26 * s},${y}`, P.dark, 6 * s) + k.R(x - 34 * s, y - 8 * s, 16 * s, 26 * s, c, 6 * s) + k.R(x + 18 * s, y - 8 * s, 16 * s, 26 * s, c, 6 * s);
  h.wornPhones = (o, c = P.red2) => { const { x, y, r } = h.hd(o); return k.L(`M${x - r * 1.05},${y} A${r * 1.1},${r * 1.2} 0 0 1 ${x + r * 1.05},${y}`, P.dark, 6) + k.R(x - r * 1.3, y - r * .3, r * .5, r * .8, c, 5) + k.R(x + r * .8, y - r * .3, r * .5, r * .8, c, 5); };
  h.socket = (x, y) => k.R(x - 13, y - 13, 26, 26, P.white, 5) + k.D(`<circle cx="${x - 5}" cy="${y}" r="2.6" fill="${P.ink}"/><circle cx="${x + 5}" cy="${y}" r="2.6" fill="${P.ink}"/>`);
  h.plug = (x, y) => k.R(x - 10, y - 11, 20, 22, P.white, 4) + k.D(`<rect x="${x - 10}" y="${y - 11}" width="20" height="22" rx="4" fill="none" stroke="${P.grayL}" stroke-width="2"/>`);
  h.charger = (x, y, c = P.white) => k.R(x - 12, y - 14, 24, 28, c, 5) + k.D(`<rect x="${x - 12}" y="${y - 14}" width="24" height="28" rx="5" fill="none" stroke="${P.grayL}" stroke-width="2"/><path d="M${x - 5},${y - 14} v-7 M${x + 5},${y - 14} v-7" stroke="${P.gray}" stroke-width="3"/>`);
  h.camera = (x, y, s = 1, c = P.dark, back = false) => k.R(x - 34 * s, y - 40 * s, 68 * s, 44 * s, c, 7 * s) + k.R(x - 24 * s, y - 48 * s, 20 * s, 10 * s, c, 3) + k.R(x + 18 * s, y - 46 * s, 10 * s, 6 * s, P.red2, 2) + (back ? k.R(x - 28 * s, y - 34 * s, 40 * s, 32 * s, P.dark, 2) + fill("photo", x - 26 * s, y - 32 * s, 36 * s, 28 * s) + k.C(x + 22 * s, y - 24 * s, 4 * s, P.grayD) + k.C(x + 22 * s, y - 10 * s, 4 * s, P.grayD) : k.C(x, y - 18 * s, 17 * s, P.grayD) + k.C(x, y - 18 * s, 11 * s, P.ink) + k.D(`<circle cx="${x - 4 * s}" cy="${y - 22 * s}" r="${3 * s}" fill="#fff" opacity=".6"/>`));
  h.watch = (x, y, s = 1, txt = "10:25") => k.R(x - 13 * s, y - 40 * s, 26 * s, 80 * s, P.navy, 6 * s) + k.R(x - 24 * s, y - 22 * s, 48 * s, 44 * s, P.grayD, 9 * s) + k.R(x - 19 * s, y - 17 * s, 38 * s, 34 * s, "#cfe0c4", 4 * s) + k.text(x, y + 7 * s, txt, 15 * s, P.ink, 800) + k.C(x + 26 * s, y - 6 * s, 3 * s, P.gray) + k.C(x + 26 * s, y + 6 * s, 3 * s, P.gray);
  h.news = (x, y, w = 80, hh = 60, rot = 0) => k.g(`rotate(${rot} ${x} ${y})`, k.R(x - w / 2, y - hh / 2, w, hh, P.paper, 2) + k.D(`<rect x="${x - w / 2 + 5}" y="${y - hh / 2 + 5}" width="${w - 10}" height="${hh * .14}" fill="${P.ink}"/><rect x="${x - w / 2 + 5}" y="${y - hh / 2 + hh * .28}" width="${w * .42}" height="${hh * .34}" fill="${P.grayL}"/><path d="M${x + 2},${y - hh * .2} h${w * .38} M${x + 2},${y - hh * .08} h${w * .38} M${x + 2},${y + hh * .04} h${w * .38} M${x - w / 2 + 5},${y + hh * .22} h${w - 10} M${x - w / 2 + 5},${y + hh * .34} h${w - 10}" stroke="${P.grayD}" stroke-width="1.6"/><path d="M${x},${y - hh / 2} v${hh}" stroke="${P.grayL}" stroke-width="1"/>`));
  h.box = (x, y, w = 70, hh = 50) => k.R(x - w / 2, y - hh, w, hh, P.tan, 2) + k.D(`<rect x="${x - 6}" y="${y - hh}" width="12" height="${hh}" fill="${P.yellow}" opacity=".8"/><rect x="${x - w / 2 + 6}" y="${y - hh * .45}" width="${w * .32}" height="${hh * .3}" fill="#fff"/><path d="M${x - w / 2 + 9},${y - hh * .35} h${w * .24} M${x - w / 2 + 9},${y - hh * .25} h${w * .18}" stroke="${P.grayD}" stroke-width="1.4"/>`);
  h.envelope = (x, y, w = 50, hh = 34, c = P.white) => k.R(x - w / 2, y - hh / 2, w, hh, c, 2) + k.line(`M${x - w / 2 + 2},${y - hh / 2 + 2} L${x},${y + 2} L${x + w / 2 - 2},${y - hh / 2 + 2}`, P.red2, 2);

  // ---------- furniture & settings ----------
  h.desk = (x, y, w = 140, c = P.woodL) => k.R(x + 10, y - 66, 10, 66, P.wood, 2) + k.R(x + w - 20, y - 66, 10, 66, P.wood, 2) + k.R(x + w - 52, y - 64, 34, 50, P.woodLL, 3) + k.D(`<rect x="${x + w - 42}" y="${y - 44}" width="14" height="3" rx="1" fill="${P.wood}"/>`) + k.R(x, y - 76, w, 12, c, 3);
  h.nightstand = (x, y, w = 60) => k.R(x, y - 60, w, 60, P.woodL, 4) + k.R(x - 4, y - 64, w + 8, 8, P.woodLL, 3) + k.D(`<path d="M${x + 4},${y - 32} h${w - 8}" stroke="${P.wood}" stroke-width="2"/><circle cx="${x + w / 2}" cy="${y - 44}" r="2.6" fill="${P.wood}"/><circle cx="${x + w / 2}" cy="${y - 16}" r="2.6" fill="${P.wood}"/>`);
  h.counter = (x, y, w, hh = 80, c = P.woodL) => k.R(x, y - hh, w, hh, c, 3) + k.R(x - 6, y - hh - 8, w + 12, 10, P.woodLL, 3) + k.D(`<path d="M${x + 12},${y - hh + 16} V${y - 10} M${x + w - 12},${y - hh + 16} V${y - 10}" stroke="#0002" stroke-width="3"/>`);
  h.mug = (x, y, c = P.red) => k.L(`M${x + 9},${y - 16} q8,0 7,7 q-1,6 -8,5`, c, 4) + k.R(x - 10, y - 20, 20, 20, c, 4);
  h.cafeTable = (x, y, w = 110) => k.E(x, y - 4, 26, 6, P.dark) + k.R(x - 4, y - 74, 8, 70, P.dark, 2) + k.R(x - w / 2, y - 80, w, 8, P.woodLL, 4);
  h.shelf = (x, y, w, rows = 2) => [...Array(rows)].map((_, r) => k.R(x, y + r * 40, w, 6, P.wood, 2) + [...Array(Math.floor(w / 13))].map((_, i) => k.flat(`<rect x="${x + 4 + i * 13}" y="${y + r * 40 - 24 + (i % 3) * 3}" width="10" height="${24 - (i % 3) * 3}" fill="${[P.red2, P.gold, P.teal, P.blue2, P.purple, P.orange][(i + r) % 6]}"/>`)).join("")).join("");
  h.pot = (x, y) => k.P(`M${x - 22},${y - 26} h44 l-4,26 h-36Z`, P.grayD) + k.R(x - 26, y - 30, 52, 6, P.dark, 3) + k.D(`<path d="M${x - 8},${y - 36} q-5,-8 0,-16 M${x + 6},${y - 36} q-5,-8 0,-16" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>`);
  h.stool = (x, y) => k.R(x - 20, y - 70, 40, 10, P.red2, 4) + k.L(`M${x - 14},${y - 62} L${x - 20},${y} M${x + 14},${y - 62} L${x + 20},${y}`, P.dark, 4) + k.L(`M${x - 16},${y - 28} h32`, P.dark, 3);
  h.armchair = (x, y, c = P.green) => k.R(x - 44, y - 110, 88, 80, c, 18) + k.R(x - 56, y - 70, 26, 62, c, 10) + k.R(x + 30, y - 70, 26, 62, c, 10) + k.R(x - 36, y - 50, 72, 30, c, 8) + k.R(x - 40, y - 8, 8, 8, P.wood, 2) + k.R(x + 32, y - 8, 8, 8, P.wood, 2);
  h.rug = (x, y, w) => k.flat(`<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="12" fill="${P.red}" opacity=".7"/>`);
  h.office = () => k.bg.room({ wall: P.wallBlue, wx: 210, wy: 30 }) + h.shelf(16, 70, 110, 2) + k.plant(268, 236, .7);
  h.cafe = () => `<rect width="300" height="300" fill="${P.wall3}"/><rect y="236" width="300" height="64" fill="${P.floor2}"/>` + k.flat(`<rect y="0" width="300" height="20" fill="${P.red2}"/><path d="M0,20 ${[...Array(15)].map((_, i) => `q10,12 20,0`).join(" ")}" fill="${P.red2}"/>`) + k.R(196, 150, 104, 86, P.wood, 3) + k.R(190, 142, 116, 10, P.woodLL, 3) + k.R(210, 60, 80, 54, P.dark, 4) + k.D(`<path d="M220,76 h40 M220,88 h50 M220,100 h34" stroke="#fff" stroke-width="3"/>`) + k.R(220, 118, 26, 24, P.grayD, 4);
  h.busBg = () => `<rect width="300" height="300" fill="${P.grayL}"/>` + [0, 1, 2].map(i => k.window(10 + i * 98, 40, 84, 70, P.sky) + k.D(`<rect x="${16 + i * 98}" y="${86}" width="${72}" height="${18}" fill="${P.grass}"/>`)).join("") + k.flat(`<rect y="20" width="300" height="8" fill="${P.gray}"/><path d="M40,28 v30 M140,28 v30 M240,28 v30" stroke="${P.gold}" stroke-width="5"/>`) + `<rect y="236" width="300" height="64" fill="${P.grayD}"/>`;
  // bus seat facing right, seat top at y-58
  h.busSeat = (x, y, c = P.blue) => k.R(x - 4, y - 132, 18, 96, c, 6) + k.R(x - 4, y - 62, 70, 16, c, 6) + k.R(x + 26, y - 48, 10, 48, P.grayD, 2);
  h.bar = () => `<rect width="300" height="300" fill="${P.wall2}"/>` + k.flat(`<rect y="160" width="300" height="76" fill="${P.wood}"/>`) + k.R(0, 150, 300, 14, P.woodLL, 2) + k.flat(`<rect y="236" width="300" height="64" fill="${P.floor2}"/>`) + [30, 52, 250, 272].map((x, i) => k.R(x - 6, 104, 12, 46, [P.leafD, P.redD, P.gold, P.leafD][i], 4) + k.R(x - 3, 94, 6, 12, [P.leafD, P.redD, P.gold, P.leafD][i], 2)).join("") + k.R(14, 146, 280, 4, P.wood, 1);
  h.carDash = () => `<rect width="300" height="300" fill="${P.sky}"/>` + k.flat(`<path d="M0,150 C80,130 200,160 300,140 V200 H0Z" fill="${P.grass}"/><path d="M120,200 L150,140 L160,140 L200,200Z" fill="${P.gray}"/><path d="M152,150 v6 M154,166 v8 M156,182 v10" stroke="#fff" stroke-width="2"/>`) + k.tree(40, 160, .4) + k.tree(260, 150, .35) + k.flat(`<path d="M0,0 H300 V30 Q150,10 0,30Z" fill="${P.dark}"/><path d="M0,0 V300 H24 L40,40 L0,20Z M300,0 V300 H276 L260,40 L300,20Z" fill="${P.dark}"/>`);
  h.kitchen = (o = {}) => k.bg.kitchen(o) + h.counter(0, 236, 130, 84, P.white) + k.D(`<rect x="10" y="168" width="110" height="60" rx="3" fill="none" stroke="${P.grayL}" stroke-width="2"/><path d="M65,168 V228" stroke="${P.grayL}" stroke-width="2"/>`);
  h.cinemaSeats = (y) => [...Array(7)].map((_, i) => k.R(4 + i * 42, y - 40, 36, 44, P.redD, 10) + k.R(4 + i * 42, y - 4, 36, 12, P.red2, 4)).join("");
  h.chargePost = (x, y) => k.R(x - 18, y - 120, 36, 120, P.teal, 6) + k.R(x - 12, y - 108, 24, 30, P.ink, 3) + k.D(`<rect x="${x - 9}" y="${y - 104}" width="${18 * .7}" height="10" fill="#3cbf6e"/>`) + h.bolt(x, y - 60, .9, P.gold) + k.E(x, y, 26, 5, P.grayD);
  h.postOffice = () => `<rect width="300" height="300" fill="${P.wall}"/><rect y="236" width="300" height="64" fill="${P.tile}"/>` + k.R(0, 150, 300, 86, P.gold, 3) + k.R(-6, 142, 312, 10, P.woodLL, 3) + k.R(170, 30, 110, 70, P.white, 4) + k.D([0, 1, 2, 3, 4, 5].map(i => `<rect x="${178 + (i % 3) * 34}" y="${38 + Math.floor(i / 3) * 30}" width="28" height="24" fill="${P.cream}" stroke="${P.brown}" stroke-width="1.4"/><circle cx="${192 + (i % 3) * 34}" cy="${50 + Math.floor(i / 3) * 30}" r="2" fill="${P.brown}"/>`).join("")) + h.envelope(56, 66, 60, 40, P.paper);
  h.bakery = () => `<rect width="300" height="300" fill="${P.wall}"/><rect y="236" width="300" height="64" fill="${P.tile}"/>` + h.shelfBread(20, 60) + h.shelfBread(20, 110);
  h.shelfBread = (x, y) => k.R(x, y, 260, 8, P.woodL, 2) + [...Array(6)].map((_, i) => k.food.bread(x + 24 + i * 43, y, .4)).join("");
  return h;
};

export default {
  // ---------- el teléfono ----------
  el_telefono_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.kitchen() + h.pot(64, 152) + k.clock(150, 60, 18),
      subj: h.counter(170, 236, 120, 80) + h.landline(230, 148) + h.ring(230, 120, 1.3) + k.L(`M206,140 q-20,30 -4,40`, P.redD, 3),
    };
  },
  el_telefono_2: (k) => {
    const h = T(k), P = k.PAL, o = { x: 140, y: 236, legs: "sit", hair: "bald", hc: P.hair.gray, glasses: true, must: true, top: P.green, bottom: P.brownD, mood: "laugh" }, hd = h.hd(o);
    return {
      bg: k.bg.living({ frame: true }) + k.lamp(272, 236),
      subj: k.sofa(60, 236, 160, P.red) + k.table(218, 186, 60, 30) + h.landline(248, 186, P.redD, true)
        + h.P({ ...o, arms: ["down", [hd.x + hd.r + 10, hd.y + 18]], after: h.ear(hd) })
        + k.L(`M${hd.x + 32},${hd.y + 30} q40,40 76,${186 - 30 - hd.y - 30}`, P.redD, 2.6),
    };
  },
  // ---------- el móvil ----------
  el_movil_1: (k) => {
    const h = T(k), P = k.PAL, o = { x: 110, y: 236, hair: "pony", hc: P.hair.black, skin: P.skin[2], top: P.teal, bottom: P.navy, mood: "happy" };
    return {
      bg: k.bg.street() + k.tree(276, 236, .6),
      subj: h.P({ ...o, arms: ["down", [182, 140]] }) + h.phone(196, 126, 58, 104, "apps", 8),
    };
  },
  el_movil_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.living() + k.lamp(272, 236),
      subj: k.sofa(54, 236, 190, P.blue2) + k.R(80, 160, 44, 30, P.gold, 8) + h.phone(170, 178, 34, 60, "chat", 74),
    };
  },
  // ---------- el ordenador ----------
  el_ordenador_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.office(),
      subj: h.desk(70, 236, 180) + h.monitor(160, 160, 120, 76, "work") + h.keyboard(150, 160, 80) + h.mouse(204, 160) + h.mug(96, 160, P.red2)
        + k.chair(260, 236, P.blue, true) + h.P({ x: 248, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, skin: P.skin[1], top: P.white, bottom: P.navy, glasses: true, arms: [[190, 152], "down"] }),
    };
  },
  el_ordenador_2: (k) => {
    const h = T(k), P = k.PAL, o = { x: 62, y: 236, age: "kid", legs: "sit", hair: "kid", hc: P.hair.blond, top: P.red2, bottom: P.blue, mood: "laugh" };
    return {
      bg: k.bg.bedroom({ wx: 30, wy: 34, frame: false }) + k.bed(196, 236, 110, P.lilac),
      subj: h.desk(40, 236, 160) + h.monitor(128, 160, 110, 72, "game") + h.keyboard(120, 160, 70) + h.mouse(170, 160) + k.ball(180, 220, 14, P.gold)
        + h.P({ ...o, arms: ["down", [96, 156]] }),
    };
  },
  // ---------- internet ----------
  internet_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: true }) + k.lamp(270, 236),
      subj: k.table(60, 170, 120, 46) + h.laptop(120, 170, 100, "blank", P.grayL) + h.wifi(120, 124, 1.1, P.grayD) + h.nope(120, 124, 22)
        + h.P({ x: 214, y: 236, hair: "curly", hc: P.hair.black, skin: P.skin[3], top: P.purple, bottom: P.dark, mood: "sad", arms: ["out", "out"] })
        + k.R(240, 186, 44, 50, P.white, 4) + k.D(`<circle cx="252" cy="200" r="2.4" fill="#3cbf6e"/><circle cx="262" cy="200" r="2.4" fill="${P.red2}"/><circle cx="272" cy="200" r="2.4" fill="${P.red2}"/>`),
    };
  },
  internet_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.kitchen() + k.food.apple(30, 150, .4),
      subj: h.counter(140, 236, 160, 80) + h.tablet(186, 106, 96, 116, "recipe") + k.R(176, 160, 20, 8, P.grayD, 2) + h.wifi(258, 92, .9, P.teal)
        + h.P({ x: 92, y: 236, hair: "bun", hc: P.hair.red, top: P.gold, bottom: P.navy, arms: ["down", [144, 124]] }) + k.R(62, 160, 60, 44, P.white, 4),
    };
  },
  // ---------- el correo ----------
  el_correo_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, frame: true }) + k.plant(272, 236, .7),
      subj: k.table(40, 172, 210, 50) + h.laptop(150, 172, 130, "inbox") + h.mug(80, 172, P.blue2) + k.D(`<path d="M76,146 q-5,-8 0,-16 M84,146 q-5,-8 0,-16" stroke="#fff" stroke-width="2.4" fill="none"/>`)
        + h.envelope(222, 150, 40, 28, P.white),
    };
  },
  el_correo_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.office(),
      subj: h.P({ x: 90, y: 236, hair: "long", hc: P.hair.brown, top: P.navy, bottom: P.dark, mood: "wow", arms: ["down", [150, 150]] })
        + h.phone(170, 136, 70, 124, (x, y, w, hh) => h.scr.inbox(x, y, w, hh, 4, 0), 0)
        + k.C(204, 78, 13, P.red2) + k.text(204, 84, "1", 16, P.white) + h.envelope(242, 112, 44, 30) + k.line(`M220,118 l-10,4 M222,130 l-10,8`, P.teal, 3),
    };
  },
  // ---------- el mensaje ----------
  el_mensaje_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.park(),
      subj: h.P({ x: 90, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.orange, bottom: P.navy, mood: "happy", arms: [[128, 150], [140, 160]] })
        + h.phone(150, 140, 50, 90, "chat", 10) + h.plane(212, 92, 1.1, P.white) + h.arrow(178, 112, 196, 100, P.teal) + h.heart(240, 70, .8),
    };
  },
  el_mensaje_2: (k) => {
    const h = T(k), P = k.PAL, o = { x: 150, y: 236, legs: "sit", hair: "pony", hc: P.hair.brown, top: P.red2, bottom: P.dark, mood: "happy" };
    return {
      bg: h.busBg() + h.busSeat(40, 236, P.blue),
      subj: h.busSeat(130, 236, P.blue) + h.P({ ...o, arms: ["down", [184, 148]] }) + h.phone(200, 132, 54, 96, "chat", 10),
    };
  },
  // ---------- la televisión ----------
  la_television_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, window: false }) + k.frame(124, 40) + k.plant(280, 236, .6) + h.rug(150, 250, 220),
      subj: k.R(4, 196, 92, 40, P.woodL, 4) + h.tv(50, 196, 88, 60, "field") + k.sofa(140, 236, 140, P.teal)
        + h.P({ x: 184, y: 236, legs: "sit", hair: "short", hc: P.hair.brown, top: P.red2, bottom: P.navy, face: "front", mood: "laugh", arms: ["down", "down"] })
        + h.P({ x: 240, y: 236, legs: "sit", age: "kid", hair: "pony", hc: P.hair.brown, top: P.gold, bottom: P.blue, mood: "laugh", arms: ["down", "down"] }),
    };
  },
  la_television_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.bar(),
      subj: k.R(146, 12, 8, 16, P.dark, 2) + h.tv(150, 118, 170, 96, "field", false)
        + h.P({ x: 70, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.blue2, bottom: P.dark, mood: "laugh", arms: ["up", "up"] })
        + h.P({ x: 226, y: 236, hair: "bun", hc: P.hair.blond, top: P.red2, bottom: P.navy, mood: "wow", arms: ["down", "up"] }),
    };
  },
  // ---------- la radio ----------
  la_radio_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.carDash(),
      subj: k.R(0, 200, 300, 100, P.grayD, 0) + k.R(0, 196, 300, 12, P.dark, 4) + h.radio(150, 262, 1.2, P.dark)
        + k.D(`<circle cx="62" cy="240" r="54" fill="none" stroke="${P.ink}" stroke-width="12"/><path d="M14,250 h96 M62,240 v54" stroke="${P.ink}" stroke-width="8"/>`)
        + k.L(`M18,226 A54,54 0 0 1 106,226`, P.ink, 12) + h.note(214, 186, 1, P.gold) + h.note(242, 164, .9, P.gold) + h.note(196, 150, .8, P.gold),
    };
  },
  la_radio_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.kitchen() + h.pot(66, 152),
      subj: h.counter(160, 236, 130, 80) + h.radio(226, 148, 1, P.red) + h.note(186, 92, 1) + h.note(262, 80, .9)
        + h.P({ x: 120, y: 236, hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, bottom: P.dark, mood: "happy", arms: ["hip", [160, 140]] }),
    };
  },
  // ---------- la noticia ----------
  la_noticia_1: (k) => {
    const h = T(k), P = k.PAL, anchor = (x, y, w, hh) => k.flat(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${P.blue}"/><rect x="${x}" y="${y + hh * .72}" width="${w}" height="${hh * .16}" fill="${P.red2}"/><path d="M${x + w * .08},${y + hh * .8} h${w * .55}" stroke="#fff" stroke-width="3"/><rect x="${x + w * .66}" y="${y + hh * .1}" width="${w * .26}" height="${hh * .3}" fill="${P.blueL}"/><path d="M${x + w * .7},${y + hh * .34} l${w * .06},${-hh * .12} l${w * .05},${hh * .06} l${w * .06},${-hh * .1}" stroke="${P.leafD}" stroke-width="2" fill="none"/><rect x="${x + w * .16}" y="${y + hh * .5}" width="${w * .42}" height="${hh * .22}" fill="${P.woodL}"/><rect x="${x + w * .28}" y="${y + hh * .3}" width="${w * .18}" height="${hh * .24}" rx="5" fill="${P.navy}"/><circle cx="${x + w * .37}" cy="${y + hh * .24}" r="${hh * .1}" fill="${S0}"/><path d="M${x + w * .3},${y + hh * .2} a${hh * .1},${hh * .1} 0 0 1 ${w * .14},0Z" fill="${P.hair.black}"/>`);
    const S0 = P.skin[1];
    return {
      bg: k.bg.living({ frame: false }) + k.lamp(270, 236),
      subj: k.R(80, 196, 140, 40, P.woodL, 4) + h.tv(150, 196, 150, 96, anchor)
        + h.P({ x: 40, y: 236, hair: "short", hc: P.hair.blond, top: P.green, bottom: P.navy, mood: "wow", arms: ["down", "hold"], face: "front" }),
    };
  },
  la_noticia_2: (k) => {
    const h = T(k), P = k.PAL, o = { x: 124, y: 236, legs: "sit", hair: "short", hc: P.hair.black, skin: P.skin[2], must: true, glasses: true, top: P.blue, bottom: P.dark };
    return {
      bg: k.bg.living({ frame: true }) + k.lamp(272, 236),
      subj: h.armchair(124, 236, P.green) + h.P({ ...o, arms: [[84, 140], [164, 140]] }) + h.news(124, 132, 96, 74) + k.table(196, 196, 60, 30) + h.mug(226, 196, P.white),
    };
  },
  // ---------- la pantalla ----------
  la_pantalla_1: (k) => {
    const h = T(k), P = k.PAL, cracked = (x, y, w, hh) => h.scr.apps(x, y, w, hh) + k.D(`<path d="M${x + w * .6},${y + hh * .3} l${-w * .3},${-hh * .3} M${x + w * .6},${y + hh * .3} l${w * .4},${-hh * .1} M${x + w * .6},${y + hh * .3} l${-w * .5},${hh * .3} M${x + w * .6},${y + hh * .3} l${w * .2},${hh * .7} M${x + w * .6},${y + hh * .3} l${w * .4},${hh * .25} M${x + w * .35},${y + hh * .45} l${-w * .35},${hh * .2} M${x + w * .7},${y + hh * .65} l${-w * .4},${hh * .35}" stroke="#fff" stroke-width="2.4" fill="none"/><circle cx="${x + w * .6}" cy="${y + hh * .3}" r="5" fill="#fff" opacity=".8"/>`);
    return {
      bg: k.bg.room({ wall: P.wall3 }) + k.plant(30, 236, .7),
      subj: h.P({ x: 96, y: 236, hair: "pony", hc: P.hair.red, top: P.teal, bottom: P.navy, mood: "sad", arms: ["down", [150, 150]] })
        + h.phone(176, 132, 70, 124, cracked, 6) + k.D(`<path d="M150,230 l6,-6 M168,232 l2,-8 M186,230 l-4,-7" stroke="${P.ink}" stroke-width="2"/>`),
    };
  },
  la_pantalla_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: `<rect width="300" height="300" fill="#2a2433"/>` + k.flat(`<path d="M0,0 L40,20 V230 L0,250Z M300,0 L260,20 V230 L300,250Z" fill="${P.redD}"/><path d="M150,300 L130,40 h40Z" fill="#fff" opacity=".05"/>`),
      subj: k.R(30, 24, 240, 140, P.white, 4) + h.scr.photo(36, 30, 228, 128, P.sky) + h.cinemaSeats(246)
        + [60, 144, 228].map((x, i) => k.head({ x, y: 196, r: 18, skin: P.skin[i + 1], hair: ["short", "bun", "curly"][i], hc: [P.hair.black, P.hair.brown, P.hair.black][i], face: "back" })).join(""),
    };
  },
  // ---------- la aplicación ----------
  la_aplicacion_1: (k) => {
    const h = T(k), P = k.PAL, app = (x, y, w, hh) => k.flat(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff"/><rect x="${x}" y="${y}" width="${w}" height="${hh * .3}" fill="${P.red2}"/><rect x="${x}" y="${y + hh * .1}" width="${w}" height="${hh * .1}" fill="${P.gold}"/><rect x="${x + w * .1}" y="${y + hh * .38}" width="${w * .8}" height="${hh * .12}" rx="4" fill="${P.blueL}"/><rect x="${x + w * .1}" y="${y + hh * .56}" width="${w * .8}" height="${hh * .12}" rx="4" fill="${P.teal}"/><rect x="${x + w * .1}" y="${y + hh * .74}" width="${w * .8}" height="${hh * .12}" rx="4" fill="${P.blueL}"/>`) + k.text(x + w / 2, y + hh * .48, "hola", w * .2, P.ink) + k.text(x + w / 2, y + hh * .66, "gracias", w * .18, "#fff");
    return {
      bg: k.bg.room({ wall: P.wallGreen, frame: true }) + k.plant(272, 236, .7) + h.shelf(190, 150, 90, 1),
      subj: k.table(20, 186, 110, 50) + k.book(38, 186, 36, 30, P.red2) + h.mug(100, 186, P.teal)
        + h.P({ x: 200, y: 236, hair: "long", hc: P.hair.blond, top: P.blue, bottom: P.dark, mood: "happy", arms: [[150, 140], "down"] })
        + h.phone(136, 116, 74, 132, app, -4),
    };
  },
  la_aplicacion_2: (k) => {
    const h = T(k), P = k.PAL, taxi = k.car(240, 236, P.gold, .8) + k.R(226, 172, 26, 10, P.white, 3);
    return {
      bg: k.bg.street(),
      subj: taxi + h.P({ x: 86, y: 236, hair: "short", hc: P.hair.brown, skin: P.skin[1], top: P.navy, bottom: P.dark, mood: "happy", arms: ["down", [130, 150]] })
        + h.phone(146, 126, 62, 110, "taxi", 6),
    };
  },
  // ---------- la contraseña ----------
  la_contrasena_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.office(),
      subj: h.desk(40, 236, 220) + h.laptop(150, 160, 150, "login")
        + h.P({ x: 150, y: 300, s: 1, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.orange, bottom: P.dark, face: "back", arms: [[124, 158], [176, 158]] }),
    };
  },
  la_contrasena_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, frame: true }) + k.plant(30, 236, .7),
      subj: h.P({ x: 112, y: 236, hair: "curly", hc: P.hair.brown, top: P.purple, bottom: P.navy, mood: "sad", arms: ["head", [158, 150]] })
        + h.phone(178, 134, 62, 112, (x, y, w, hh) => h.scr.login(x, y, w, hh, true), 6) + h.badge(206, 76, false, 1)
        + h.think(90, 48, 92, 56, 108, 96, h.lock(74, 52, 1.2) + h.qmark(110, 46, .8)),
    };
  },
  // ---------- el portátil ----------
  el_portatil_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.cafe(),
      subj: h.cafeTable(110, 236, 130) + h.laptop(104, 156, 100, "work") + h.mug(160, 156, P.white) + k.D(`<path d="M156,132 q-5,-8 0,-16 M164,132 q-5,-8 0,-16" stroke="#fff" stroke-width="2.4" fill="none"/>`)
        + k.chair(210, 236, P.teal, true) + h.P({ x: 196, y: 236, legs: "sit", hair: "bun", hc: P.hair.black, skin: P.skin[3], top: P.gold, bottom: P.navy, mood: "happy", arms: [[150, 150], "down"] }),
    };
  },
  el_portatil_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ frame: true }) + h.nightstand(232, 236) + h.mug(256, 172, P.red),
      subj: k.bed(20, 236, 200, P.blue2) + h.laptop(140, 156, 100, "film"),
    };
  },
  // ---------- la tableta ----------
  la_tableta_1: (k) => {
    const h = T(k), P = k.PAL, o = { x: 90, y: 236, age: "kid", legs: "sit", hair: "pony", hc: P.hair.black, skin: P.skin[2], top: P.pink, bottom: P.blue, mood: "laugh" };
    return {
      bg: k.bg.room({ wall: P.wallBlue, frame: true }) + k.plant(276, 236, .6),
      subj: k.chair(56, 236, P.gold) + k.table(110, 180, 150, 40) + h.tablet(186, 150, 112, 82, "draw", -6)
        + h.P({ ...o, arms: ["down", [160, 150]] }) + k.L(`M160,150 l18,-20`, P.grayD, 4),
    };
  },
  la_tableta_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: true }) + k.lamp(272, 236),
      subj: k.sofa(50, 236, 200, P.red)
        + h.P({ x: 104, y: 236, legs: "sit", hair: "bald", hc: P.hair.white, glasses: true, beard: true, top: P.blue, bottom: P.dark, mood: "laugh", arms: ["down", [134, 150]] })
        + h.P({ x: 196, y: 236, legs: "sit", hair: "bun", hc: P.hair.gray, glasses: true, top: P.purple, bottom: P.navy, mood: "happy", arms: [[166, 150], "down"] })
        + h.tablet(150, 140, 96, 70, "photo"),
    };
  },
  // ---------- el cargador ----------
  el_cargador_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.bedroom({ wx: 30, frame: false }) + k.bed(200, 236, 110, P.purple),
      subj: h.socket(84, 140) + h.charger(84, 140) + h.nightstand(60, 236, 90) + h.phone(120, 166, 28, 50, (x, y, w, hh) => h.scr.blank(x, y, w, hh) + h.bolt(x + w / 2, y + hh / 2, .8, P.gold), 80)
        + h.cable(`M84,154 q0,20 20,18 q10,0 14,-8`),
    };
  },
  el_cargador_2: (k) => {
    const h = T(k), P = k.PAL, low = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.white) + h.battery(x + w * .15, y + hh * .35, w * .6, .08, P.red2);
    return {
      bg: h.office(),
      subj: h.P({ x: 74, y: 236, hair: "short", hc: P.hair.brown, top: P.red2, bottom: P.navy, mood: "sad", arms: ["down", [112, 150]] }) + h.phone(122, 132, 44, 80, low, 6)
        + h.P({ x: 226, y: 236, hair: "pony", hc: P.hair.black, skin: P.skin[3], top: P.teal, bottom: P.dark, mood: "happy", arms: [[180, 150], "down"] }) + h.charger(176, 158) + h.cable(`M176,172 q-6,22 10,30 q16,6 20,-10`) + h.qmark(100, 64, 1),
    };
  },
  // ---------- la batería ----------
  la_bateria_1: (k) => {
    const h = T(k), P = k.PAL, low = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.white) + h.battery(x + w * .14, y + hh * .36, w * .64, 0, P.red2) + k.D(`<path d="M${x + w * .2},${y + hh * .48} l${w * .5},${hh * .1}" stroke="${P.red2}" stroke-width="4"/>`) + k.text(x + w / 2, y + hh * .75, "0%", w * .22, P.red2);
    return {
      bg: k.bg.street(),
      subj: h.P({ x: 96, y: 236, hair: "bun", hc: P.hair.brown, skin: P.skin[1], top: P.gold, bottom: P.navy, mood: "sad", arms: ["head", [144, 150]] }) + h.phone(176, 128, 74, 132, low, 4),
    };
  },
  la_bateria_2: (k) => {
    const h = T(k), P = k.PAL, full = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.blueL) + h.battery(x + w * .26, y + hh * .2, w * .44, 1, "#3cbf6e") + k.text(x + w / 2, y + hh * .8, "100%", hh * .2, P.ink);
    return {
      bg: k.bg.room({ wall: P.wall3, frame: true }) + k.plant(276, 236, .6),
      subj: k.table(30, 176, 240, 60) + h.laptop(150, 176, 160, full) + h.mug(250, 176, P.blue2),
    };
  },
  // ---------- los auriculares ----------
  los_auriculares_1: (k) => {
    const h = T(k), P = k.PAL, o = { x: 140, y: 236, s: 1.1, hair: "short", hc: P.hair.black, skin: P.skin[3], top: P.orange, bottom: P.navy, mood: "happy", legs: "walk" };
    return {
      bg: k.bg.park(),
      subj: h.P({ ...o, arms: ["down", [168, 150]] }) + h.wornPhones(o, P.red2) + h.phone(172, 146, 24, 42, "blank", 0) + h.cable(`M${o.x - 26},${h.hd(o).y + 16} q-4,40 34,46 q20,6 38,-26`)
        + h.note(206, 80, 1, P.purple) + h.note(230, 110, .8, P.purple) + h.note(80, 90, .9, P.purple),
    };
  },
  los_auriculares_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.office(),
      subj: h.desk(30, 236, 240) + h.monitor(110, 160, 110, 70, "work") + h.keyboard(110, 160, 80) + h.headphones(214, 156, 1.3, P.red2),
    };
  },
  // ---------- el teclado ----------
  el_teclado_1: (k) => {
    const h = T(k), P = k.PAL, hand = (x, y, sk) => k.R(x - 18, y - 6, 36, 26, sk, 10) + [-12, -4, 4, 12].map(d => k.R(x + d - 3.5, y + 14, 7, 16, sk, 3.5)).join("") + k.L(`M${x},${y + 4} L${x + (x < 150 ? -40 : 40)},${y + 80}`, P.teal, 24);
    return {
      bg: h.office(),
      subj: h.monitor(150, 150, 170, 100, "work") + h.bigKeys(150, 170, 260, 80) + hand(104, 180, P.skin[1]) + hand(196, 186, P.skin[1])
        + k.D(`<path d="M76,170 l-10,-12 M86,166 l-4,-14 M222,170 l10,-12 M212,166 l4,-14" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>`),
    };
  },
  el_teclado_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.office(),
      subj: h.desk(30, 236, 240) + h.monitor(150, 160, 120, 74, "off") + h.keyboard(150, 160, 120, 16) + k.cat(150, 162, .7, P.orange).replace(/<circle cx="[^"]*" cy="[^"]*" r="[^"]*" fill="#2b2220"\/>/g, "") + k.line(`M141,118 q4,3 8,0 M153,118 q4,3 8,0`, P.ink, 2) + k.text(196, 80, "z z", 18, P.blue, 800),
    };
  },
  // ---------- enviar ----------
  enviar_1: (k) => {
    const h = T(k), P = k.PAL, photoS = (x, y, w, hh) => h.scr.chat(x, y, w, hh, 1) + h.scr.photo(x + w * .3, y + hh * .4, w * .62, hh * .4);
    return {
      bg: k.bg.outdoor(),
      subj: h.P({ x: 64, y: 236, hair: "long", hc: P.hair.brown, top: P.red2, bottom: P.navy, arms: ["down", [92, 150]] }) + h.phone(100, 132, 50, 90, photoS, 0)
        + h.arrow(128, 110, 178, 90) + h.plane(152, 86, 1)
        + h.P({ x: 236, y: 236, hair: "short", hc: P.hair.brown, top: P.blue2, bottom: P.dark, mood: "laugh", arms: [[204, 150], "down"] }) + h.phone(200, 132, 50, 90, (x, y, w, hh) => h.scr.photo(x, y + hh * .2, w, hh * .5), 0),
    };
  },
  enviar_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: h.postOffice(),
      subj: h.box(150, 150, 80, 56)
        + h.P({ x: 60, y: 236, hair: "pony", hc: P.hair.black, skin: P.skin[2], top: P.teal, bottom: P.navy, mood: "happy", arms: ["down", [112, 130]] })
        + h.P({ x: 246, y: 236, hair: "short", hc: P.hair.gray, glasses: true, top: P.blue, bottom: P.dark, arms: [[194, 130], "down"] }) + k.R(236, 116, 20, 12, P.gold, 3),
    };
  },
  // ---------- recibir ----------
  recibir_1: (k) => {
    const h = T(k), P = k.PAL, inb = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.white) + k.D(`<rect x="${x + w * .06}" y="${y + hh * .3}" width="${w * .7}" height="${hh * .22}" rx="${hh * .08}" fill="${P.grayL}"/>`) + h.heart(x + w * .38, y + hh * .42, .6) + k.D(`<circle cx="${x + w * .2}" cy="${y + hh * .14}" r="${w * .1}" fill="${P.lilac}"/><path d="M${x + w * .36},${y + hh * .14} h${w * .4}" stroke="${P.grayD}" stroke-width="3"/>`);
    return {
      bg: k.bg.room({ wall: P.wall, frame: true }) + k.plant(276, 236, .7),
      subj: h.P({ x: 100, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[1], top: P.green, bottom: P.navy, mood: "laugh", arms: ["down", [150, 150]] })
        + h.phone(170, 132, 64, 114, inb, 4) + h.ring(172, 132, 2.1, P.teal) + k.C(206, 76, 12, P.red2) + k.text(206, 82, "1", 15, P.white),
    };
  },
  recibir_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall3, window: false }) + k.frame(30, 40) + k.plant(30, 236, .6),
      subj: k.door(166, 236, 110, 190, P.woodL, .25)
        + h.P({ x: 220, y: 236, hair: "short", hc: P.hair.brown, top: P.gold, bottom: P.brownD, hat: "cap", arms: [[184, 160], "down"] })
        + h.box(160, 176, 60, 44)
        + h.P({ x: 100, y: 236, hair: "long", hc: P.hair.red, top: P.purple, bottom: P.navy, mood: "laugh", arms: ["down", [134, 160]] }),
    };
  },
  // ---------- cargar ----------
  cargar_1: (k) => {
    const h = T(k), P = k.PAL, charging = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.navy) + h.battery(x + w * .18, y + hh * .4, w * .54, .55, "#3cbf6e") + h.bolt(x + w * .44, y + hh * .5, .7, P.gold);
    return {
      bg: k.bg.night() + `<rect width="300" height="236" fill="${P.blue}" opacity=".6"/>` + k.window(30, 40, 70, 60, "#26304f") + k.D(`<circle cx="80" cy="60" r="7" fill="#f4f1de"/>`),
      subj: k.bed(150, 236, 150, P.lilac) + k.head({ x: 186, y: 146, r: 16, hair: "short", hc: P.hair.brown, mood: "sleep" }) + k.R(196, 152, 104, 34, P.lilac, 12)
        + h.nightstand(40, 236, 80) + h.phone(80, 160, 34, 60, charging, 0) + h.socket(30, 214) + h.cable(`M84,190 q4,20 -20,22 q-20,0 -34,2`),
    };
  },
  cargar_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.street(),
      subj: h.chargePost(250, 236) + k.car(120, 236, P.teal, 1.2) + h.cable(`M250,170 q-40,10 -50,40 q-6,16 -30,0`) + h.bolt(160, 130, 1.4, P.gold)
        + h.P({ x: 220, y: 236, s: .9, hair: "bun", hc: P.hair.black, skin: P.skin[3], top: P.red2, bottom: P.navy, arms: [[200, 190], "down"] }),
    };
  },
  // ---------- conectar ----------
  conectar_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.living({ frame: false }) + k.lamp(270, 236),
      subj: k.R(110, 196, 180, 40, P.woodL, 4) + h.tv(210, 196, 150, 92, "photo") + k.table(10, 196, 100, 40) + h.laptop(60, 196, 80, "photo")
        + h.cable(`M100,192 q30,10 40,-20 q6,-20 18,-26`, P.dark) + h.arrow(110, 120, 140, 120, P.teal),
    };
  },
  conectar_2: (k) => {
    const h = T(k), P = k.PAL, wifiS = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.white) + h.wifi(x + w / 2, y + hh * .36, .9, P.teal) + k.D(`<rect x="${x + w * .12}" y="${y + hh * .62}" width="${w * .76}" height="${hh * .14}" rx="3" fill="${P.teal}"/>`) + h.badge(x + w * .78, y + hh * .14, true, .6);
    return {
      bg: h.cafe() + k.R(30, 40, 80, 56, P.white, 4) + h.wifi(70, 70, 1, P.teal),
      subj: h.cafeTable(110, 236, 120) + h.mug(80, 156, P.white)
        + h.P({ x: 196, y: 236, legs: "sit", hair: "short", hc: P.hair.blond, top: P.navy, bottom: P.dark, mood: "happy", arms: [[150, 136], "down"] })
        + h.phone(140, 122, 50, 90, wifiS, -6),
    };
  },
  // ---------- descargar ----------
  descargar_1: (k) => {
    const h = T(k), P = k.PAL, dl = (x, y, w, hh) => h.scr.film(x, y, w, hh * .7) + k.flat(`<rect x="${x}" y="${y + hh * .7}" width="${w}" height="${hh * .3}" fill="#fff"/>`) + h.progress(x + w * .1, y + hh * .82, w * .6, .6) + h.down(x + w * .84, y + hh * .85, .5);
    return {
      bg: k.bg.living({ frame: true }),
      subj: k.sofa(40, 236, 220, P.blue2) + h.P({ x: 100, y: 236, legs: "sit", age: "kid", hair: "kid", hc: P.hair.brown, skin: P.skin[2], top: P.gold, bottom: P.navy, mood: "happy", arms: ["down", [150, 160]] })
        + h.tablet(190, 132, 120, 90, dl, 0) + h.down(190, 58, 1.2),
    };
  },
  descargar_2: (k) => {
    const h = T(k), P = k.PAL, gal = (x, y, w, hh) => h.scr.blank(x, y, w, hh, P.white) + [0, 1, 2, 3, 4, 5].map(i => h.scr.photo(x + 6 + (i % 3) * (w - 6) / 3, y + 6 + Math.floor(i / 3) * (hh * .45), (w - 6) / 3 - 6, hh * .4, [P.sky, P.blueL, P.sun][i % 3])).join("");
    return {
      bg: h.office(),
      subj: h.desk(20, 236, 260) + h.laptop(190, 160, 120, gal) + h.camera(70, 160, 1, P.dark) + h.cable(`M100,150 q30,-4 40,12`) + h.down(190, 52, 1.1),
    };
  },
  // ---------- digital ----------
  digital_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.halo(P.blueL, P.cloud, P.wallBlue),
      subj: k.R(40, 120, 240, 62, P.skin[1], 30) + h.watch(150, 151, 2.2, "10:25"),
    };
  },
  digital_2: (k) => {
    const h = T(k), P = k.PAL, o = { x: 120, y: 236, hair: "bald", hc: P.hair.white, beard: true, glasses: true, top: P.brown, bottom: P.dark, mood: "laugh" };
    return {
      bg: k.bg.park(),
      subj: h.P({ ...o, arms: [[160, 140], [196, 140]] }) + h.camera(180, 160, 1.3, P.dark, true),
    };
  },
  // ---------- en línea ----------
  en_linea_1: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wallGreen, frame: true }) + k.plant(30, 236, .6),
      subj: h.P({ x: 220, y: 236, hair: "short", hc: P.hair.black, skin: P.skin[2], top: P.red2, bottom: P.navy, mood: "happy", arms: [[176, 150], "down"] })
        + h.phone(150, 126, 76, 136, "contact", -4) + k.text(150, 172, "en línea", 13, "#2e9a57"),
    };
  },
  en_linea_2: (k) => {
    const h = T(k), P = k.PAL;
    return {
      bg: k.bg.room({ wall: P.wall, frame: true }),
      subj: k.table(20, 176, 260, 60) + h.laptop(150, 176, 150, "ticket")
        + h.wifi(256, 86, 1, P.teal) + k.food.apple(50, 162, .4) + h.mug(250, 176, P.blue2),
    };
  },
  // ---------- ¿diga? ----------
  diga_1: (k) => {
    const h = T(k), P = k.PAL, o = { x: 120, y: 236, hair: "long", hc: P.hair.brown, top: P.teal, bottom: P.navy, mood: "happy" }, hd = h.hd(o);
    return {
      bg: k.bg.living({ frame: true }) + k.lamp(272, 236),
      subj: k.table(170, 186, 80, 50) + h.landline(214, 186, P.redD, true)
        + h.P({ ...o, arms: ["down", [hd.x + hd.r + 10, hd.y + 18]], after: h.ear(hd) }) + h.ring(hd.x + 46, hd.y - 34, .8, P.red2)
        + k.L(`M${hd.x + 32},${hd.y + 30} q50,30 64,${186 - hd.y - 60}`, P.redD, 2.6) + h.qmark(84, 58, 1.2) + h.qmark(170, 44, .9),
    };
  },
  diga_2: (k) => {
    const h = T(k), P = k.PAL, o = { x: 150, y: 236, hair: "short", hc: P.hair.black, must: true, top: P.white, bottom: P.dark, mood: "laugh" }, hd = h.hd(o);
    return {
      bg: h.bakery(),
      subj: h.P({ ...o, arms: ["down", [hd.x + hd.r + 10, hd.y + 18]], after: h.ear(hd) }) + k.R(hd.x - 18, hd.y - 44, 36, 24, P.white, 8) + k.R(hd.x - 21, hd.y - 26, 42, 8, P.white, 3)
        + h.counter(20, 236, 260, 70, P.woodL) + k.food.bread(80, 160, .7) + h.landline(220, 166, P.redD, true) + h.ring(hd.x + 46, hd.y - 34, .8),
    };
  },
};
