// ご利用までの流れ：顔つきの機関車と4つの客車（右へ進む）。?w=1700&h=400&cut=1
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const { P, F, O, line } = E;
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = group(), y = H - 24; clearGroup(G);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  line(G.l, [[20, y + 6], [W - 20, y + 6]], O(1300, { col: E.BROWN, w: 9 }));
  const cs = [P.pink, P.sky, P.yellow, P.green];
  for (let i = 0; i < 4; i++) {
    const x = 160 + i * 300;
    if (i) line(G.l, [[x - 180, y - 50], [x - 120, y - 50]], O(1310 + i, { w: 10 }));
    E.coach(G, x, y, 1, cs[i], 1400 + i * 30);
  }
  line(G.l, [[1180, y - 50], [1280, y - 50]], O(1320, { w: 10 }));
  E.engine(G, 1430, y, 1);
  comp.group(G); comp.finish({ vig: 0, emb: .45 });
}
