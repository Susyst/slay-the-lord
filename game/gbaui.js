// Windows, battle scenes, rooms and small props in the Game Boy Advance manner. Loaded last: it replaces drawing only.

// ---------------------------------------------------------------- windows: near-black slate, a hairline of steel, a brass edge on the live one
const vgrad = (ctx, x, y, w, h, a, b) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };
function slate(ctx, x, y, w, h, edge, a, b, side) {
  R(ctx, "#07090e", x + 1, y, w - 2, h); R(ctx, "#07090e", x, y + 1, w, h - 2);
  R(ctx, edge, x + 1, y + 1, w - 2, h - 2); vgrad(ctx, x + 2, y + 2, w - 4, h - 4, a, b); R(ctx, "rgba(255,255,255,.07)", x + 2, y + 2, w - 4, 1); R(ctx, side, x + 2, y + 3, 2, h - 6);
}
frameBox = function (ctx, x, y, w, h, lit) { if (lit) slate(ctx, x, y, w, h, "#b08a4c", "#2c3444", "#1a202c", "#d0a45c"); else slate(ctx, x, y, w, h, "#465266", "#222a38", "#131822", "#7c2630"); };
battleTextBox = function (ctx, x, y, w, h) { slate(ctx, x, y, w, h, "#465266", "#1e2532", "#10141c", "#7c2630"); };
statusPlate = function (ctx, x, y, w, h, tailLeft) {
  for (let i = 0; i <= h; i++) { const s = Math.floor(i / 5), l = tailLeft ? x - 8 + s : x - 1, r = tailLeft ? x + w + 1 : x + w + 8 - s; R(ctx, i === 0 || i === h ? "#07090e" : "rgba(16,20,28,.92)", l, y + i, r - l, 1); R(ctx, tailLeft ? "#d0a45c" : "#a83840", tailLeft ? l : r - 2, y + i, 2, 1); }
  R(ctx, "#465266", x, y + 1, w, 1); R(ctx, "rgba(255,255,255,.05)", x, y + 2, w, 9);
};
hpBar = function (ctx, x, y, w, frac) {
  frac = Math.max(0, Math.min(1, frac)); R(ctx, "#05070a", x - 1, y - 1, w + 2, 5); R(ctx, "#2a303c", x, y, w, 3);
  const c = frac > 0.5 ? ["#8cd47c", "#4ea05c"] : frac > 0.2 ? ["#ecc45c", "#b8842c"] : ["#e87060", "#a83440"], f = Math.max(frac > 0 ? 1 : 0, Math.round(w * frac)); R(ctx, c[1], x, y, f, 3); R(ctx, c[0], x, y, f, 1);
};
drawDossierBg = function (c, t, title = "ENLISTMENT RECORD") {
  vgrad(c, 0, 0, W, H, "#1c2430", "#0b0e14"); c.fillStyle = "rgba(140,160,190,.045)"; for (let y = 0; y < H; y++) for (let x = -40 + ((Math.floor(t / 140) + y) % 40); x < W; x += 40) c.fillRect(x, y, 16, 1);
  if (title) { vgrad(c, 0, 0, W, 15, "#2a3242", "#161b26"); R(c, "#d0a45c", 0, 15, W, 1); R(c, "#05070a", 0, 16, W, 1); bigText(c, title, 120, 4, 1, "#f0e6d0", "#05070a"); }
};
// a last pass of colour grading: less sugar, deeper shade, cool darks and warm lights
function grade(cv, sat = 0.74, dark = 1.22, x0 = 0, y0 = 0, w = cv.width, h = cv.height) {
  const g = cv.getContext("2d"), im = g.getImageData(x0, y0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11, t = l / 255, k = Math.pow(t, dark) / Math.max(t, 0.004); d[i] = (l + (d[i] - l) * sat) * k + 8 * t; d[i + 1] = (l + (d[i + 1] - l) * sat) * k + 3 * t; d[i + 2] = (l + (d[i + 2] - l) * sat) * k + 9 * (1 - t) - 6 * t; }
  g.putImageData(im, x0, y0); return cv;
}
// a line of text is hundreds of one-pixel rectangles, so each distinct line is drawn once and kept
const _plainText = drawText, TEXT_CACHE = new Map();
const _drawText = function (ctx, s, x, y, ink = INK, shadow = INK_SH) {
  s = String(s); if (!s) return; const id = s + "|" + ink + "|" + shadow; let c = TEXT_CACHE.get(id);
  if (!c) { if (TEXT_CACHE.size > 500) TEXT_CACHE.clear(); c = mk(textWidth(s) + 3, 14, g => _plainText(g, s, 0, 1, ink, shadow)); TEXT_CACHE.set(id, c); }
  ctx.drawImage(c, Math.round(x), Math.round(y) - 1);
};
drawText = _drawText;

