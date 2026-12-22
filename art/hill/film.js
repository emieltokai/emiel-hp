// いちばん下：丘の上の動物と花。上は透明。?w=1600&h=400&cut=1
import { layer, clear } from '../kit/crayon.js';
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P, F, O, fill, smooth } = E;
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = [group(), group(), group()]; G.forEach(clearGroup);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  const hill = smooth([[-40, H * .62], [W * .18, H * .5], [W * .42, H * .58], [W * .66, H * .46], [W * .86, H * .54], [W + 40, H * .5], [W + 40, H + 60], [-40, H + 60]], 6);
  E.part(G[0], hill, F(P.green, 1500, { p: .6, gap: 14, w: 20, cross: true }), O(1501, { col: '#3f8a40', w: 8 }));
  E.tree(G[0], 120, H * .62, .7, 1510); E.tree(G[0], W - 130, H * .58, .78, 1520);
  E.bear(G[1], 380, H * .62, .62); E.rabbit(G[1], 1180, H * .62, .58);
  E.turtle(G[1], 620, H * .8, .55); E.chick(G[1], 940, H * .76, .6); E.chick(G[1], 1010, H * .8, .45);
  E.butterfly(G[2], 800, H * .2, .32); E.butterfly(G[2], 1380, H * .26, .26, P.yellow, P.orange);
  [[260, .86, P.red], [500, .9, P.pink], [760, .92, P.yellow], [860, .86, P.violet], [1080, .9, P.orange], [1300, .88, P.pink], [1460, .9, P.red], [200, .95, P.yellow]].forEach(([x, fy, c], i) => E.flower(G[2], x, H * fy - 30, .8, c, 1600 + i * 30));
  G.forEach(g => comp.group(g)); comp.finish({ vig: 0, emb: .45 });
}
