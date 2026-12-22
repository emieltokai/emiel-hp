// 小さな絵（アイコン・飾り）を1つずつ：?scene=icon&name=clock&w=320&h=320&cut=1
import { clear } from '../kit/crayon.js';
import { group, clearGroup } from '../kit/rig.js';
import * as E from '../kit/emiel.js';
const name = new URLSearchParams(location.search).get('name') || 'clock';
const DRAW = {
  clock: (C, x, y, s) => E.clock(C, x, y + 10 * s, s * .95),
  bus: (C, x, y, s) => E.bus(C, x, y + 10 * s, s * .78),
  speech: (C, x, y, s) => E.speech(C, x, y, s),
  onigiri: (C, x, y, s) => E.onigiri(C, x, y + 6 * s, s),
  home: (C, x, y, s) => E.home(C, x, y + 4 * s, s),
  calendar: (C, x, y, s) => E.calendar(C, x, y + 10 * s, s),
  notes: (C, x, y, s) => E.notes(C, x, y + 30 * s, s * .9),
  star: (C, x, y, s) => E.star(C, x, y - 6 * s, s),
  ball: (C, x, y, s) => E.ball(C, x, y, s),
  moon: (C, x, y, s) => E.moon(C, x - 10 * s, y, s * .95),
  cookie: (C, x, y, s) => E.cookie(C, x, y, s),
  book: (C, x, y, s) => E.book(C, x, y, s * .92),
  sun: (C, x, y, s) => E.sun(C, x, y, 78 * s),
  cloud: (C, x, y, s) => E.cloud(C, x, y + 30 * s, s * 1.3, 80),
  balloons: (C, x, y, s) => E.balloons(C, x, y + 10 * s, s),
  butterfly: (C, x, y, s) => E.butterfly(C, x, y + 10 * s, s),
  child: (C, x, y, s) => E.child(C, x, y, s * .9),
  heart: (C, x, y, s) => E.heart(C, x, y, s),
};
export function frame(comp) {
  const W = E.CAM.x * 2, H = E.CAM.y * 2, G = group();
  clearGroup(G);
  comp.paperCam(E.CAM.x, E.CAM.y, 1); comp.begin(E.PAPER);
  DRAW[name](G, W / 2, H / 2, Math.min(W, H) / 320);
  comp.group(G);
  comp.finish({ vig: 0, emb: .45 });
}