// ---------------------------------------------------------------- battle scenes: graded sky, hazy distance, ground that recedes, light pooled on the far platform
const BATTLE_LOOKS = {
  field:    { sky: ["#3c6890", "#6c98b0", "#b4ccc8"], haze: "#7c9ca0", ground: ["#4c7c4c", "#74a05c"], blade: ["#34603c", "#94b868"], plat: ["#34563a", "#6c9454", "#98b870"], far: "trees", pal: "day" },
  front:    { sky: ["#5c4858", "#a87058", "#e0b078"], haze: "#94685c", ground: ["#6c5040", "#a88460"], blade: ["#4c382c", "#c4a07c"], plat: ["#503a2e", "#947252", "#bc9a72"], far: "fort", pal: "day" },
  fortress: { sky: ["#22242e", "#343842", "#444852"], haze: "#3c404a", ground: ["#40434e", "#74767e"], blade: ["#30323c", "#8c8e94"], plat: ["#2c2e38", "#62646e", "#8c8e94"], far: "hall", pal: "day" },
  hollow:   { sky: ["#0c1024", "#1c2444", "#3c4468"], haze: "#28324c", ground: ["#1a3c3c", "#305c50"], blade: ["#102c30", "#4c8068"], plat: ["#102a2c", "#28544a", "#4c7c68"], far: "trees", pal: "hollow" },
  shrine:   { sky: ["#141c38", "#30446c", "#7c94ac"], haze: "#5c7490", ground: ["#5c748c", "#94acb8"], blade: ["#445c78", "#c4d4d8"], plat: ["#384c68", "#7c94a4", "#c0d0d4"], far: "peaks", pal: "shrine" },
  throne:   { sky: ["#120c14", "#241820", "#38242a"], haze: "#2c1c24", ground: ["#2a2028", "#4c3c40"], blade: ["#1c141c", "#5c4a4c"], plat: ["#28101a", "#5c2430", "#94404a"], far: "hall", pal: "day" },
};
buildBattleBgs = function () {
  const mx = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = c => `rgb(${c.map(Math.round)})`;
  for (const [key, L] of Object.entries(BATTLE_LOOKS)) {
    const G = GP[L.pal], sky = S(L.sky), gr = S(L.ground), bl = S(L.blade), hz = hx(L.haze), night = key === "hollow" || key === "shrine", inside = L.far === "hall";
    BATTLE_BG[key] = mk(W, 112, x => {
      for (let y = 0; y < 62; y += 2) { const q = y / 62, c = q < 0.55 ? mx(sky[0], sky[1], q / 0.55) : mx(sky[1], sky[2], (q - 0.55) / 0.45); R(x, css(c), 0, y, W, 2); }
      if (night) for (let i = 0; i < 40; i++) R(x, i % 4 ? "#7c88ac" : "#d8dce8", Math.floor(h2(i, 1, 3) * W), Math.floor(h2(i, 2, 3) * 36), 1, 1);
      const disc = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); R(x, c, cx - w, cy + y, w * 2 + 1, 1); } };
      if (key === "hollow") { x.globalAlpha = 0.12; disc(150, 20, 17, "#c0c8dc"); disc(150, 20, 13, "#c0c8dc"); x.globalAlpha = 1; disc(150, 20, 8, "#d0d0c8"); disc(147, 18, 2, "#aeb0ac"); disc(153, 23, 1, "#aeb0ac"); }
      if (key === "front") { x.globalAlpha = 0.25; disc(150, 48, 24, "#f8d8a0"); x.globalAlpha = 1; disc(150, 48, 13, "#f4dcac"); }
      if (!inside) for (let y = 0; y < 46; y++) for (let i = 0; i < W; i++) { const n = fbm(i / 34 + 5, y / 8, key.length + 4) - 0.53 - Math.abs(y - 18) / 130; if (n > 0) { x.globalAlpha = Math.min(0.8, n * 6); R(x, css(mx(sky[2], [255, 250, 240], fbm(i / 34 + 5, (y - 3) / 8, key.length + 4) - 0.53 < 0.02 ? 0.65 : 0.1)), i, y, 1, 1); } } x.globalAlpha = 1;
      const ridge = (base, amp, f, c, c2) => { for (let i = 0; i < W; i++) { const h = base - fbm(i / f, 2, amp) * amp * 1.6; R(x, css(c), i, Math.round(h), 1, 64 - h); if (fbm((i + 1) / f, 2, amp) < fbm(i / f, 2, amp)) R(x, css(c2), i, Math.round(h), 1, 5 + (i * 7 % 5)); } };
      const tr = (t, X, yb, fog) => { for (let j = 0; j < t.h; j++) for (let i = 0; i < t.w; i++) { const c = t.px[j * t.w + i]; if (c) R(x, css(mx(c, hz, fog)), X - (t.w >> 1) + i, yb - t.h + j, 1, 1); } };
      if (!inside) { ridge(56, 18, 40, mx(hz, sky[2], 0.45), mx(hz, sky[2], 0.25)); if (L.far !== "fort") ridge(60, 12, 24, mx(hz, sky[2], 0.15), hz); }
      if (L.far === "trees") {
        const T = [1, 2, 3].map(k => makeTree(19, 27, k === 3 ? G.slim : G.tree, { seed: k })), U = [4, 5].map(k => makeTree(25, 37, G.tree, { seed: k }));
        for (let i = 0; i < 19; i++) tr(T[i * 5 % 3], i * 13 + 2, 60 + (i % 3), 0.42); for (let i = 0; i < 13; i++) if (i < 5 || i > 9) tr(U[i & 1], i * 21 - 4, 66 + (i * 7 % 3), 0.08);
      } else if (L.far === "peaks") {
        for (const [cx, h] of [[24, 40], [98, 52], [176, 44], [232, 50]]) for (let y = 0; y < h; y++) { const w = Math.round(y * 0.95 + h2(y, cx, 2) * 3), Y = 62 - h + y; for (let i = -w; i <= w; i++) { const lit = i < (h2(y >> 1, cx, 5) - 0.5) * 6, snow = y < h * 0.5 + Math.sin(i / 2.3) * 5; R(x, css(mx(hx(snow ? lit ? "#dce6ea" : "#8ca4bc" : lit ? "#647890" : "#40526e"), hz, 0.18)), cx + i, Y, 1, 1); } }
        const s = makeTree(17, 25, G.tree, { seed: 2 }); for (let i = 0; i < 17; i++) if (i % 4 !== 1) tr(s, i * 15, 63 + (i % 2), 0.2);
      } else if (L.far === "fort") {
        const c = hx("#6c4c48"), wall = (X, Y, w, h, q) => { for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const rw = y >> 2, b = (i + (rw & 1) * 4) >> 3; let k = 0.8 + h2(b + X, rw, 4) * 0.35 - (i / w) * q; if (y % 4 === 3 || (i + (rw & 1) * 4) % 8 === 7) k -= 0.2; if (y === 0) k += 0.3; R(x, css(mx(c.map(v => v * k), hz, 0.25)), X + i, Y + y, 1, 1); } };
        wall(0, 42, W, 22, 0); for (let i = 0; i < W; i += 9) wall(i, 38, 5, 4, 0); for (const [X, w, h] of [[10, 24, 34], [92, 30, 46], [204, 24, 36]]) { wall(X, 62 - h, w, h, 0.4); for (let i = 0; i < w - 2; i += 6) wall(X + i, 58 - h, 4, 4, 0); const m = X + (w >> 1); R(x, "#241818", m - 2, 70 - h, 4, 7); R(x, "#e0a050", m - 1, 72 - h, 2, 4); }
      } else {
        const th = key === "throne", b = th ? hx("#4c343c") : hx("#5c606c");
        for (let y = 0; y < 62; y++) for (let i = 0; i < W; i++) { const rw = Math.floor(y / 7), q = (i + (rw & 1) * 9) % 18; let k = 0.62 + h2(Math.floor((i + (rw & 1) * 9) / 18), rw, 6) * 0.22 - Math.abs(i - 120) / 420; if (y % 7 === 6 || q === 17) k -= 0.24; else if (y % 7 === 0) k += 0.1; R(x, css(b.map(v => v * k)), i, y, 1, 1); }
        for (const cx of [8, 62, 164, 218]) for (let i = 0; i < 15; i++) { const k = [0.3, 1, 1.35, 1.2, 0.9, 1.15, 1, 0.75, 0.95, 0.8, 0.6, 0.75, 0.55, 0.45, 0.25][i]; R(x, css(b.map(v => v * k)), cx + i, 0, 1, 62); if (i > 0 && i < 14) { R(x, css(b.map(v => v * (k + 0.25))), cx + i, 52, 1, 2); R(x, css(b.map(v => v * k * 0.8)), cx + i, 54, 1, 8); } }
        for (const cx of [37, 113, 193]) { R(x, "#0c0a10", cx, 6, 14, 40); for (let y = 8; y < 45; y++) R(x, css(mx(hx(th ? "#c87038" : "#8cacc8"), hx(th ? "#50202c" : "#2c4060"), y / 45)), cx + 2, y, 10, 1); R(x, "#0c0a10", cx + 6, 8, 2, 38); R(x, "#0c0a10", cx + 2, 24, 10, 1); x.globalAlpha = 0.07; for (let y = 0; y < 60; y++) R(x, th ? "#f0a060" : "#c0d8f0", cx + 2 + (y >> 1), 46 + y, 14 + (y >> 2), 1); x.globalAlpha = 1; }
        for (const cx of [86, 142]) { R(x, "#14080c", cx - 1, 4, 13, 36); vgrad(x, cx, 5, 11, 34, "#8c2c34", "#4c1820"); R(x, "#c09450", cx + 4, 15, 3, 9); R(x, "#c09450", cx + 2, 18, 7, 2); R(x, "#c09450", cx, 37, 11, 1); }
      }
      for (let y = 60; y < 112; y++) for (let i = 0; i < W; i++) { const q = (y - 60) / 52, z = 0.25 + q; let t = q * 0.85 + (fbm((i - 120) / (30 * z), 40 / z, 9) - 0.5) * 0.7; const dx = (i - 178) / 90, dy = (y - 66) / 26; t += Math.max(0, 0.35 - Math.hypot(dx, dy) * 0.35); let c = mx(gr[0], gr[1], Math.max(0, Math.min(1, Math.round(t * 9) / 9))); if (q < 0.12) c = mx(c, hz, 0.35 - q * 2.9);
        if (inside) { const gx = (i - 120) / z, gy = 50 / z; if (Math.abs(((gx % 34) + 34) % 34) < 0.9 / z || Math.abs(gy % 9) < 0.35 / z * 1.4) c = mx(c, bl[0], 0.7); } if (key === "throne" && Math.abs(i - 120) < 14 + (y - 60) * 0.9) { const e = 14 + (y - 60) * 0.9 - Math.abs(i - 120); c = e < 2 ? hx("#a07838") : mx(hx("#5c1822"), hx("#8c2c38"), q); } R(x, css(c), i, y, 1, 1); }
      if (!inside) for (let n = 0; n < 230; n++) { const q = Math.pow(h2(n, 1, 5), 1.3), y = 62 + Math.floor(q * 48), i = Math.floor(h2(n, 2, 5) * W), k = 1 + Math.round(q * 3); R(x, css(bl[0]), i, y, k + 1, 1); for (let b = 0; b <= k; b++) R(x, css(b & 1 ? bl[1] : mx(bl[0], bl[1], 0.5)), i + b, y - 1 - ((b * 3 + n) % (k + 1)), 1, 1 + ((b * 3 + n) % (k + 1))); }
      for (let i = 0; i < 30; i += 2) { x.fillStyle = `rgba(4,6,14,${0.2 * (1 - i / 30) ** 1.5})`; x.fillRect(i, 0, 2, 112); x.fillRect(W - 2 - i, 0, 2, 112); }
    });
    BATTLE_PLAT[key] = [[46, 9], [56, 11]].map(([rx, ry], n) => { const pl = S(L.plat), c = mk(rx * 2 + 4, ry * 2 + 9, x => { for (let y = 0; y < ry * 2 + 9; y++) for (let i = 0; i < rx * 2 + 4; i++) { const dx = (i - rx - 1.5) / rx, d = Math.hypot(dx, (y - ry - 2) / ry), e = Math.hypot(dx, (y - ry - 6) / ry); if (d < 1 + Math.sin(i * 1.9) * 0.02) { const k = 1.1 - d * 0.7 + (h2(i >> 1, y, n + 3) - 0.5) * 0.35 - dx * 0.25; R(x, css(d > 0.93 ? pl[0] : d > 0.86 ? pl[2] : mx(pl[1], pl[2], Math.max(0, Math.min(1, Math.round(k * 5) / 8)))), i, y, 1, 1); } else if (e < 1) R(x, css(pl[0].map(v => v * (0.55 + h2(i >> 1, y >> 1, 3) * 0.3))), i, y, 1, 1); } }); c.rx = rx; c.ry = ry; return c; });
  }
};

