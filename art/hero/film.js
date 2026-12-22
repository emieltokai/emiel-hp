// トップの大きな絵：虹と園舎（ロゴと同じ赤い屋根・時計・にこにこ顔）、積み木で遊ぶ男の子と女の子、くま・うさぎ・かめ・ひよこ、送迎バス、木、花
// パソコンは ?w=1600&h=1000。縦長（スマホ）は ?w=900&h=1100 で、子ども2人と園舎をまん中に大きく描く
import { layer, clear } from '../kit/crayon.js';
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P, F, fill, smooth, person, CAM, PAPER } = E;

// 置き場所：パソコン（横長）と スマホ（縦長）
function layout(W, H) {
  const cx = W / 2;
  if (W >= H) return {
    sky: H * .62, rb: [cx, H * .6, 520], hill: [[-60, H * .7], [W * .25, H * .6], [W * .55, H * .64], [W * .8, H * .58], [W + 60, H * .66]],
    path: [cx, H * .57, 260, 420, H * .8], sun: [cx - 640, 130, 56], clouds: [[cx + 560, 120, 1], [cx - 330, 90, .7]],
    trees: [[cx - 470, H * .62, 1.05], [cx + 480, H * .6, 1.15]], school: [cx, H * .34, 1],
    bus: [cx - 590, H * .79, .95], bear: [cx + 410, H * .74, .95], rabbit: [cx + 560, H * .8, .85], turtle: [cx - 330, H * .9, .8], chick: [cx + 300, H * .92, .75],
    flowers: [[cx - 700, H * .93, P.red], [cx - 440, H * .97, P.pink], [cx + 200, H * .99, P.violet], [cx + 680, H * .9, P.orange], [cx + 740, H * .97, P.pink], [cx - 160, H * .99, P.orange]],
    blocks: [cx, H * .86], kids: [[cx - 200, H * .64], [cx + 205, H * .64]], ks: .82,
    flies: [[cx - 210, H * .12, .3, 0], [cx + 330, H * .2, .26, 1], [cx - 600, H * .42, .24, 1], [cx + 690, H * .3, .22, 0]],
    birds: [[cx + 120, H * .07, .7], [cx + 200, H * .11, .55], [cx - 430, H * .17, .6]],
    stars: [[cx - 380, H * .3, .16], [cx + 400, H * .27, .14], [cx - 720, H * .62, .12], [cx + 760, H * .5, .13], [cx + 40, H * .09, .1]],
    notes: [cx - 330, H * .58, .32], ball: [cx - 330, H * .78, .3], hearts: [[cx - 30, H * .66, .26], [cx + 40, H * .62, .18]],
    toddler: [cx + 700, H * .61, .58], bs: .5,
    more: [[cx - 560, H * .99, P.yellow], [cx - 250, H * 1.0, P.pink], [cx + 120, H * .97, P.red], [cx + 360, H * 1.0, P.yellow], [cx + 520, H * .97, P.violet], [cx - 760, H * .99, P.orange], [cx + 780, H * .84, P.yellow]],
  };
  return {
    sky: H * .5, rb: [cx, H * .47, 420], hill: [[-60, H * .56], [W * .3, H * .48], [W * .6, H * .52], [W + 60, H * .47]],
    path: [cx, H * .46, 200, 340, H * .7], sun: [100, 96, 48], clouds: [[W - 140, 84, .75]],
    trees: [[64, H * .53, .72], [W - 60, H * .51, .78]], school: [cx, H * .27, .9],
    bus: [150, H * .9, .58], bear: [W - 190, H * .87, .62], rabbit: [W - 80, H * .91, .55], turtle: [330, H * .96, .5], chick: [W - 330, H * .97, .48],
    flowers: [[40, H * .82, P.red], [W - 30, H * .8, P.pink], [470, H * 1.0, P.violet], [60, H * 1.0, P.orange]],
    blocks: [cx, H * .79], kids: [[cx - 190, H * .6], [cx + 195, H * .6]], ks: .8,
    flies: [[cx - 190, H * .09, .24, 0], [cx + 250, H * .2, .2, 1], [70, H * .42, .18, 1]],
    birds: [[cx + 60, H * .05, .55], [cx + 130, H * .08, .45]],
    stars: [[cx - 330, H * .3, .13], [cx + 340, H * .33, .12], [cx + 20, H * .06, .09]],
    notes: [cx - 320, H * .55, .26], ball: [cx - 330, H * .75, .24], hearts: [[cx - 10, H * .58, .24]],
    toddler: null, bs: .46,
    more: [[230, H * 1.0, P.pink], [W - 200, H * 1.0, P.yellow], [W - 40, H * .96, P.red]],
  };
}

