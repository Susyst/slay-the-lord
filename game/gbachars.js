// People in the DS-era overworld manner: a big round head on a small square body, tall two-tone eyes, four-step
// shading and a near-black outline. Every part is a hand-set stamp; motion only moves the stamps.
// H h i j hair or hood (light to dark), S s skin, F f ear, K lash, W E e eye, Z hood trim, A a z scarf, M m n armour,
// T t u tunic, P p q trousers, B b boots, G g gloves, R r crest, L belt, Y buckle, C c d cloak, o outline.
const half = s => pat(s).map(r => r + [...r].reverse().join(""));
const HD = {
  bare: { front: half(`
.....ooo
...oohHH
..oihHHH
..oihHhH
..oihhHh
..oijhhj
..ojijsj
..oojsSs
...osKSS
...osESS
...oosSS
....ooss`), back: half(`
.....ooo
...oohHH
..oihHHH
..oihHHh
..oihhHh
..oiihhh
..oiihih
..ojiihi
..ojjihj
...ojjij
....oojj
....ooss`), side: pat(`
.....ooooo......
...oohHHhoo.....
..oihHHHHhho....
..oihHHhHhhio...
..oihhHhhhhio...
..oiihhhijhjo...
..ojiihijsSSo...
..oojiijosSKo...
...ojjiosSSEo...
....ooosfSSSo...
......osssSo....
......ooooo.....`) },
  hood: { front: half(`
......oo
....oohH
...ohHHh
..oihHHh
..oihHhi
.oiihhoo
.oiihooo
.oiioDDD
.ojioDKD
.ojiosEs
..ojjosS
...oojZZ`), back: half(`
......oo
....oohH
...ohHHH
..oihHHh
..oihHHh
.oiihhHh
.oiihhhh
.oiiihhi
.ojiihii
.ojjiihi
..ojjiij
...oojjj`), side: pat(`
....ooo.........
...ohHhooo......
..oihHHHhhoo....
..oihHHhhhhio...
..oihhHhhhiiio..
.oiihhhhhiiooo..
.oiihhhhiioooo..
.oiihhhiiioDDDo.
.ojiihhiiioDKDo.
.ojjiiiiijosESo.
..ojjjiiijosSo..
...ooojjjjZZo...`) },
  helm: { front: half(`
.......R
.....ooR
...oomMR
..onmMMo
..onmMMm
..onmmmm
..onnnnn
..onoooo
..onoKEK
..onnooo
...onmno
....oooo`), back: half(`
.......R
.....ooR
...oomMR
..onmMMR
..onmMmR
..onmmmr
..onnmmr
..onnmmr
..onnnmo
..onnnnm
...onnnn
....oooo`), side: pat(`
....oRRRoo......
...oRRooRRRo....
...oromMMoRRo...
..oonmMMMMooo...
..onmmMMMmmno...
..onmmmmmmnno...
..onnmmmnnnno...
..onnmmoooooo...
..onnnmoKKEKo...
..onnnmmooooo...
...onnnmmnno....
....ooooooo.....`) },
};
HD.spiky = { front: [...half(`
...o.oo.
..ohoHho
..ohHHHH
.oihHhHH
..oihhHh`), ...HD.bare.front.slice(5)], back: [...half(`
...o.oo.
..ohoHho
..ohHHHH
.oihHhHH
..oihhHh`), ...HD.bare.back.slice(5)], side: [...pat(`
....oo.oo.oo....
..oohHohHohho...
..ohHHHHHHhhoo..
.oihHHhHHhhhio..
..oihhHhhhhio...`), ...HD.bare.side.slice(5)] };
const BD = {
  front: half(`
....ooss
...oTTTs
...oMMMM
...oMMMm
...omMMm
...ommmn
...onmnn
....oLLL
...oTTtt
...otttu
...oouou`), back: half(`
....ooss
...oTTTT
...oTTTt
...oTTtt
...otTtt
...otttu
...ouutu
....oLLL
...oTTtt
...otttu
...oouuu`), side: pat(`
.....oossoo.....
.....oTTMMo.....
.....oTMMMMo....
.....oTMMMmo....
.....otMMmno....
.....otmmmno....
.....ounnnno....
.....oLLLLYo....
.....oTtTtto....
.....otttuuo....
.....ooouuoo....`),
  cloakFront: half(`
..oC....
..oCo...
..oCo...
..oCc...
.oCCc...
.oCcc...
.oCcc...
.oCcd...
.occd...
.oCcd...
.occdo..
.ocddo..
.odddo..
..ooo...`), cloakBack: half(`
...ooCCC
..oCCCCC
..oCCCcC
..oCCCcC
..oCCcCC
.ocCCcCC
.ocCCcCc
.ocCcCCc
.ocCcCCc
.occcCcd
.occdCcd
.odcdccd
.oddddcd
..oooooo`), cloakSide: pat(`
....oCCCo.......
...oCCCco.......
...oCCcco.......
...oCCccdo......
..oCCcccdo......
..oCCccddo......
..oCcccdo.......
..oCccddo.......
.ocCccddo.......
.ocCcddo........
.occcddo........
.odcdddo........
.odddddo........
..ooooo.........`),
  mantle: half(`
....oCCc
..oCCCcc
.oCCCccd
.occcddo
..oooo..`), mantleSide: pat(`
.....oCCcco.....
....oCCCcccdo...
....oCCcccddo...
....occcdddo....
.....oooooo.....`),
  arm: pat(`
.oo.
oTTo
oTto
oTuo
omno
oGgo
.oo.`), armM: pat(`
.oo.
oMMo
omno
oTuo
omno
oGgo
.oo.`),
  leg: pat(`
oPPpo
oPpqo
oPpqo
oPpqo
oPqqo
oBBbo
oBBbo
oBbbo
.ooo.`), legS: pat(`
oPPpo.
oPpqo.
oPpqo.
oPpqo.
oPqqo.
oBBbo.
oBBbo.
oBBBbo
.oooo.`),
};
const BRIGHT = {}, hexOf = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
// lift one of the old dark ramps into daylight: set the brightness of its base, push its colour, then rebuild four steps
function vivid(ramp, lum = 120, sat = 1.6) {
  const id = ramp[1] + lum + sat; if (BRIGHT[id]) return BRIGHT[id];
  let c = rgb(ramp[1]); const L = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11, k = (lum * 0.7 + L * 0.6) / Math.max(L, 12); c = c.map(v => v * k); const m = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; c = c.map(v => m + (v - m) * sat);
  const st = (f, w, b) => hexOf(c.map((v, i) => v * f + w + (i === 2 ? b : 0)));
  return BRIGHT[id] = [st(1.32, 22, -6), st(1.04, 4, 0), st(0.74, 0, 6), st(0.46, 0, 12)];
}
const bright = (r, k = 1.5) => vivid(r, 80 * k, 1.4);
function gbaLookColors(L) {
  const cl = vivid(L.cloak || L.tunic, 72, 1.5), hr = L.head === "hood" ? cl : vivid(L.hair, Math.min(96, 24 + rgb(L.hair[1])[0] * 0.68), 1.25), sk = L.skin, ar = vivid(L.armor, 106, 1.25), tu = vivid(L.tunic, 78, 1.45), pa = vivid(L.pants, 58, 1.35), bo = vivid(RAMP.boots, 56, 1.5), gl = vivid(RAMP.leather, 76, 1.35), ac = L.accent ? vivid(L.accent, 88, 1.25) : cl, cr = vivid(L.crest, 88, 1.3);
  const S1 = rgb(sk[0]).map((v, i) => v * 0.98 + [2, -2, -4][i]), S2 = rgb(sk[0]).map((v, i) => v * [0.94, 0.8, 0.74][i]), S3 = rgb(sk[0]).map((v, i) => v * [0.7, 0.54, 0.54][i]);
  return { o: "#120f18", H: hr[0], h: hr[1], i: hr[2], j: hr[3], S: hexOf(S1), s: hexOf(S2), F: hexOf(S1), f: hexOf(S2), D: hexOf(S3), K: "#201828", W: "#ffffff", E: L.head === "helm" ? L.eyes : L.head === "hood" ? L.eyes : "#2c3444", e: "#405080", Z: L.accent ? ac[1] : cl[2],
    C: cl[1], c: cl[2], d: cl[3], A: ac[0], a: ac[1], z: ac[2], M: ar[0], m: ar[1], n: ar[2], T: tu[0], t: tu[1], u: tu[2], P: pa[0], p: pa[1], q: pa[2], B: bo[0], b: bo[2], G: gl[0], g: gl[2], R: cr[0], r: cr[2], L: "#40281e", Y: "#d0a450" };
}
function gbaFrame(L, K, dir, p, flash) {
  const c = document.createElement("canvas"); c.width = c.height = CW; const x = c.getContext("2d"), X0 = 16, Y0 = 14;
  // lean slides the lower rows of a stamp sideways: how a leg or an arm swings
  const st = (rows, dx, dy, flip, lean = 0) => rows.forEach((r, j) => { const sh = Math.round(lean * j / (rows.length - 1)); [...r].forEach((ch, i) => { if (ch === "." || !K[ch]) return; x.fillStyle = K[ch]; x.fillRect(X0 + dx + sh + (flip ? r.length - 1 - i : i), Y0 + dy + j, 1, 1); }); });
  const px = (a, b, col, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(X0 + a, Y0 + b, w, h); };
  const hd = L.head === "bare" && [0, 1, 4].some(i => L.hair === CHAR_OPTS.hair[i]) ? "spiky" : L.head;
  const by = p.by || 0, bx = p.bx || 0, arm = L.pauldron ? BD.armM : BD.arm, [l1, l2] = p.legs;
  const spear = () => {
    if (!L.weapon || !p.sp) return; const [x0, y0, x1, y1] = p.sp, vert = x0 === x1, dr = Math.sign(vert ? y1 - y0 : x1 - x0), n = Math.abs(vert ? y1 - y0 : x1 - x0);
    const q = (a, s, col) => vert ? px(x0 + s, y0 + dr * a, col) : px(x0 + dr * a, y0 + s, col);
    for (let a = 0; a <= n - 6; a++) { q(a, -1, K.o); q(a, 1, K.o); q(a, 0, a % 5 === 4 ? "#46301f" : "#8c6844"); }
    for (const [a, w] of [[6, 1], [5, 1], [4, 1], [3, 1], [2, 1], [1, 0], [0, 0]]) for (let s = -w - 1; s <= w + 1; s++) q(n - a, s, Math.abs(s) > w ? K.o : a === 6 ? "#c09850" : s < 0 ? "#e4eaee" : s === 0 ? "#aab4c0" : "#66748a"); q(n + 1, 0, K.o);
  };
  if (dir === "side") {
    const leg = l => st(l[1] < 0 ? BD.legS.slice(1) : BD.legS, 5, 21, false, l[0]);
    st(BD.arm, 7, 13 + by, false, p.fa || 0); if (L.cloak) st(BD.cloakSide, bx, 12 + by, false, p.cl || 0);
    leg(l1); leg(l2); st(BD.side, bx, 12 + by);
    if (!p.front) spear(); st(HD[hd].side, bx + (p.hx || 0), by + (p.hy || 0)); if (L.beard) { px(8 + bx, 9 + by, K.h, 3, 1); px(8 + bx, 10 + by, K.i, 4, 1); px(8 + bx, 11 + by, K.i, 3, 1); }
    if (L.accent && hd !== "helm") { px(6 + bx, 12 + by, K.A, 5, 1); px(6 + bx, 13 + by, K.z, 5, 1); px(4 + bx + Math.round((p.cl || 0) / 2), 13 + by, K.a, 3, 1); px(3 + bx + Math.round((p.cl || 0) / 2), 14 + by, K.z, 2, 2); }
    if (p.front) spear(); st(arm, 6 + bx, 13 + by, false, p.na || 0); if (L.cloak && L.drape) st(BD.mantleSide, bx, 12 + by); if (L.accent && L.cloak && L.drape && hd !== "helm") { px(6 + bx, 12 + by, K.A, 5, 1); px(6 + bx, 13 + by, K.z, 5, 1); }
  } else {
    const back = dir === "back", leg = (l, at, fl) => st(l[1] < 0 ? BD.leg.slice(1) : BD.leg, at, 21, fl);
    if (!back && L.cloak) st(BD.cloakFront, 0, 13 + by); if (back) spear();
    leg(l1, 4, false); leg(l2, 7, true);
    st(BD[dir], bx, 12 + by); if (!back) px(7 + bx, 19 + by, K.Y, 2, 1);
    st(arm, 1 + bx, 13 + by + (p.la || 0)); st(arm, 11 + bx, 13 + by + (p.ra || 0), true); if (!back && L.cloak && L.drape) st(BD.mantle, bx, 12 + by);
    if (back && L.cloak) st(BD.cloakBack, bx, 12 + by);
    st(HD[hd][dir], bx + (p.hx || 0), by + (p.hy || 0));
    if (L.beard && !back) { px(4 + bx, 10 + by, K.i, 8, 1); px(5 + bx, 9 + by, K.i); px(10 + bx, 9 + by, K.i); px(5 + bx, 11 + by, K.h, 6, 1); px(6 + bx, 12 + by, K.i, 4, 1); px(7 + bx, 10 + by, K.f, 2, 1); }
    if (L.accent && hd !== "helm") { px(5 + bx, 12 + by, K.A, 6, 1); px(4 + bx, 12 + by, K.o); px(11 + bx, 12 + by, K.o); px(5 + bx, 13 + by, K.z, 6, 1); const sx = back ? 7 : 9; px(sx + bx, 14 + by, K.a, 2, back ? 6 : 3); px(sx + 1 + bx, 14 + by, K.z, 1, back ? 7 : 4); }
    if (!back) { spear(); if (L.weapon && p.sp) { const y = 17 + by + (p.la || 0); px(p.sp[0] - 1, y - 1, K.o, 4, 4); px(p.sp[0], y, K.G, 2, 2); } }
  }
  for (const [a, b, w, h] of p.sw || []) px(a, b, "#ffffff", w, h);
  if (flash) { x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(255,255,255,.75)"; x.fillRect(0, 0, CW, CW); }
  return c;
}
const GPOSE = (() => {
  const S0 = [[0, 0], [0, 0]], up = [1, 29, 1, 1], F = o => ({ legs: S0, sp: up, ...o });
  const walk = [F({ legs: [[0, 0], [0, -1]], la: 1, ra: -1 }), F({ by: -1 }), F({ legs: [[0, -1], [0, 0]], la: -1, ra: 1 }), F({ by: -1 })];
  const run = [0, 1, 2, 3, 4, 5].map(i => F(i % 3 === 2 ? { by: -1 } : { legs: i < 3 ? [[0, 0], [0, -1]] : [[0, -1], [0, 0]], la: i < 3 ? 1 : -2, ra: i < 3 ? -2 : 1, by: i % 3 === 1 ? -1 : 0 }));
  const front = { idle: [F({}), F({ hy: 1 })], walk, run,
    attack: [F({ sp: [2, 7, 2, 25], by: -1 }), F({ sp: [2, 13, 2, 30], by: 1, hy: 1, sw: [[-1, 21, 1, 6], [5, 22, 1, 5]] }), F({ sp: [2, 9, 2, 27] })], hurt: [F({ by: -1, la: -2, ra: -2 })] };
  const bs = [14, 29, 14, 1], B = o => ({ ...o, sp: o.sp && o.sp !== up ? o.sp : bs });
  const back = { idle: front.idle.map(B), walk: walk.map(B), run: run.map(B), attack: [B({ legs: S0, sp: [13, 23, 13, 1], ra: -1 }), B({ legs: S0, sp: [13, 14, 13, -9], ra: -4, by: -1, sw: [[10, -8, 1, 5], [16, -7, 1, 4]] }), B({ legs: S0, sp: [13, 19, 13, -4], ra: -2 })], hurt: front.hurt.map(B) };
  const sp = [13, 29, 13, 1], D = o => ({ legs: [[-1, 0], [1, 0]], sp, ...o });
  const side = { idle: [D({}), D({ hy: 1 })],
    walk: [D({ legs: [[-4, 0], [4, 0]], na: 3, fa: -4 }), D({ legs: [[-1, -1], [0, 0]], by: -1 }), D({ legs: [[4, 0], [-4, 0]], na: -3, fa: 3 }), D({ legs: [[0, 0], [-1, -1]], by: -1 })],
    run: [D({ legs: [[-6, -1], [5, 0]], na: 5, fa: -5, bx: 1, cl: -4 }), D({ legs: [[-4, -1], [2, 0]], na: 2, fa: -2, bx: 1, by: -1, cl: -3 }), D({ legs: [[1, -1], [0, 0]], bx: 1, by: -1, cl: -2 }),
          D({ legs: [[5, 0], [-6, -1]], na: -4, fa: 4, bx: 1, cl: -4 }), D({ legs: [[2, 0], [-4, -1]], na: -2, fa: 2, bx: 1, by: -1, cl: -3 }), D({ legs: [[0, 0], [1, -1]], bx: 1, by: -1, cl: -2 })],
    attack: [D({ sp: [-7, 20, 15, 20], front: 1, na: -2, bx: -1 }), D({ legs: [[-5, 0], [4, 0]], sp: [4, 20, 30, 20], front: 1, na: 5, bx: 2, cl: -3, sw: [[21, 16, 6, 1], [22, 24, 5, 1]] }), D({ sp: [-2, 20, 22, 20], front: 1, na: 2, bx: 1 })], hurt: [D({ bx: -2, hx: -1, by: -1, na: -3 })] };
  return { down: ["front", front], up: ["back", back], right: ["side", side] };
})();
buildChar = function (o) {
  const L = resolveLook(o), K = gbaLookColors(L), out = {};
  for (const [dir, [view, anims]] of Object.entries(GPOSE)) { out[dir] = {}; for (const [a, list] of Object.entries(anims)) { out[dir][a] = []; for (const p of list) { out[dir][a].push(gbaFrame(L, K, view, p)); if (a === "hurt") out[dir][a].push(gbaFrame(L, K, view, p, true)); } } }
  out.left = {}; for (const [a, list] of Object.entries(out.right)) out.left[a] = list.map(c => { const m = document.createElement("canvas"); m.width = m.height = CW; const x = m.getContext("2d"); x.translate(CW, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return m; });
  return out;
};
