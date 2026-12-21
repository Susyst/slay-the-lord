// The overworld in the Game Boy Advance manner: flat bright ground, plump trees in rows, rounded
// terrain edges with a drawn lip, clean buildings. No noise, no dithering: every texture here is a small
// repeating pattern, and every curve comes from rounding the tile grid.

// ---------------------------------------------------------------- palettes
const GP = {
  day: {
    grass: S(["#38683e", "#467c46", "#54904e", "#74aa5c"]), tall: S(["#14362c", "#205036", "#346e40", "#54924a", "#8cba5c"]),
    tree: S(["#0c2426", "#123632", "#1a4a3a", "#286240", "#40804a", "#66a050", "#9cc264"]), slim: S(["#0c2028", "#143038", "#1c4448", "#2a5a54", "#427460", "#68926e", "#9cb48a"]),
    sand: S(["#76603e", "#a08858", "#bea672", "#ccb686", "#dccaa0"]), dirt: S(["#443026", "#5e4434", "#785842", "#8e6c50", "#a88664"]),
    rock: S(["#241c20", "#42322e", "#604a40", "#806656", "#a4866c", "#ccb48e"]), water: S(["#1a3e68", "#245684", "#3472a0", "#4e90b4", "#84bccc", "#d4e8ea"]),
    pave: S(["#484a56", "#686a74", "#80828a", "#96989c", "#b2b2b0"]), wall: S(["#26262f", "#42444e", "#5a5c66", "#767880", "#9c9c9e"]),
  },
  hollow: {
    grass: S(["#1c4644", "#24544c", "#2e6454", "#447c62"]), tall: S(["#081e26", "#103430", "#1c4c42", "#34705a", "#68a07c"]),
    tree: S(["#08141e", "#0e222e", "#14323c", "#1e464a", "#305e5a", "#4c7e6e", "#7ca68c"]), slim: S(["#0e0e20", "#1a1a34", "#28284a", "#3a3a62", "#52527c", "#74749a", "#a0a0bc"]),
    sand: S(["#3a3444", "#544c5e", "#6a6072", "#7a7082", "#90869a"]), dirt: S(["#2a222e", "#3e3440", "#524652", "#645664", "#7c6e7c"]),
    rock: S(["#14121e", "#242030", "#383246", "#50485e", "#6e667e", "#9890a4"]), water: S(["#0e2c40", "#143e54", "#1e5468", "#2e6e7c", "#58989c", "#a8d4cc"]),
    pave: S(["#30343e", "#444a54", "#585e68", "#6c727a", "#868c90"]), wall: S(["#1a1c28", "#2e323e", "#424854", "#58606a", "#788084"]),
  },
  shrine: {
    grass: S(["#4a667e", "#58768c", "#688698", "#86a2ae"]), tall: S(["#1c3048", "#2a465e", "#406478", "#648a98", "#a4c0c4"]),
    tree: S(["#101a30", "#182a44", "#223c58", "#34546e", "#547688", "#90acb6", "#dce8ea"]), slim: S(["#121430", "#1e2246", "#2e365c", "#444e74", "#667290", "#9ca8bc", "#e0e8ec"]),
    sand: S(["#565e74", "#727a8e", "#8890a2", "#9aa2b2", "#b8c0ca"]), dirt: S(["#2e3448", "#424a60", "#565e74", "#6a7288", "#8890a2"]),
    rock: S(["#181a2a", "#2a2e42", "#40465c", "#5a6278", "#7e889a", "#bcc8d0"]), water: S(["#142c50", "#20446c", "#305e88", "#4a7ca4", "#88b0c8", "#e4f0f2"]),
    pave: S(["#444a5e", "#5e6678", "#747c8c", "#8a929e", "#a6aeb6"]), wall: S(["#24283a", "#3a4054", "#50586c", "#6a7284", "#8e96a2"]),
  },
};
GP.citadel = { ...GP.shrine, pave: S(["#1c1a24", "#2c2a34", "#3a3742", "#474450", "#5c5864"]), wall: S(["#121018", "#22202a", "#32303a", "#44424c", "#605c66"]) };
GP.cinder = { ...GP.day, grass: S(["#4e5432", "#5c623a", "#6a7044", "#848a56"]), tree: S(["#20140e", "#382318", "#523422", "#704a2c", "#90663a", "#b08850", "#d0ac74"]) };

// ---------------------------------------------------------------- repeating patterns ('0'..'5' index a ramp)
const pat = s => s.trim().split("\n").map(r => r.trim());
const PG = {
  grass: pat(`
2222222222222222
2222212222222222
2222122222221222
2221222222212222
2222222222122222
2222222222222222
2122222222222232
1222222122222322
2222221222222222
2222212222222222
2222222222222222
2222222222222122
2232222222221222
2322222221212222
2222222212222222
2222222122222222`),
  sand: pat(`
2222222222222222
2222222222222222
2222212222222222
2222222222222222
2222222222223322
2222222222222222
2222222222222222
2222222122222222
2222222222222222
2332222222222222
2222222222222222
2222222222222222
2222222222221222
2222222222222222
2222223322222222
2222222222222222`),
  dirt: pat(`
2222222222222222
2223322222222222
2221122222222222
2222222222332222
2222222222112222
2222222222222222
2222222222222222
2222222332222222
2222222112222222
2222222222222222
2222222222222332
2332222222222112
2112222222222222
2222222222222222
2222222233222222
2222222211222222`),
  water: [pat(`
3333333333333333
3344433333333333
4433344333334443
3333333333443334
3333333333333333
3333333333333333
3333334443333333
3333443334433333
3333333333333333
3333333333333333
4433333333333344
3344333333334433
3333333333333333
3333333444333333
3333334333443333
3333333333333333`)],
  pave: pat(`
4444444344444443
4333333143333331
4333333143333331
4333333143333331
4333333143333331
4333333143333331
4333333143333331
3111111131111111
4443444444434444
3331433333314333
3331433333314333
3331433333314333
3331433333314333
3331433333314333
3331433333314333
1111311111113111`),
  wall: pat(`
4444444444444440
4333333333333310
4322222222222210
4322222222222210
4322222222222210
4322222222222210
3111111111111110
0000000000000000
4444444044444444
3333331043333333
2222221043222222
2222221043222222
2222221043222222
2222221043222222
1111111031111111
0000000000000000`),
};
const pg = (p, x, y) => +p[y & 15][x & 15];