// ---------------------------------------------------------------- standing props
const OL = "#1a161c";
drawLamp = function (c, X, Y) { R(c, OL, X + 6, Y - 8, 4, 22); R(c, "#5c6470", X + 7, Y - 8, 1, 21); R(c, "#363c48", X + 8, Y - 8, 1, 21); R(c, OL, X + 4, Y + 11, 8, 4); R(c, "#5c6470", X + 5, Y + 12, 6, 1); R(c, "#363c48", X + 5, Y + 13, 6, 1);
  R(c, OL, X + 3, Y - 18, 10, 11); R(c, "#e0a048", X + 4, Y - 16, 8, 8); R(c, "#f8d888", X + 5, Y - 15, 5, 5); R(c, "#ffffff", X + 5, Y - 15, 2, 2); R(c, OL, X + 2, Y - 19, 12, 3); R(c, "#747c88", X + 3, Y - 19, 10, 1); R(c, OL, X + 5, Y - 21, 6, 2); R(c, "#5c6470", X + 6, Y - 20, 4, 1); };
const flame = (c, X, Y, t) => { const f = Math.floor(t / 130) % 3, w = [[0, 2, 4, 6, 8, 8, 8, 6], [2, 2, 4, 6, 8, 8, 8, 6], [0, 2, 2, 6, 6, 8, 8, 6]][f]; w.forEach((v, j) => { const s = j < 4 ? [0, 1, -1][f] : 0; if (v) { R(c, "#d84c20", X + 8 - v / 2 + s, Y + j, v, 1); if (v > 3) R(c, "#f8a030", X + 9 - v / 2 + s, Y + j, v - 2, 1); if (j > 4) R(c, "#fff080", X + 6, Y + j, 4, 1); } }); };
drawBrazier = function (c, X, Y, t) { R(c, OL, X + 2, Y + 3, 12, 5); R(c, "#5c6470", X + 3, Y + 4, 10, 1); R(c, "#363c48", X + 3, Y + 5, 10, 2); R(c, OL, X + 5, Y + 8, 6, 7); R(c, "#363c48", X + 6, Y + 8, 4, 5); R(c, OL, X + 3, Y + 13, 10, 2); flame(c, X, Y - 4, t); };
drawCampfire = function (c, X, Y, t) { for (const [x, y] of [[1, 10], [11, 10], [3, 12], [9, 12]]) { R(c, OL, X + x, Y + y, 5, 4); R(c, "#80828a", X + x + 1, Y + y, 3, 2); R(c, "#54565e", X + x + 1, Y + y + 2, 3, 1); } R(c, "#4c3426", X + 4, Y + 10, 8, 2); flame(c, X, Y + 2, t); };
drawSign = function (c, X, Y) { R(c, OL, X + 6, Y + 10, 4, 6); R(c, "#5e4030", X + 7, Y + 10, 2, 5); R(c, OL, X + 1, Y + 1, 14, 11); R(c, "#a88458", X + 2, Y + 2, 12, 9); R(c, "#c4a478", X + 2, Y + 2, 12, 1); R(c, "#80603e", X + 2, Y + 9, 12, 2); for (const y of [4, 6]) R(c, "#4a3226", X + 4, Y + y, y === 4 ? 8 : 6, 1); };
drawBanner = function (c, b, cx, cy) { const X = b.x * TS - cx + 3, Y = b.y * TS - cy - 8; R(c, OL, X - 1, Y - 1, 12, 3); R(c, "#b89450", X, Y, 10, 1); R(c, OL, X, Y + 2, 10, 20); R(c, "#8c2830", X + 1, Y + 2, 8, 19); R(c, "#b04840", X + 1, Y + 2, 2, 19); R(c, "#581820", X + 8, Y + 2, 1, 19); R(c, "#d0a450", X + 3, Y + 8, 4, 6); R(c, "#8c2830", X + 4, Y + 10, 2, 2); R(c, "#d0a450", X + 1, Y + 19, 8, 1); };
drawGate = function (c, g, cx, cy, open) { const X = g.x * TS - cx, Y = g.y * TS - cy; R(c, OL, X, Y - 8, 32, 40); R(c, "#7c7e88", X + 1, Y - 7, 30, 38); R(c, "#4c4e58", X + 3, Y - 5, 26, 36); R(c, OL, X + 4, Y - 1, 24, 32); if (open) { R(c, "#201828", X + 5, Y, 22, 31); return; }
  for (let i = 0; i < 4; i++) { R(c, "#64462f", X + 5 + i * 6, Y, 5, 30); R(c, "#80603e", X + 5 + i * 6, Y, 1, 30); R(c, "#38261c", X + 10 + i * 6 - (i === 3 ? 2 : 0), Y, 1, 30); } for (const y of [5, 21]) { R(c, OL, X + 4, Y + y, 24, 4); R(c, "#6c7480", X + 4, Y + y + 1, 24, 1); R(c, "#3a404c", X + 4, Y + y + 2, 24, 1); } R(c, "#8c2830", X + 11, Y - 6, 10, 9); R(c, "#d0a450", X + 14, Y - 4, 4, 5); };
