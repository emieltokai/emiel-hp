// 上の旗（ガーランド）。横に何枚つないでも切れ目が出ないよう、両はしの高さをそろえる。?w=1600&h=150&cut=1
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P, F, O, part, line } = E;
export function frame(comp) {
  const W = E.CAM.x * 2, G = group(); clearGroup(G);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  const n = 16, sag = 26, y0 = 22, cs = [P.red, P.orange, P.yellow, P.green, P.sky, P.violet, P.pink, P.yellow];
  const yAt = x => y0 + Math.sin(Math.PI * ((x % (W / 2)) / (W / 2))) * sag;   // 2つのたるみ
  const rope = []; for (let k = 0; k <= 80; k++) rope.push([k / 80 * W, yAt(k / 80 * W - 1e-6 * (k === 80))]);
  for (let i = 0; i < n; i++) {
    const xa = (i + .14) * W / n, xb = (i + .86) * W / n, xm = (xa + xb) / 2;
    part(G, [[xa, yAt(xa) + 2], [xb, yAt(xb) + 2], [xm + (i % 2 ? 4 : -4), yAt(xm) + 96]], F(cs[i % cs.length], 1000 + i, { p: .85 }), O(1100 + i, { w: 6 }));
  }
  line(G.l, rope, O(1200, { w: 6, col: E.BROWN }));
  comp.group(G); comp.finish({ vig: 0, emb: .45 });
}