// ---------------------------------------------------------------- rounded terrain
// The tile mask, box-blurred. Its half level is the tile outline with the corners rounded off, and near an edge the
// value climbs linearly, so (v - .5) * width reads directly as distance from the edge in pixels.
function field(m, tw, th, test, r) {
  const w = tw * 16, h = th * 16, n = 2 * r + 1, a = new Float32Array(w * h), b = new Float32Array(w * h);
  const at = (x, y) => test(m[Math.max(0, Math.min(th - 1, y >> 4))][Math.max(0, Math.min(tw - 1, x >> 4))]) ? 1 : 0;
  for (let y = 0; y < h; y++) { let s = 0; for (let i = -r; i <= r; i++) s += at(i, y); for (let x = 0; x < w; x++) { a[y * w + x] = s / n; s += at(x + r + 1, y) - at(x - r, y); } }
  const A = (x, y) => a[Math.max(0, Math.min(h - 1, y)) * w + x];
  for (let x = 0; x < w; x++) { let s = 0; for (let i = -r; i <= r; i++) s += A(x, i); for (let y = 0; y < h; y++) { b[y * w + x] = (s / n - 0.5) * n; s += A(x, y + r + 1) - A(x, y - r); } }
  return b;
}

// ---------------------------------------------------------------- trees: tiers of leaf clumps, each lit from the upper left and shading the tier below
function makeTree(w, h, ramp, opt = {}) {
  const s = opt.seed || 3, cx = (w - 1) / 2, lobes = [], k = Math.max(0.62, w / 31), tiers = Math.max(3, Math.round(h / (9 * k))), top = 5 * k, bot = h - 9 * k;
  for (let t = tiers - 1; t >= 0; t--) {                                   // widest tier first, crown last
    const q = t / (tiers - 1), y = top + (bot - top) * q, half = (w / 2 - 4.5 * k) * Math.pow(q, 0.72), n = Math.max(1, Math.round(1 + q * 3)), r = (4.6 + q * 1.9) * k;
    const order = [...Array(n).keys()].sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2));
    for (const i of order) { const u = n > 1 ? i / (n - 1) * 2 - 1 : 0; lobes.push([cx + u * half + (h2(i, t, s) - 0.5) * 2 * k, y - u * u * 2.4 * k + (h2(t, i, s) - 0.5) * 2 * k, r, tiers - t]); }
  }
  const id = new Int16Array(w * h).fill(-1), v = new Float32Array(w * h);
  lobes.forEach(([lx, ly, r], n) => {
    for (let y = Math.floor(ly - r - 2); y <= ly + r + 2; y++) for (let x = Math.floor(lx - r - 2); x <= lx + r + 2; x++) {
      if (x < 0 || y < 0 || x >= w || y >= h - 2) continue;
      const dx = (x - lx) / r, dy = (y - ly) / (r * 0.86), a = Math.atan2(dy, dx), d = Math.hypot(dx, dy);
      if (d > 1 + 0.13 * Math.sin(a * 5 + n * 2.1) + 0.08 * Math.sin(a * 9 + n)) continue;
      const leaf = ((x + (y >> 1) * 2 + n) % 4 === 0 ? 0.55 : 0) - ((x * 3 + y * 5 + n) % 7 < 2 ? 0.55 : 0);
      id[y * w + x] = n; v[y * w + x] = 3.05 - (dx * 0.5 + dy * 1.05) * 1.7 + leaf * (0.5 + d * 0.5) - (y / h) * 0.9 - Math.max(0, (x - cx) / w) * 1.5;
    }
  });
  const px = new Array(w * h).fill(null), I = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? -1 : id[y * w + x];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const n = I(x, y); if (n < 0) continue; let q = v[y * w + x];
    if (I(x, y - 1) > n || I(x, y - 2) > n) q -= 1.5; else if (I(x - 1, y) > n || I(x + 1, y) > n) q -= 0.8;     // in the shade of the clump in front
    q = Math.max(1, Math.min(6, Math.round(q)));
    if (I(x + 1, y) < 0 || I(x, y + 1) < 0) q = 0; else if (I(x - 1, y) < 0 || I(x, y - 1) < 0) q = Math.min(q, y < h * 0.45 ? 2 : 1);
    px[y * w + x] = ramp[q];
  }
  return { w, h, px };
}
function castShadow(P, cx, cy, rx, ry, k = 0.68) {                          // thrown down and to the right, broken at the rim like leaves
  for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
    if (x < 0 || y < 0 || x >= P.w || y >= P.h) continue; const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
    if (d < 0.86 || (d < 1.03 && (x + y * 2) % 3)) { P.mul(x, y, k); P.add(x, y, [18, 34, 74], 0.1); }
  }
}
function stampTree(P, t, cx, yb, G) {
  const x0 = Math.round(cx - t.w / 2), y0 = yb - t.h, tw = t.w > 24 ? 3 : 2;
  P.curBase = yb;
  for (let y = -7; y <= 1; y++) for (let x = -tw; x < tw; x++) P.set(cx + x, yb + y, x === -tw || x === tw - 1 ? hx("#1e1618") : x < 0 ? hx("#6a5040") : hx("#46342e"));
  for (const x of [-tw - 1, tw]) P.set(cx + x, yb + 1, hx("#1e1618"));
  for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { const c = t.px[y * t.w + x]; if (c) P.set(x0 + x, y0 + y - 1, c); }
  P.curBase = 0;
}