paintSoulStation = function (P, X, Y) {
  const box = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.set(X + x + i, Y + y + j, hx(c)); };
  box(1, 9, 14, 7, OL); box(2, 9, 12, 3, "#e8f0f8"); box(2, 12, 12, 3, "#a8b8d0"); box(2, 14, 12, 1, "#7888a8"); box(4, 5, 8, 5, OL); box(5, 5, 6, 5, "#c8d4e8"); box(5, 5, 2, 5, "#ffffff"); box(5, 12, 6, 2, "#30b8b0"); box(6, 12, 2, 1, "#a0fff0");
  for (let y = -8; y < 5; y++) for (let x = 2; x < 14; x++) { const d = Math.abs(x - 7.5) / 5 + Math.abs(y + 1.5) / 6.5; if (d <= 1) P.set(X + x, Y + y, hx(d > 0.8 ? "#185868" : x < 7 && y < 0 ? "#d8fff8" : x + y < 9 ? "#60e8d8" : "#28a8b0")); }
};

// ---------------------------------------------------------------- rooms: the dark timber halls, graded with the rest
const _room = paintInfirmary;
paintInfirmary = function (map) { const r = _room(map); grade(r.ground, 0.9, 1.08); return r; };

// ---------------------------------------------------------------- title
drawTitle = function (c, t, menu, cur, bare) {
  ["#0e0c18", "#1a1424", "#2e1c2e", "#4c2834", "#74383a", "#a05840", "#c88a54"].forEach((k, i) => R(c, k, 0, i * 18, W, H));
  const disc = (cx, cy, r, k) => { for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); R(c, k, cx - w, cy + y, w * 2 + 1, 1); } };
  disc(120, 104, 34, "#d0904c"); disc(120, 104, 30, "#ecc888");
  for (let i = 0; i < 18; i++) R(c, i % 3 ? "#f8d8c0" : "#ffffff", Math.floor(h2(i, 4, 1) * W), Math.floor(h2(i, 5, 1) * 34), 1, 1);
  const K = "#140e18", K2 = "#34202c";                                                       // the citadel against the sun
  for (const [x, y, w] of [[104, 82, 32], [96, 98, 48], [112, 68, 16]]) { R(c, K, x, y, w, 70); R(c, K2, x, y, 3, 70); for (let i = 0; i < w; i += 6) R(c, K, x + i, y - 3, 4, 3); }
  for (const x of [92, 142]) { R(c, K, x, 88, 9, 60); for (let i = 0; i < 9; i++) R(c, K, x + 4 - (i >> 1), 79 + i, 1 + (i >> 1) * 2, 1); } for (let i = 0; i < 12; i++) R(c, K, 120 - (i >> 1), 56 + i, 1 + (i >> 1) * 2, 1);
  for (const [x, y] of [[118, 76], [112, 92], [126, 92], [95, 96], [145, 96], [104, 108], [134, 108]]) R(c, Math.sin(t / 500 + x) > -0.6 ? "#f0b858" : "#7c4a2c", x, y, 3, 4);
  for (let x = 0; x < W; x++) { const y = 122 + Math.round(Math.sin(x / 23) * 4 + Math.sin(x / 9) * 1.5); R(c, "#20141f", x, y, 1, H); }
  const tw = Math.floor(t / 60) % 64; if (!drawTitle.tree) drawTitle.tree = [makeTree(27, 38, S(["#06070c", "#0a0b12", "#0e0f18", "#13141e", "#1a1a26", "#262230", "#38303c"])), makeTree(21, 30, S(["#120d16", "#18111c", "#1e1622", "#281c2a", "#342432", "#48303a", "#644244"]))].map(T => mk(T.w, T.h, x => { for (let j = 0; j < T.h; j++) for (let i = 0; i < T.w; i++) { const k = T.px[j * T.w + i]; if (k) R(x, `rgb(${k})`, i, j, 1, 1); } }));
  for (let i = -1; i < 14; i++) c.drawImage(drawTitle.tree[1], i * 20 - (tw >> 1) % 20, 122 + (i & 1) * 3); for (let i = -1; i < 12; i++) c.drawImage(drawTitle.tree[0], i * 25 - tw % 25, 136);
  if (bare) return;
  const logo = (s, y, sc, fill, edge) => { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1], [0, 2], [1, 2], [-1, 2], [0, 3]]) bigText(c, s, 120 + dx * 2, y + dy * (sc > 1 ? 2 : 1), sc, edge, null); bigText(c, s, 120, y, sc, fill, null); };
  logo("POKEMON?", 14, 3, "#e0b868", "#2a1016"); bigText(c, "SLAY THE LORD", 121, 48, 1, "#0a0608", "#0a0608"); bigText(c, "SLAY THE LORD", 120, 47, 1, "#f0e6d4", "#1c0c12");
  if (!menu) { if (Math.floor(t / 500) % 2) bigText(c, Sound.ready ? "PRESS A" : "PRESS A / TAP TO START", 120, 143, 1, "#ffffff", "#281038"); return; }
  frameBox(c, 80, 104, 80, 10 + menu.length * 14); menu.forEach((o, i) => { drawText(c, o, 98, 112 + i * 14); if (i === cur) cursor(c, 88, 112 + i * 14); });
};
cloudTex = () => CLOUD_TEX || (CLOUD_TEX = mk(320, 224, x => { x.fillStyle = "rgba(20,40,80,.10)"; for (const [cx, cy, s] of [[70, 60, 1], [230, 150, 1.2]]) { x.beginPath(); for (const [a, b, r] of [[0, 0, 26], [-26, 6, 18], [27, 6, 20], [48, 10, 11], [-44, 10, 10]]) { x.moveTo(cx + a * s + r * s, cy + b * s); x.ellipse(cx + a * s, cy + b * s, r * s, r * s * 0.6, 0, 0, 7); } x.fill(); } }));

