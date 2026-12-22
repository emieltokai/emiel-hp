// 広報の動画の共通の部品（人・小物・カメラ・文字）。1画面は 1080×1920 で、場面は下へ 1920 ずつ並べる
import { CAM, BOIL, layer, clear, line, fill, dab, ellipse, handCircle, smooth, xf, text, sx, sy } from './crayon.js';
import { group, clearGroup, part, tube, curve, knock } from './rig.js';
import { seg, ss, eio, back, lerp, clamp } from '/core/lib.js';
export { CAM, BOIL, line, fill, dab, ellipse, handCircle, smooth, xf, sx, sy, part, tube, curve, knock, seg, ss, eio, back, lerp, clamp };
export const P = { ink: '#4a3230', red: '#d9493f', orange: '#ef8f3c', yellow: '#f6cb45', green: '#6aaa55', teal: '#3f9e9a', sky: '#7fb6dd',
  pink: '#ee93a2', skin: '#f6cda9', hair: '#6b4330', violet: '#8a74b8', cream: '#f7e3b0' };
export const tw = t => Math.floor(t * 12 + 1e-6) / 12;
// ---- 部品 ----
export const at = (x, y, s = 1, r = 0, k = 1) => pts => xf(pts, { x, y, s, r, sx: k });
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const dense = (poly, n = 6) => poly.flatMap((a, i) => { const b = poly[(i + 1) % poly.length]; return Array.from({ length: n }, (_, k) => [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); });
export const F = (col, seed, o = {}) => ({ col, seed, p: .78, gap: 10, w: 13, over: 4, ang: .6, ...o });
export const O = (seed, o = {}) => ({ col: P.ink, w: 8, seed, p: .92, ...o });

// 人（顔の中心が原点、顔の半径 62）。hair: 'short' | 'bob'
export function person(C, o) {
  const { x, y, s = 1, seed = 10, ex = 'smile', shirt = P.yellow, stripe = P.orange, hair = 'short', hc = P.hair, hands = [[-70, 170], [70, 170]], legs = false, look = [0, 0], tilt = 0, bodyH = 150, bodyW = 62 } = o;
  const T = at(x, y, s, 0), H = at(x, y, s, tilt), sd = seed * 10, lw = { w: 7.5 };
  if (legs) for (const k of [-1, 1]) {
    part(C, T(tube([[k * 26, 55 + bodyH - 20], [k * 28, 55 + bodyH + 70]], 34, 30)), F(P.sky, sd + 1), O(sd + 2 + k, lw));
    part(C, T(ellipse(k * 36, 55 + bodyH + 78, 30, 16, 20)), F(P.red, sd + 3), O(sd + 5 + k, lw));
  }
  if (hair === 'bob') part(C, H(smooth([[-76, 50], [-82, -20], [-50, -76], [0, -86], [50, -76], [82, -20], [76, 50], [40, 66], [-40, 66]], 6)), F(hc, sd + 6, { p: .88, ang: 1.3 }), O(sd + 7, lw));
  const body = T(smooth([[-34, 52], [34, 52], [bodyW, 90], [bodyW + 12, 55 + bodyH], [0, 62 + bodyH], [-bodyW - 12, 55 + bodyH], [-bodyW, 90]], 5));
  part(C, body, F(shirt, sd + 8), O(sd + 9, lw));
  if (stripe) for (const v of [.42, .68]) line(C.f, T([[-bodyW - 2, 52 + bodyH * v], [0, 58 + bodyH * v], [bodyW + 2, 52 + bodyH * v]]), { col: stripe, w: 15, p: .9, seed: sd + 12 + v * 10 });
  hands.forEach((h, i) => {
    const k = i ? 1 : -1, a = [k * (bodyW - 8), 92], m = [lerp(a[0], h[0], .5) + k * 16, lerp(a[1], h[1], .5) + 12];
    part(C, T(tube(curve([a, m, h]), 34, 28)), F(shirt, sd + 14 + i), O(sd + 16 + i, lw));
    part(C, T(ellipse(h[0], h[1], 19, 19, 18)), F(P.skin, sd + 18 + i, { p: .6 }), O(sd + 20 + i, lw));
  });
  if (hair !== 'bob') for (const k of [-1, 1]) part(C, H(ellipse(k * 66, 6, 14, 17, 16)), F(P.skin, sd + 22, { p: .6 }), O(sd + 23 + k, lw));
  part(C, H(ellipse(0, 0, 66, 62, 44)), F(P.skin, sd + 25, { p: .55, gap: 9 }), O(sd + 26, lw));
  const top = hair === 'bob'
    ? [[-70, 8], [-70, -34], [-40, -70], [0, -78], [40, -70], [70, -34], [70, 8], [54, -16], [20, -30], [-22, -30], [-54, -16]]
    : [[-70, 0], [-72, -36], [-52, -70], [-18, -84], [2, -98], [16, -84], [50, -72], [72, -36], [70, 0], [56, -22], [36, -12], [18, -28], [-2, -14], [-22, -28], [-40, -12], [-56, -22]];
  part(C, H(smooth(top, 4)), F(hc, sd + 28, { p: .9, gap: 8, ang: 1.2 }), O(sd + 29, { w: 6, col: hc }));
  // 顔
  const [lx, ly] = look, big = ex === 'surprised';
  for (const k of [-1, 1]) {
    const ex0 = k * 24 + lx, ey = 6 + ly;
    if (ex === 'joy') line(C.l, H([[ex0 - 11, ey + 5], [ex0 - 4, ey - 6], [ex0 + 4, ey - 6], [ex0 + 11, ey + 5]]), O(sd + 30 + k, { w: 6.5 }));
    else {
      const r = big ? 10.5 : 7.5;
      part(C, H(ellipse(ex0, ey, r * .85, r * 1.1, 16)), { col: P.ink, p: 1, gap: 3.2, w: 6, over: .5, seed: sd + 32 + k, ang: 1.3 }, O(sd + 34 + k, { w: 4.5 }), { occ: false });
      dab(C.l, ...H([[ex0 + 2.5, ey - 3.5]])[0], 2.6 * s, { col: '#fffaf0', p: 1, gap: 2, w: 3, seed: sd + 36 });
    }
    if (big || ex === 'sad') line(C.l, H(big ? [[ex0 - 10, ey - 25], [ex0 + 10, ey - 25]] : [[ex0 - 10, ey - 16 - k * 5], [ex0 + 10, ey - 16 + k * 5]]), O(sd + 38 + k, { w: 5 }));
    dab(C.f, ...H([[k * 42 + lx * .6, 27]])[0], 11 * s, { col: P.pink, p: .8, seed: sd + 40 + k, sq: .75 });
  }
  const mx = lx, my = 32 + ly;
  if (ex === 'joy') part(C, H(smooth([[mx - 16, my - 5], [mx, my - 2], [mx + 16, my - 5], [mx + 9, my + 12], [mx - 9, my + 12]], 4)), { col: P.red, p: .95, gap: 4, w: 6, over: 0, seed: sd + 44 }, O(sd + 45, { w: 5 }), { occ: false });
  else if (big) part(C, H(ellipse(mx, my + 4, 7, 9, 16)), { col: P.red, p: .9, gap: 4, w: 5, over: 0, seed: sd + 44 }, O(sd + 45, { w: 5 }), { occ: false });
  else line(C.l, H(curve(ex === 'sad' ? [[mx - 13, my + 8], [mx, my - 3], [mx + 13, my + 8]] : [[mx - 13, my - 2], [mx, my + 9], [mx + 13, my - 2]])), O(sd + 46, { w: 5.5 }));
}

export function block(C, x, y, w, h, col, seed, r = 0) {
  part(C, xf(dense(rect(-w / 2, -h / 2, w, h)), { x, y, r }), F(col, seed), O(seed + 1));
}
export function bowl(C, x, y, s, seed, steam = 0) {
  const T = at(x, y, s);
  part(C, T(smooth([[-58, -4], [-44, -40], [0, -56], [44, -40], [58, -4]], 5)), F('#fffaf0', seed, { p: .9 }), O(seed + 1, { w: 6.5 }));
  part(C, T([...ellipse(0, -4, 66, 62, 26, 0, Math.PI)]), F(P.red, seed + 2), O(seed + 3, { w: 7 }));
  part(C, T(dense(rect(-24, 54, 48, 12), 3)), F(P.red, seed + 4), O(seed + 5, { w: 6 }));
  if (steam) for (const k of [-1, 0, 1]) line(C.l, T(curve([[k * 26, -72], [k * 26 + 10, -90], [k * 26 - 8, -106], [k * 26 + 4, -124]])), { col: P.sky, w: 6, p: .7 * steam, seed: seed + 8 + k });
}

// 花まる：うずまき → 花びら
export function hana(C, x, y, r, f) {
  const sp = []; for (let a = 0; a <= 1; a += .012) { const q = a * Math.PI * 4.4; sp.push([x + Math.cos(q) * r * .62 * (1 - a * .8 + 0), y + Math.sin(q) * r * .62 * (1 - a * .8)]); }
  line(C.l, sp.reverse(), { col: P.red, w: 12, p: 1, seed: 701, draw: seg(f, 0, .6), wob: .6 });
  const pet = []; for (let a = 0; a <= 1.02; a += .01) { const q = a * Math.PI * 2; const rr = r * (.8 + .22 * Math.abs(Math.sin(q * 3.5))); pet.push([x + Math.cos(q) * rr, y + Math.sin(q) * rr]); }
  line(C.l, pet, { col: P.red, w: 11, p: 1, seed: 703, draw: seg(f, .5, 1), wob: .6 });
}
export function word(L, s, x, y, size, col, reveal, seed) {
  text(L, s, sx(x), sy(y), { font: 'Yomogi', size: size * CAM.s, col, reveal, seed, stroke: size * CAM.s * .06, p: 1 });
}


// ---- 追加の小物 ----
export const ground = (BG, x, y, rx, ry, seed = 21, col = P.green) => { fill(BG, ellipse(x, y, rx, ry, 40), F(col, seed, { p: .5, gap: 14, w: 18, boil: 0 })); };
// ふきだし。k=出かた（0〜1）、tail=しっぽの先
export function bubble(C, x, y, rx, ry, k, seed, col = P.teal, tailTo = null, fillCol = '#fffaf0') {
  if (k <= 0) return; const q = back(k);
  let e = ellipse(x, y, rx * q, ry * q, 60);
  if (tailTo) { const a = Math.atan2((tailTo[1] - y) / ry, (tailTo[0] - x) / rx); const n = 60;
    e = []; for (let i = 0; i <= n; i++) { const b = a + .13 + (Math.PI * 2 - .26) * i / n; e.push([x + Math.cos(b) * rx * q, y + Math.sin(b) * ry * q]); } e.push([lerp(x, tailTo[0], q), lerp(y, tailTo[1], q)]); }
  part(C, e, F(fillCol, seed, { p: .75 }), O(seed + 1, { col, w: 10 }));
}
export function car(C, x, y, s, seed, col = P.sky) {
  const T = at(x, y, s);
  part(C, T(smooth([[-170, 40], [-172, -30], [-120, -44], [-84, -120], [90, -124], [150, -40], [172, -10], [172, 40]], 5)), F(col, seed), O(seed + 1));
  part(C, T(smooth([[-100, -44], [-72, -102], [-6, -104], [-6, -44]], 4)), F('#fffaf0', seed + 2, { p: .9 }), O(seed + 3, { w: 6 }));
  part(C, T(smooth([[14, -44], [14, -104], [82, -104], [126, -44]], 4)), F('#fffaf0', seed + 4, { p: .9 }), O(seed + 5, { w: 6 }));
  for (const k of [-96, 96]) { part(C, T(ellipse(k, 46, 34, 34, 24)), F(P.ink, seed + 6, { p: .9 }), O(seed + 7 + k)); part(C, T(ellipse(k, 46, 14, 14, 16)), F('#fffaf0', seed + 8, { p: .9 }), O(seed + 9 + k, { w: 5 })); }
}
export function house(C, x, y, s, seed) {
  const T = at(x, y, s);
  part(C, T(dense(rect(-190, -150, 380, 300), 8)), F(P.cream, seed, { p: .85 }), O(seed + 1));
  part(C, T(dense([[-240, -140], [0, -320], [240, -140]], 8)), F(P.red, seed + 2), O(seed + 3));
  part(C, T(smooth([[-50, 150], [-50, -10], [0, -50], [50, -10], [50, 150]], 4)), F(P.orange, seed + 4), O(seed + 5));
  for (const k of [-125, 125]) part(C, T(dense(rect(k - 42, -70, 84, 80), 5)), F(P.sky, seed + 6), O(seed + 7 + k, { w: 7 }));
  part(C, T(ellipse(0, -205, 34, 34, 24)), F(P.yellow, seed + 10), O(seed + 11, { w: 6 }));
}
export function table(C, y, seed) {
  part(C, smooth([[70, y], [1010, y], [1030, y + 70], [50, y + 70]], 4), F(P.cream, seed, { p: .85, gap: 12, w: 15 }), O(seed + 1));
  for (const lx of [150, 930]) part(C, dense(rect(lx - 22, y + 75, 44, 150), 4), F(P.cream, seed + 4 + lx, { p: .85 }), O(seed + 6 + lx));
}
export const CHILD = { seed: 3 }, MOM = { seed: 7, hair: 'bob', hc: '#4d3a44', shirt: P.teal, stripe: null, bodyH: 180 };
export const hop = (u, t0, n = 2, h = 46) => u >= t0 && u < t0 + .6 * n ? -Math.abs(Math.sin((u - t0) * Math.PI / .6)) * h : 0;

// 動画を組み立てる。stops=[[着く時刻, 場面の番号], …]、words は場面の中の高さ（画面の中心が 0）
export function makeFilm({ DUR, WORDS, EV, stops, scenes, zoom = [], move = 1.25 }) {
  const BG = layer(), TX = layer(), G = [group(), group(), group()], yc = i => 960 + 1920 * i;
  const W = WORDS.map((w, i) => ({ id: 'w' + i, x: 540, ...w, y: yc(w.n) + w.y }));
  const cam = t => {
    let y = yc(0); for (const [a, i] of stops) y = lerp(y, yc(i), eio(seg(t, a - move, a)));
    let s = 1; for (const [a, b, k] of zoom) s *= 1 + k * ss(seg(t, a, a + .5)) * (1 - ss(seg(t, b - .5, b)));
    CAM.x = 540; CAM.y = y; CAM.s = s * (1 + .025 * ss(seg(t, stops[stops.length - 1][0], DUR)));
  };
  const frame = (comp, t) => {
    const cov = t >= 1000; if (cov) t -= 1000;                      // 1000秒を足すと、表紙（一覧で切れないよう、少し引いた絵）
    cam(t); if (cov) CAM.s = .8; clear(BG); clear(TX); comp.paperCam(CAM.x, CAM.y, CAM.s); comp.begin();
    const u = tw(t);
    stops.forEach(([a, i], k) => {                                   // 場面をつなぐ、クレヨンの線
      const y0 = yc(i - 1) + 690, d = k % 2 ? -1 : 1, q = seg(t, a - move - .1, a - .1); if (q <= 0) return;
      line(BG, curve([[540, y0], [540 + 330 * d, y0 + 110], [540 - 60 * d, y0 + 250], [540 - 420 * d, y0 + 330], [540 - 380 * d, y0 + 470]], 14), { col: P.orange, w: 13, seed: 501 + k, p: .85, draw: q, boil: .6 });
    });
    scenes.forEach((f, i) => { if (Math.abs(CAM.y - yc(i)) > 1960) return; G.forEach(clearGroup); f(u, G, BG, yc(i)); comp.crayon(BG.c); clear(BG); G.forEach(g => comp.group(g)); });
    for (const w of W) if (t >= w.a && Math.abs(sy(w.y) - 960) < 1150) word(TX, w.s, w.x, w.y, w.size, w.col || P.ink, seg(u, w.a, w.b ?? w.a + .5), 900 + w.y);
    comp.crayon(TX.c); comp.finish({ vig: .2 });
  };
  const TEXTS = t => { cam(t); return W.filter(w => t >= w.a && sy(w.y) > 40 && sy(w.y) < 1900).map(w => { const h = w.s.length * w.size * CAM.s / 2; return { id: w.id, text: w.s, x0: sx(w.x) - h, x1: sx(w.x) + h, y0: sy(w.y) - w.size * CAM.s, y1: sy(w.y) + 8 }; }); };
  const ev = [...EV, ...stops.map(([a]) => ({ t: +(a - move).toFixed(2), type: 'line', d: move })), ...W.map(w => ({ t: w.a, type: 'write', d: .5 }))].sort((a, b) => a.t - b.t);
  return { DUR, EV: ev, TEXTS, frame };
}
export const brand = (n, a) => [{ n, s: '東海市の児童発達支援', y: 450, size: 76, a }, { n, s: 'エミエル', y: 602, size: 140, col: P.orange, a: a + .4 }];