// ---------------------------------------------------------------- tall grass: the same clump, tile after tile
const CLUMP = pat(`
....3......
.2..32..2..
.32.22.32..
2.32221221.
322232221.2
.233232221.
..1232211..
...10011...`);
// clump centres inside a tile, rows staggered; x may run past the tile so neighbours interlock
const CLUMPS = [[12, 4], [4, 7], [8, 12], [0, 15], [16, 15]];
const clumpAt = (set, cx, yb, sway) => CLUMP.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") set(cx - 5 + i + (sway && j < 4 ? 1 : 0), yb - 7 + j, +ch); }));
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// blades take their colour from the lawn they grow out of, only deeper, so a field reads as the same plant
const tallRamp = G => [G.tall[1], mixc(G.tall[2], G.grass[0], 0.05), mixc(G.tall[3], G.grass[0], 0.45), mixc(G.tall[4], G.grass[3], 0.45)];
function gbaTall(G) {
  const ramp = tallRamp(G), f = k => mk(16, 16, x => { for (const [cx, yb] of CLUMPS) clumpAt((i, j, ch) => { if (i < 0 || i > 15) return; j &= 15; x.fillStyle = `rgb(${ramp[ch].map(Math.round)})`; x.fillRect(i, j, 1, 1); }, cx, yb, k); });
  const set = [f(0), f(1)], fr = [set, set, set, set];
  fr.data = fr.map(v => v[0].getContext("2d").getImageData(0, 0, 16, 16).data); return fr;
}
// the lawn: two greens a hair apart in soft drifts, with small tufts pressed into it (32px repeat)
const LAWN = (() => {
  const n = 32, a = new Uint8Array(n * n).fill(2), T = Math.PI * 2 / n, put = (x, y, v) => { a[((y + n) % n) * n + (x + n) % n] = v; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = Math.sin((x + y) * T * 2) + Math.sin((x - 2 * y) * T + 1) + Math.sin((3 * x + y) * T + 4) * 0.8 + Math.sin((2 * x - 3 * y) * T + 2) * 0.7; if (v > 0.55) put(x, y, 4); }
  for (const [x, y, k] of [[3, 3, 0], [11, 6, 1], [20, 2, 0], [27, 8, 1], [6, 12, 1], [16, 13, 0], [24, 16, 0], [1, 20, 1], [10, 20, 0], [18, 23, 1], [28, 25, 0], [5, 27, 0], [13, 29, 1], [22, 30, 0]]) {
    put(x - 1, y - 1, 1); put(x, y, 1); put(x + 1, y - 1, 1); put(x + 2, y - 2, 1); if (k) { put(x - 2, y - 2, 1); put(x, y - 1, 3); } else { put(x + 1, y - 2, 3); put(x, y - 1, 3); }
  }
  return a;
})();
const lawn = (g, x, y) => { const v = LAWN[(y & 31) * 32 + (x & 31)]; return v === 4 ? (g.soft || (g.soft = mixc(g[2], g[1], 0.42))) : v === 1 ? (g.dent || (g.dent = mixc(g[2], g[0], 0.55))) : v === 3 ? (g.tip || (g.tip = mixc(g[2], g[3], 0.7))) : g[2]; };
for (const k of ["day", "hollow", "shrine"]) TALL_SETS[k] = gbaTall(GP[k]);