export function frame(comp, t) {
  const W = CAM.x * 2, H = CAM.y * 2, L = layout(W, H);
  const BG = layer(), G = [group(), group(), group(), group()];
  clear(BG); G.forEach(clearGroup);
  comp.paperCam(CAM.x, CAM.y, 1); comp.begin(PAPER);
  // 空のうすい水色、虹、地面の丘、園舎へ続く道
  // 空：四角にせず、ふちのふわっとした形にぬる（まわりはページの紙が見える）
  const sky = []; for (let k = 0; k < 28; k++) { const a = Math.PI + k / 27 * Math.PI, wob = 1 + .035 * Math.sin(k * 2.7); sky.push([W / 2 + Math.cos(a) * W * .47 * wob, L.sky + 30 + Math.sin(a) * (L.sky - 14) * wob]); }
  fill(BG, smooth(sky, 4), F('#d9eef8', 10, { p: .42, gap: 16, w: 22, boil: 0, ang: .2 }));
  E.rainbow(BG, ...L.rb);
  // 丘：はしを丸めた島の形（下もふちを残す）
  const hill = L.hill.map(([x, y], i, a) => [Math.min(W - 30, Math.max(30, x)), y + (i === 0 || i === a.length - 1 ? 30 : 0)]);
  fill(BG, smooth([...hill, [W - 16, H * .9], [W - 60, H - 14], [W * .7, H - 4], [W * .3, H - 10], [60, H - 16], [16, H * .9]], 6), F(P.green, 20, { p: .55, gap: 14, w: 20, boil: 0, ang: .15, cross: true }));
  const [px, py, pm, pb, pmy] = L.path;
  fill(BG, smooth([[px - 60, py], [px + 60, py], [px + pm, pmy], [px + pb * .9, H - 14], [px - pb * .9, H - 14], [px - pm, pmy]], 5), F('#f6dfa6', 30, { p: .7, gap: 13, w: 18, boil: 0, ang: .5 }));
  comp.crayon(BG.c);
  // 奥：太陽・雲・木・園舎
  E.sun(G[0], ...L.sun); L.clouds.forEach(([x, y, s], i) => E.cloud(G[0], x, y, s, 80 + i * 4));
  L.trees.forEach(([x, y, s], i) => E.tree(G[0], x, y, s, 500 + i * 10));
  { const [x, y, s] = L.school; E.school(G[1], x, y, s); }
  // 手前：バス・動物・花
  E.bus(G[2], ...L.bus); E.bear(G[2], ...L.bear); E.rabbit(G[2], ...L.rabbit); E.turtle(G[2], ...L.turtle); E.chick(G[2], ...L.chick);
  L.flowers.forEach(([fx, fy, c], i) => E.flower(G[2], fx, fy - 40, .9, c, 600 + i * 30));
  L.more.forEach(([fx, fy, c], i) => E.flower(G[2], fx, fy - 40, .75, c, 800 + i * 30));
  // 空のにぎやかし：ちょう・鳥・きらきら
  L.flies.forEach(([x, y, s, k], i) => k ? E.butterfly(G[0], x, y, s, P.yellow, P.orange) : E.butterfly(G[0], x, y, s));
  L.birds.forEach(([x, y, s], i) => E.bird(G[0], x, y, s, 1700 + i * 3));
  L.stars.forEach(([x, y, s], i) => E.star(G[0], x, y, s, [P.yellow, P.pink, P.orange][i % 3], 1720 + i * 4, false));
  if (L.toddler) { const [x, y, s] = L.toddler; person(G[2], { seed: 11, x, y, s, legs: true, ex: 'joy', shirt: P.yellow, stripe: P.green, hands: [[-90, 60], [80, 150]] }); }
  // まん中：子ども2人と積み木
  E.blocks(G[3], ...L.blocks);
  const [[ax, ay], [bx, by]] = L.kids;
  person(G[3], { seed: 3, x: ax, y: ay, s: L.ks, legs: true, ex: 'joy', shirt: P.sky, stripe: P.yellow, hands: [[-96, 30], [86, 150]] });
  E.balloons(G[3], bx + 96 * L.ks, by + 40 * L.ks - 130 * L.bs, L.bs);
  person(G[3], { seed: 7, x: bx, y: by, s: L.ks, legs: true, ex: 'smile', hair: 'bob', hc: '#5a3a2c', shirt: P.pink, stripe: null, hands: [[-84, 150], [96, 40]] });
  E.notes(G[3], ...L.notes); E.ball(G[3], ...L.ball);
  L.hearts.forEach(([x, y, s], i) => E.heart(G[3], x, y, s, i ? P.red : P.pink, 1740 + i * 3));
  G.forEach(g => comp.group(g));
  comp.finish({ vig: .08, emb: .5 });
}