drawSquad = function (ctx, sel, prompt) {
  drawDossierBg(ctx, 0, ""); const pitch = squadPitch(), rh = pitch - 2, ic = pitch > 24 ? 32 : 24, y2 = pitch > 24 ? 16 : 12;
  for (let i = 0; i < Math.max(Game.cap(), Game.party.length); i++) {
    const m = Game.party[i], x = 4, y = 2 + i * pitch, on = i === sel, slab = (c, d) => { R(ctx, c, x + 1 + d, y + d, 230 - 2 * d, rh - 2 * d); R(ctx, c, x + d, y + 1 + d, 232 - 2 * d, rh - 2 - 2 * d); };
    if (!m) { slab("#2a3240", 0); slab("#141922", 1); _drawText(ctx, "- EMPTY SLOT -", x + 76, y + (rh >> 1) - 4, "#566074", null); continue; }
    const ko = m.hp <= 0; slab("#05070a", 0); slab(on ? "#c09450" : "#3c485c", 1); vgrad(ctx, x + 2, y + 2, 228, rh - 4, ko ? "#40202a" : on ? "#39404c" : "#252d3b", ko ? "#241218" : on ? "#222833" : "#151a24"); R(ctx, TYPE_COLOR[monType(m)], x + 2, y + 2, 2, rh - 4);
    ctx.drawImage(MON_ART[m.id].front, x + (32 - ic) / 2 + 1, y + (rh - ic) / 2 - 1, ic, ic);
    const T = (s, a, b) => _drawText(ctx, s, a, b, "#ece6da", "#05070a"); T(monName(m), x + 36, y + 3); T("Lv" + m.level, x + 112, y + 3);
    R(ctx, "#05070a", x + 145, y + 2, 52, 11); R(ctx, TYPE_COLOR[monType(m)], x + 146, y + 3, 50, 9); _drawText(ctx, monType(m).slice(0, 8), x + 148, y + 4, "#f8f8f8", null);
    hpBar(ctx, x + 50, y + y2 + 3, 80, m.hp / m.maxhp); const hp = `${m.hp}/${m.maxhp}`; if (pitch > 24) T(hp, x + 140, y + y2); else T(hp, x + 226 - textWidth(hp), y + 3); if (m.status) T("STN", pitch > 24 ? x + 200 : x + 140, y + y2);
  }
  frameBox(ctx, 0, 128, 240, 32); drawText(ctx, prompt, 10, 139);
};