// ---------------------------------------------------------------- objects on the ground
const OUT = hx("#1c171c"), WD = S(["#36241c", "#553a2a", "#76543a", "#946e4a", "#b89666"]), IR = S(["#2c323e", "#525a66", "#828a94", "#bcc2c4"]);
function gbaTile(P, c, tx, ty, s, map, G) {
  const X = tx * 16, Y = ty * 16, m = map.m, at = (x, y) => (m[y] && m[y][x]) || " ", p = (x, y, col) => P.set(X + x, Y + y, col);
  const box = (x, y, w, h, col) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) p(i, j, col); };
  const shade = (x, y, w) => { for (let i = x; i < x + w; i++) P.mul(X + i, Y + y, 0.78); };
  if (c === "F") {
    const L = at(tx - 1, ty) === "F", R2 = at(tx + 1, ty) === "F", U = at(tx, ty - 1) === "F", D = at(tx, ty + 1) === "F";
    if (L || R2 || !(U || D)) { const a = L ? 0 : 6, b = R2 ? 16 : 10; for (const y of [4, 9]) { box(a, y, b - a, 1, WD[4]); box(a, y + 1, b - a, 1, WD[2]); box(a, y + 2, b - a, 1, OUT); } }
    if (U) { box(6, 0, 1, 3, WD[3]); box(7, 0, 1, 3, WD[2]); box(8, 0, 1, 3, OUT); } if (D) { box(6, 12, 1, 4, WD[3]); box(7, 12, 1, 4, WD[2]); box(8, 12, 1, 4, OUT); }
    box(5, 0, 5, 15, OUT); box(6, 1, 1, 13, WD[4]); box(7, 1, 1, 13, WD[3]); box(8, 1, 1, 13, WD[1]); box(6, 0, 3, 1, WD[4]); p(7, 6, WD[1]); p(7, 11, WD[1]);
  } else if (c === "C") {
    box(1, 0, 14, 16, OUT); box(2, 1, 12, 5, WD[4]); box(3, 2, 10, 3, WD[3]); box(2, 6, 12, 9, WD[2]); box(2, 6, 12, 1, WD[1]);
    for (let i = 0; i < 7; i++) { box(3 + i, 7 + i, 2, 1, WD[1]); } box(2, 7, 1, 8, WD[3]); box(13, 7, 1, 8, WD[1]); box(2, 14, 12, 1, WD[1]);
  } else if (c === "S") {
    const bag = (x, y) => { box(x + 1, y, 6, 1, OUT); box(x, y + 1, 8, 4, OUT); box(x + 1, y + 1, 6, 1, hx("#f0dca8")); box(x + 1, y + 2, 6, 1, hx("#d8bc84")); box(x + 1, y + 3, 6, 1, hx("#b09060")); };
    bag(0, 1); bag(8, 1); bag(-4 + 4, 6); bag(8, 6); bag(0, 11); bag(8, 11);
  } else if (c === "H") {
    const vert = at(tx, ty - 1) !== "W" && at(tx, ty - 1) !== "H" || at(tx, ty + 1) !== "W" && at(tx, ty + 1) !== "H" ? at(tx - 1, ty) === "W" || at(tx + 1, ty) === "W" : false;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const k = (vert ? y : x) & 3; p(x, y, k === 3 ? WD[0] : k === 0 ? WD[3] : WD[2]); }
    if (!vert) { if (at(tx, ty - 1) !== "H") { box(0, 0, 16, 3, OUT); box(0, 0, 16, 1, WD[4]); box(0, 1, 16, 1, WD[2]); } if (at(tx, ty + 1) !== "H") { box(0, 13, 16, 3, OUT); box(0, 13, 16, 1, WD[4]); box(0, 14, 16, 1, WD[2]); } }
    else { if (at(tx - 1, ty) !== "H") { box(0, 0, 3, 16, OUT); box(0, 0, 1, 16, WD[4]); box(1, 0, 1, 16, WD[2]); } if (at(tx + 1, ty) !== "H") { box(13, 0, 3, 16, OUT); box(14, 0, 1, 16, WD[4]); box(15, 0, 1, 16, WD[2]); } }
  } else if (c === "f") {
    const k = [[hx("#b84850"), hx("#e8a898")], [hx("#d0a440"), hx("#f0dc98")], [hx("#ffffff"), hx("#d0a440")]][(tx + ty * 2) % 3];
    for (const [x, y] of [[2, 2], [10, 5], [4, 10]]) { box(x, y + 3, 5, 2, G.tall[2]); box(x + 1, y, 3, 1, k[0]); box(x, y + 1, 5, 2, k[0]); box(x + 1, y + 3, 3, 1, k[0]); p(x + 2, y + 1, k[1]); p(x + 2, y + 2, k[1]); p(x + 2, y + 4, G.tall[1]); }
  } else if (c === "c") {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, (y - 7.5) * 1.25); if (d > 7.6) continue; p(x, y, d > 6.4 ? G.dirt[4] : d > 5.2 ? G.dirt[1] : y < 7 ? G.dirt[0] : d > 3.4 ? G.dirt[1] : G.dirt[2]); }
  } else if (c === "R") {
    const rk = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x / (r + 1), y / r); if (d > 1.02) continue; p(cx + x, cy + y, d > 0.82 ? OUT : x + y < -r * 0.7 ? G.pave[4] : x + y < r * 0.4 ? G.pave[2] : G.pave[0]); } };
    rk(10, 5, 4); rk(4, 7, 4); rk(9, 11, 5);
  } else if (c === "d") {
    const ln = (x0, y0, x1, y1, w) => { for (let i = 0; i <= 24; i++) { const x = Math.round(x0 + (x1 - x0) * i / 24), y = Math.round(y0 + (y1 - y0) * i / 24); box(x - 1, y - 1, w + 2, 3, OUT); } for (let i = 0; i <= 24; i++) { const x = Math.round(x0 + (x1 - x0) * i / 24), y = Math.round(y0 + (y1 - y0) * i / 24); box(x, y, w, 1, WD[1]); p(x, y, WD[3]); } };
    ln(7, 5, 2, -2, 1); ln(8, 6, 13, -1, 1); ln(6, 14, 7, -4, 3);
  } else if (c === "w") {
    box(6, 1, 4, 14, OUT); box(7, 2, 2, 12, WD[2]); box(7, 2, 1, 12, WD[4]);
    for (let x = 0; x < 16; x++) for (const b of [6, 11]) { p(x, b, IR[1]); if (x % 4 === 2) { p(x, b - 1, IR[3]); p(x, b + 1, IR[0]); p(x + 1, b - 1, IR[1]); } }
  } else if (c === "r") {
    box(3, -11, 10, 26, OUT); box(4, -12, 8, 1, OUT); box(4, -11, 8, 25, G.wall[3]); box(4, -11, 2, 25, G.wall[4]); box(10, -10, 2, 24, G.wall[1]); box(4, 11, 8, 3, G.wall[2]); box(5, 12, 3, 2, G.tall[3]); box(8, 13, 2, 1, G.tall[2]);
    const lit = hx("#40e8d8"), hot = hx("#d8fff8"); for (const [x, y, a, b] of [[7, -8, 2, 6], [5, -6, 6, 1], [6, 0, 4, 1], [6, 1, 1, 4], [9, 1, 1, 4], [7, 5, 2, 4], [6, 8, 4, 1]]) box(x, y, a, b, lit); p(7, -8, hot); p(6, 0, hot); p(7, 5, hot);
  } else if (c === "s") {
    box(3, 11, 10, 5, OUT); box(4, 12, 8, 2, G.wall[4]); box(4, 14, 8, 1, G.wall[2]); box(6, 4, 4, 8, OUT); box(7, 4, 1, 8, G.wall[4]); box(8, 4, 1, 8, G.wall[2]);
    box(3, -4, 10, 8, OUT); box(4, -3, 8, 6, G.wall[3]); box(5, -3, 6, 5, hx("#f8c048")); box(6, -2, 3, 3, hx("#fff8c0")); box(1, -6, 14, 3, OUT); box(2, -6, 12, 1, G.wall[4]); box(2, -5, 12, 1, G.wall[2]); box(4, -9, 8, 3, OUT); box(5, -8, 6, 2, G.wall[3]); box(5, -8, 6, 1, G.wall[4]); box(7, -11, 2, 3, OUT);
  } else if (c === "g") {
    for (const [x, y] of [[2, 5], [9, 2], [8, 10]]) { box(x + 2, y + 3, 2, 3, hx("#e8f0f8")); p(x + 3, y + 5, OUT); box(x + 1, y - 1, 4, 1, OUT); box(x, y, 6, 3, OUT); box(x + 1, y, 4, 2, hx("#48d8d0")); box(x + 1, y, 2, 1, hx("#d0fff8")); }
  } else if (c === "I") {
    box(1, 11, 14, 5, OUT); box(2, 12, 12, 1, G.wall[4]); box(2, 13, 12, 2, G.wall[2]); box(3, -15, 10, 27, OUT); for (let x = 0; x < 8; x++) box(4 + x, -14, 1, 26, G.wall[[4, 3, 4, 3, 2, 3, 2, 1][x]]); box(1, -18, 14, 5, OUT); box(2, -17, 12, 1, hx("#f8e080")); box(2, -16, 12, 2, hx("#d8a038")); box(4, 9, 8, 2, hx("#d8a038")); box(4, 9, 8, 1, hx("#f8e080"));
  } else if (c === "A") {
    const a = S(["#2c2440", "#484060", "#645c80", "#80789c", "#a8a0c0"]); box(1, 8, 14, 8, OUT); box(2, 9, 12, 2, a[4]); box(2, 11, 12, 4, a[2]); box(5, 12, 6, 2, hx("#d8a038"));
    box(4, -7, 8, 16, OUT); box(5, -6, 6, 14, a[3]); box(5, -6, 2, 14, a[4]); box(10, -5, 1, 13, a[1]); box(2, -6, 3, 9, OUT); box(3, -5, 1, 7, a[4]); box(11, -6, 3, 9, OUT); box(12, -5, 1, 7, a[2]);
    box(4, -15, 8, 9, OUT); box(5, -14, 6, 7, a[3]); box(5, -14, 2, 7, a[4]); box(6, -11, 5, 2, OUT); box(7, -17, 2, 3, a[4]); box(7, -4, 2, 12, hx("#b8c0d8")); box(5, -4, 6, 1, hx("#d8a038")); box(7, 7, 2, 1, OUT);
  } else if (c === "Y") {
    box(0, -16, 16, 31, OUT); box(1, -15, 14, 29, hx("#d8a038")); box(1, -15, 14, 1, hx("#f8e080")); box(1, -15, 1, 29, hx("#f8e080")); box(4, -11, 8, 16, hx("#b82848")); box(4, -11, 2, 16, hx("#e05060")); box(3, 5, 10, 5, hx("#e05060")); box(3, 8, 10, 3, hx("#902040")); for (const x of [1, 7, 13]) { box(x, -18, 2, 3, hx("#f8e080")); p(x, -19, hx("#fff8d0")); } box(7, -14, 2, 2, hx("#60e8f8"));
  } else paintTileDetail(P, c, tx, ty, s, map);
}

// ---------------------------------------------------------------- houses
const HOUSE = {
  hq:        { roof: S(["#141e34", "#22324e", "#34486a", "#4c6488", "#7088a8"]), trim: hx("#b89458") },
  barracks:  { roof: S(["#2c1418", "#4c2224", "#703430", "#904c40", "#b07058"]), trim: hx("#a89880") },
  infirmary: { roof: S(["#1c1c30", "#322e4a", "#4a4466", "#665e84", "#8a82a4"]), trim: hx("#a0a0a8") },
};
function gbaHouse(P, b) {
  const st = HOUSE[b.style] || HOUSE.hq, X = b.x * 16, W2 = b.w * 16, Yb = (b.y + b.h) * 16 - 1, top = b.y * 16 - 8, r = st.roof, ink = hx("#17131a");
  const PL = S(["#74685c", "#a09280", "#beb09a", "#d2c6b0"]), TB = S(["#2a1c18", "#44302a", "#64483a"]), ST = S(["#383a44", "#585a64", "#767880", "#9698a0"]);
  const box = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) P.set(i, j, c); };
  const cb = P.curBase; P.curBase = 0;                                       // the shade it throws east and at its foot
  for (let y = top + 22; y <= Yb + 3; y++) for (let x = X + W2 - 2; x < X + W2 + 11 - Math.max(0, (top + 30 - y)); x++) if (y < Yb - 1 || (x + y) % 2) { P.mul(x, y, 0.66); P.add(x, y, [18, 34, 74], 0.1); }
  for (let y = Yb + 1; y < Yb + 5; y++) for (let x = X + 3; x < X + W2 + 6; x++) if (y < Yb + 4 || x & 1) P.mul(x, y, 0.72); P.curBase = cb;
  const fT = Yb - 25;
  for (let y = fT - 4; y <= Yb; y++) for (let x = X + 2; x < X + W2 - 2; x++) {
    if (x === X + 2 || x === X + W2 - 3 || y === Yb) { P.set(x, y, ink); continue; }
    if (y > Yb - 7) { const row = (Yb - y) >> 1 > 1 ? 1 : 0, bx = (x + row * 4) % 9; P.set(x, y, bx === 0 || (Yb - y) === 3 ? ST[0] : ST[1 + Math.floor(h2((x + row * 4) / 9 | 0, row, 7) * 2.6)]); continue; }
    P.set(x, y, y < fT + 4 ? PL[0] : y < fT + 6 ? PL[1] : (x * 7 + y * 3) % 23 === 0 ? PL[1] : x < X + W2 * 0.55 ? PL[3] : PL[2]);
  }
  for (const x of [X + 3, X + (W2 >> 1) - 12, X + (W2 >> 1) + 9, X + W2 - 6]) { box(x, fT, 3, 19, TB[1]); box(x, fT + 3, 1, 16, TB[2]); box(x + 2, fT, 1, 19, TB[0]); }
  box(X + 3, Yb - 8, W2 - 6, 2, TB[1]); box(X + 3, Yb - 8, W2 - 6, 1, TB[2]);
  for (const wx of b.windows || []) {
    const x = Math.min(X + W2 - 17, Math.max(X + 7, X + wx)), y = fT + 6; if (Math.abs(x + 5 - (X + b.doorX + 5)) < 13) continue;
    box(x - 1, y - 1, 12, 12, ink); box(x, y, 10, 10, TB[2]); box(x + 1, y + 1, 8, 8, hx("#e0a858")); box(x + 1, y + 1, 8, 3, hx("#a87038")); box(x + 2, y + 5, 3, 3, hx("#f8dc98")); box(x + 5, y + 1, 1, 8, TB[0]); box(x + 1, y + 4, 8, 1, TB[0]); box(x - 2, y + 11, 14, 1, ST[3]); box(x - 2, y + 12, 14, 1, ST[0]);
  }
  const dx = X + b.doorX - 1, dT = Yb - 19;
  box(dx - 1, dT - 1, 15, 21, ink); box(dx, dT, 13, 20, ST[2]); box(dx, dT, 13, 1, ST[3]); box(dx + 2, dT + 2, 9, 18, ink); for (let i = 0; i < 7; i++) box(dx + 3 + i, dT + 3, 1, 17, hx(i % 3 === 2 ? "#3a241c" : i < 3 ? "#7c5038" : "#64402e")); for (const y of [6, 14]) box(dx + 3, dT + y, 7, 1, hx("#2c2c34")); P.set(dx + 8, dT + 11, hx("#e0b860"));
  box(dx - 2, Yb, 17, 2, ST[3]); box(dx - 2, Yb + 2, 17, 1, ST[0]);
  // roof: courses of slates, each its own shade, darker toward the eaves and the far slope
  const rb = fT + 2;
  for (let y = top; y <= rb; y++) {
    const q = (y - top) / (rb - top), ins = Math.round(q < 0.7 ? 8 - q * 9 : 1.7 - (q - 0.7) * 14), L = X - 2 + ins, R2 = X + W2 + 1 - ins;
    for (let x = L; x <= R2; x++) {
      if (x === L || x === R2 || y === rb) { P.set(x, y, ink); continue; }
      const row = Math.floor((y - top) / 4), ly = (y - top) % 4, off = (row & 1) * 3, col = Math.floor((x - X + off + 60) / 6), lx = (x - X + off + 60) % 6;
      let k = 2.3 + (h2(col, row, 11) - 0.5) * 1.5 - (x - L) / (R2 - L) * 0.9 - q * 0.5; if (ly === 3) k -= 1.3; if (lx === 0) k -= 0.8; if (ly === 0) k += 0.5;
      if (y < top + 3) k = y === top ? 2 : y === top + 1 ? 4 : 1; if (y > rb - 3) k = 0.4; if (x - L < 3) k = 3.4;
      P.set(x, y, r[Math.max(0, Math.min(4, Math.round(k)))]);
    }
  }
  // porch gable
  const gx = dx + 6, gT = rb - 13;
  for (let y = gT; y <= rb + 2; y++) { const h = Math.round((y - gT) * 0.86) + 1; for (let x = gx - h; x <= gx + h; x++) { const e = h - Math.abs(x - gx); P.set(x, y, e === 0 ? ink : e < 3 ? r[x < gx ? 3 : 2] : e === 3 ? ink : y > rb ? TB[1] : (x - gx) % 4 === 0 ? TB[2] : TB[1]); } }
  box(gx - 1, rb - 5, 3, 4, b.style === "infirmary" ? hx("#b8404c") : st.trim); if (b.style === "infirmary") box(gx - 2, rb - 4, 5, 2, hx("#b8404c"));
  if (b.style === "barracks") { const c = X + 10; box(c, top - 7, 10, 16, ink); for (let y = 0; y < 14; y++) for (let x = 0; x < 8; x++) P.set(c + 1 + x, top - 6 + y, y < 2 ? ST[3] : (y % 3 === 0 || (x + (y / 3 | 0) * 2) % 5 === 0) ? ST[0] : ST[x < 4 ? 2 : 1]); }
  return [];
}
function gbaTent(P, b) {
  const X = b.x * 16, W2 = b.w * 16, Yb = (b.y + b.h) * 16 - 2, cx = X + W2 / 2, top = Yb - 36;
  const r = b.side === "dominion" ? S(["#30141a", "#542428", "#783838", "#9a5448", "#bc8268"]) : S(["#22301f", "#38482c", "#54643c", "#748050", "#9ca070"]);
  for (let y = top; y <= Yb; y++) {
    const h = Math.round((y - top) / 36 * (W2 / 2 - 2)) + 1;
    for (let x = cx - h; x <= cx + h; x++) {
      const d = x - cx, a = Math.abs(d), e = h - a; let c = d < 0 ? r[3] : r[1];
      if (a % 9 === 8) c = d < 0 ? r[2] : r[0]; if (e < 3) c = d < 0 ? r[4] : r[2]; if (y > Yb - 4) c = d < 0 ? r[2] : r[0];
      const hole = (y - top - 11) / 25 * 8; if (y > top + 11 && a < hole) c = a > hole - 2 ? r[4] : hx(y < Yb - 8 ? "#382838" : "#584048");
      if (e === 0 || y === Yb) c = OUT; P.set(x, y, c);
    }
    P.mul(cx + h + 1, y, 0.8); P.mul(cx + h + 2, y, 0.8);
  }
  for (let y = top - 10; y < top + 1; y++) { P.set(cx, y, OUT); P.set(cx + 1, y, WD[3]); }
  for (let y = 0; y < 6; y++) for (let x = 2; x < 11 - (y > 3 ? 2 : 0); x++) P.set(cx + x, top - 10 + y, y === 0 || y === 5 || x === 10 ? OUT : r[3]);
  return [];
}

// ---------------------------------------------------------------- the whole map
const _paintMapNoise = paintMapInner;
paintMapInner = function (map) {
  if (map.interior) return _paintMapNoise(map);
  const G = map.id === "cinder" ? GP.cinder : GP[map.pal] || GP.day, m = map.m, tw = m[0].length, th = m.length, w = tw * 16, h = th * 16, s = map.seed || 7;
  const P = new Paint(w, h), at = (x, y) => (m[y] && m[y][x]) || "T";
  // what each tile stands on
  const under = m.map((row, ty) => [...row].map((c, tx) => {
    if (c === "U") { c = baseOf(at(tx, ty + 1), map, tx, ty + 1); return ".,;bpPv".includes(c) ? c : "."; }
    c = baseOf(c, map, tx, ty); return "TQ".includes(c) ? "." : c;
  }));
  const F = {}; for (const [k, set, r] of [["dirt", "b", 5], ["sand", ",", 5], ["pave", "p", 2], ["tall", ";", 3], ["water", "WH", 5], ["rock", "k", 5]]) if (under.some(r2 => r2.some(c => set.includes(c)))) F[k] = field(under, tw, th, c => set.includes(c), r);
  // grass may only be nibbled back by terrain, never the reverse, so hard floors keep their own square edge
  const hard = "KGMPIAv", water = [];
  const fuzz = (x, y) => ((x * 7 + y * 3) % 5 === 0 ? 1 : (x * 3 + y * 5) % 7 < 2 ? 0.5 : 0);
  const TR = tallRamp(G); G.edge = G.edge || mixc(G.grass[0], G.tall[1], 0.45);
  const BL = [2.6, 1, 3.4, 0.4, 2, 3, 0.8, 1.8, 0, 3.2, 1.4], blade = (x, y) => BL[(x + (y >> 2) * 3) % 11] * 0.75;   // blades leaning over every soft edge
  const wave = (x, y, ph) => pg(PG.water[0], x + (((y >> 2) & 1) ? ph : -ph) * 2, y + ph * 0);
  // how much rock lies in each direction: cliffs show a band of face and open onto high ground behind it
  const RD = F.rock && (() => { const mkd = () => new Uint8Array(w * h), o = { s: mkd(), n: mkd(), e: mkd(), w: mkd() }, f = F.rock, run = (a, i, p) => { a[i] = f[i] > 0 ? (p < 0 ? 200 : Math.min(200, a[p] + 1)) : 0; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; run(o.n, i, y ? i - w : -1); run(o.w, i, x ? i - 1 : -1); }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; run(o.s, i, y < h - 1 ? i + w : -1); run(o.e, i, x < w - 1 ? i + 1 : -1); } return o; })();
  const HI = (map.id === "cinder" ? G.sand : map.pal === "shrine" ? S(["#a8c8e0", "#c0d8ea", "#d0e4f0", "#f0f8ff"]) : G.grass).map(c => c.map(v => Math.min(255, v * 1.06 + 5)));
  const waterCol = (x, y, d, ph) => {
    const n = y >= 6 ? F.water[(y - 6) * w + x] : 9;                                  // depth of water north of here: the bank's shadow
    if (d < 1.2) return G.water[5]; if (n < 0) return G.water[d < 2.4 ? 1 : (x + (y >> 1)) % 8 < 5 ? 1 : 2]; if (d < 4.2) return G.water[(y + (x >> 2)) % 6 < 3 ? 1 : 2];
    return G.water[wave(x, y, ph)];
  };
  if (F.water) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (F.water[i] < 5) F.water[i] += (Math.sin(x * 0.36 + y * 0.1) + Math.sin(y * 0.33 - x * 0.08 + 2)) * 0.9; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, c = under[y >> 4][x >> 4]; let col = lawn(G.grass, x, y); { const q = fbm(x / 26, y / 20, s + 6); if (q > 0.57) col = mixc(col, G.grass[1], q > 0.63 ? 0.62 : 0.32); else if (q < 0.4) col = mixc(col, G.grass[3], 0.2); } const wob = (Math.sin(x * 0.41 + y * 0.13) + Math.sin(y * 0.37 - x * 0.09 + 2)) * 0.75;
    if (hard.includes(c)) {
      if (c === "K" || c === "G" || c === "M") {
        const X = x >> 4, Y = y >> 4, wl = (a, b) => "KGM".includes(at(a, b)) || !m[b] || !m[b][a]; let k = pg(PG.wall, x, y); const face = !wl(X, Y + 1) || !wl(X, Y + 2) || c === "G";
        if (!face) { const px = x & 15, py = y & 15, edge = (!wl(X + 1, Y) && px > 10) || (!wl(X - 1, Y) && px < 5), nE = !wl(X, Y - 1) && py < 5; k = edge ? ((y % 10) < 6 ? (y % 10 === 0 || px === 11 || px === 15 ? 4 : 3) : 0) : nE ? ((x % 10) < 6 ? 4 : 0) : (x % 16 === 0 || y % 16 === 0) ? 2 : (x % 16 === 1 || y % 16 === 1) ? 4 : 3; }
        else if (wl(X, Y - 1) && !( !wl(X, Y + 1)) && (y & 15) < 6) k = (x % 10) < 6 ? ((y & 15) === 5 ? 1 : 4) : ((y & 15) > 3 ? 1 : 3);
        const st = h2((x + ((y >> 3) & 1) * 8) >> 4, y >> 3, s); col = c === "M" && (x * 3 + (y >> 3) * 11) % 41 < 9 && (y & 7) < 4 ? G.tall[2] : G.wall[k].map(v => v * (0.86 + st * 0.24)); P.solid[i] = 1; }
      else if (c === "v") col = (x & 15) === 0 && !"v".includes(at((x >> 4) - 1, y >> 4)) || (x & 15) === 15 && at((x >> 4) + 1, y >> 4) !== "v" ? C.throne[3] : hx((x + y) % 8 === 0 && (x - y) % 8 === 0 ? "#d04858" : "#a82840");
      else { const e = (x & 15) === 15 || (y & 15) === 15; col = G.pave[e ? 0 : (x & 15) === 0 || (y & 15) === 0 ? 4 : ((x >> 4) + (y >> 4)) & 1 ? 2 : 3]; }
      P.set(x, y, col); continue;
    }
    let d;
    if (F.dirt && (d = F.dirt[i] + wob - blade(x, y)) > -1) col = d < 0 ? G.edge : d < 1.3 ? G.dirt[1] : fbm(x / 15, y / 11, s + 8) > 0.54 ? mixc(G.dirt[pg(PG.dirt, x, y)], G.dirt[1], 0.35) : G.dirt[pg(PG.dirt, x, y)];
    if (F.sand && (d = F.sand[i] + wob - blade(x, y)) > -1) col = d < 0 ? (F.dirt && F.dirt[i] > 3 ? G.dirt[1] : G.edge) : d < 1.2 ? G.sand[1] : d < 3 ? mixc(G.sand[1], G.sand[2], 0.55) : fbm(x / 17, y / 11, s + 9) > 0.56 ? mixc(G.sand[pg(PG.sand, x, y)], G.sand[1], 0.22) : G.sand[pg(PG.sand, x, y)];
    if (F.pave && (d = F.pave[i]) > -0.5) { const k = pg(PG.pave, x, y), rw = y >> 3, t = h2((x + (rw & 1 ? 5 : 0)) >> 3, rw, s); col = d < 0.6 ? G.pave[0] : k === 1 ? G.pave[1] : G.pave[k].map(v => v * (0.88 + t * 0.2)); if (k > 1 && h2(x >> 1, y >> 1, s + 3) > 0.985) col = G.pave[1]; if (k === 1 && fbm(x / 13, y / 13, s + 4) > 0.6) col = G.tall[2]; }
    if (F.tall && (d = F.tall[i] + wob * 0.6) > 0) col = d < 1.5 && (x + y) % 3 ? G.grass[0] : TR[1];
    if (F.water && (d = F.water[i]) > -2.6) { if (d > 0) { col = waterCol(x, y, d, 0); water.push(i); } else col = G.rock[d < -1.6 ? 1 : 3]; }
    if (F.rock && (d = F.rock[i] - fuzz(x, y) * 0.8) > -0.6) {
      const sd = RD.s[i], nd = RD.n[i], ld = Math.min(RD.e[i], RD.w[i]), top = sd - 15 - fuzz(x, y) * 2 > 0 && nd - 5 > fuzz(x, y) && ld - 8 - fuzz(y, x) * 2 > 0;
      if (top) { const near = Math.min(sd - 15, nd - 5, ld - 8) < 3; col = near ? HI[3] : lawn(HI, x, y); }
      else { const row = Math.floor(y / 7), u = ((x + (row & 1) * 5) % 10) - 4.5, v = (y % 7) - 3, q = Math.hypot(u / 5, v / 3.8);
        col = G.rock[d < 0.4 ? 0 : nd < 3 && sd > 9 ? 5 : sd < 3 ? 1 : q > 1 ? 1 : u + v * 1.4 < -2.4 ? 4 : u + v < 1.4 ? 3 : 2]; }
      P.solid[i] = 1;
    }
    P.set(x, y, col);
  }
  // whole clumps, row by row: at the sides of a field they spill half over the lawn instead of being cut square
  for (let ty = 0; ty < th; ty++) for (const row of [4, 7, 12, 15]) for (let tx = 0; tx < tw; tx++) if (m[ty][tx] === ";") for (const [cx, yb] of CLUMPS) if (yb === row) clumpAt((x, y, ch) => { const X = tx * 16 + x, Y = ty * 16 + y; if (X >= 0 && X < w && Y >= 0 && !"kWHKGM".includes(at(X >> 4, Y >> 4))) P.set(X, Y, TR[ch]); }, cx, yb, 0);
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) { const t = h2(tx, ty, s + 21), c = m[ty][tx]; if (!".,b".includes(c) || t > 0.5) continue;
    const X = tx * 16 + 3 + Math.floor(h2(tx, ty, s + 22) * 9), Y = ty * 16 + 5 + Math.floor(h2(tx, ty, s + 23) * 8), q = (x, y, k) => P.set(X + x, Y + y, k);
    if (c === "." && t < 0.24) { for (const [x, y, k] of [[-3, -1, 2], [-2, 0, 1], [-1, -3, 3], [-1, -2, 3], [-1, -1, 2], [0, 0, 1], [0, -1, 2], [1, -4, 4], [1, -3, 3], [1, -2, 3], [1, -1, 2], [2, 0, 1], [2, -1, 2], [3, -2, 3], [4, -3, 3], [-1, 0, 0], [1, 0, 0]]) q(x, y, G.tall[k]); }
    else if (c === "." && t < 0.3) { for (const [x, y] of [[0, 0], [3, 1], [1, 3]]) { q(x, y, G.sand[4]); q(x, y + 1, G.tall[1]); } }
    else if (t < 0.4 && c !== "." || t > 0.46) { for (const [x, y, k] of [[0, 0, 4], [1, 0, 3], [0, 1, 2], [1, 1, 2], [2, 1, 1], [0, 2, 0], [1, 2, 0], [2, 2, 0]]) q(x, y, mixc(G.pave[k], c === "," ? G.sand[2] : c === "b" ? G.dirt[2] : G.grass[1], 0.35)); } }
  // everything that stands on the ground presses a soft shade into it
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) if ("FSCRdrsYIAU".includes(m[ty][tx])) { const wide = "FSC".includes(m[ty][tx]) ? 9 : 7; for (let y = 12; y < 19; y++) for (let x = -2; x < 18; x++) if (((x - 7.5) / wide) ** 2 + ((y - 14.5) / 3.6) ** 2 < 1) { const X = tx * 16 + x, Y = ty * 16 + y; if (X >= 0 && X < w && Y < h) P.mul(X, Y, 0.84); } }
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) { const c = m[ty][tx]; if (!"FSCHcRdwfrsgYIAGU".includes(c)) continue; P.curBase = "FSCdrsYIAU".includes(c) ? ty * 16 + 15 : 0; gbaTile(P, c, tx, ty, s + tx * 3 + ty, map, G); P.curBase = 0; }
  // signs, banners and the gate keep their sprites
  const layer = document.createElement("canvas"); layer.width = w; layer.height = h; const lg = layer.getContext("2d"); lg.imageSmoothingEnabled = false;
  for (const pr of map.props) { if (pr.kind === "sign") drawSign(lg, pr.x * 16, pr.y * 16); else if (pr.kind === "gate") drawGate(lg, pr, 0, 0, Game.flags && Game.flags.beat_general); else if (pr.kind === "banner") drawBanner(lg, pr, 0, 0, 0); }
  const ld = lg.getImageData(0, 0, w, h).data; for (let i = 0; i < w * h; i++) if (ld[i * 4 + 3] > 127) P.set(i % w, (i / w) | 0, [ld[i * 4], ld[i * 4 + 1], ld[i * 4 + 2]]);
  for (const b of map.tents) { P.curBase = (b.y + b.h) * 16 - 1; if (b.kind === "hall") gbaHouse(P, b); else if (b.kind === "tent") gbaTent(P, b); P.curBase = 0; }
  // trees: two tiles square wherever two by two will fit, a slim one in whatever is left over
  const big = makeTree(33, 44, G.tree), big2 = makeTree(33, 46, G.slim, { seed: 8 }), slim = makeTree(17, 27, G.slim, { step: 6 }), blo = makeTree(33, 38, GP_BLOOM, { seed: 5 }), bloS = makeTree(17, 22, GP_BLOOM, { step: 6 });
  const used = new Set(), key = (x, y) => x + "," + y, trees = [];
  for (const ch of "TQ") for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) {
    if (m[ty][tx] !== ch || used.has(key(tx, ty))) continue;
    const free = (x, y) => x >= tw || y >= th || (m[y][x] === ch && !used.has(key(x, y)));
    if (free(tx + 1, ty) && free(tx, ty + 1) && free(tx + 1, ty + 1)) { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) used.add(key(tx + a, ty + b)); trees.push([ch === "Q" ? blo : h2(tx, ty, s) > 0.86 ? big2 : big, tx * 16 + 16, ty * 16 + 30]); }
    else { used.add(key(tx, ty)); trees.push([ch === "Q" ? bloS : slim, tx * 16 + 8, ty * 16 + 14]); }
  }
  for (let ty = 1; ty < th - 1; ty++) for (let tx = 1; tx < tw - 1; tx++) { if (m[ty][tx] !== 'k' || used.has(key(tx, ty)) || h2(tx, ty, s + 5) > 0.7) continue; let ok = true; for (let b = -1; b < 3; b++) for (let a = -1; a < 3; a++) if ((m[ty + b] || [])[tx + a] !== undefined && m[ty + b][tx + a] !== 'k') ok = false; if (!ok) continue; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) used.add(key(tx + a, ty + b)); trees.push([h2(tx, ty, s) > 0.8 ? big2 : big, tx * 16 + 16, ty * 16 + 28]); }
  for (const [t, x, y] of trees) castShadow(P, x + t.w * 0.2, y - 1, t.w * 0.5, t.w * 0.19);
  trees.sort((a, b) => a[2] - b[2]); for (const [t, x, y] of trees) stampTree(P, t, x, y, G);
  // lamplight after dark falls in flat rings, the way a palette effect does
  const lights = [], add = (x, y, r, a, col) => lights.push({ x, y, r, a, col });
  for (const pr of map.props) { const X = pr.x * 16 + 8, Y = pr.y * 16 + 8; if (pr.kind === "fire") add(X, Y, 44, 0.9); else if (pr.kind === "lamp") add(X, Y, 34, 0.8); else if (pr.kind === "brazier") add(X, Y, 38, 0.9, [255, 120, 60]); }
  for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) { const c = m[ty][tx], X = tx * 16 + 8, Y = ty * 16 + 8; if (c === "r" || c === "U") add(X, Y, 28, 0.7, [70, 230, 215]); else if (c === "s") add(X, Y, 30, 0.8); else if (c === "G") add(X, Y + 22, 34, 0.6, [214, 150, 255]); }
  if (map.mood === "day") for (const L of lights) L.a *= 0.3;
  else for (const L of lights) for (let y = Math.floor(L.y - L.r); y <= L.y + L.r; y++) for (let x = Math.floor(L.x - L.r); x <= L.x + L.r; x++) { if (x < 0 || y < 0 || x >= w || y >= h) continue; const d = Math.hypot(x - L.x, (y - L.y) * 1.25) / L.r; if (d < 1) P.add(x, y, L.col || C.warm, d < 0.45 ? 0.17 : d < 0.75 ? 0.1 : 0.05); }
  map.lights = lights;
  const flat = (Q, mask) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"), im = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { if (mask && !mask[i]) continue; for (let k = 0; k < 3; k++) im.data[i * 4 + k] = Q.c[i * 3 + k]; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); return cv; };
  const ground = flat(P), frames = [1, 2].map(ph => {
    const Q = new Paint(w, h), mask = new Uint8Array(w * h);
    for (const i of water) { const x = i % w, y = (i / w) | 0; if (P.base[i] || at(x >> 4, y >> 4) === "H") continue; Q.set(x, y, waterCol(x, y, F.water[i], ph)); mask[i] = 1; }
    return flat(Q, mask);
  });
  return { ground, water: [ground, ...frames], base: P.base, gdata: ground.getContext("2d").getImageData(0, 0, w, h).data, w };
};
const GP_BLOOM = S(["#24121e", "#42202e", "#68323e", "#904a4c", "#b46c5e", "#d09478", "#e8c09c"]);
