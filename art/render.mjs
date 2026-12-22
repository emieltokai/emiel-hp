// ホームページの絵を書き出して、public/image/art/ に WebP で置く
// 使い方：node art/render.mjs [名前 ...]（名前を省くと全部）。Lemo-Opuscar は LEMO（なければ ~/lemo-opuscar）
import fs from 'fs'; import path from 'path'; import os from 'os'; import { pathToFileURL, fileURLToPath } from 'url';
import sharp from 'sharp';
const LEMO = process.env.LEMO || path.join(os.homedir(), 'lemo-opuscar');
const { openDemo, closeServer } = await import(pathToFileURL(path.join(LEMO, 'core/render/page.mjs')).href);
const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, '../public/image/art');
fs.mkdirSync(OUT, { recursive: true });
const icon = n => ({ n, q: `scene=icon&name=${n}`, w: 320, h: 320, cut: 1, out: 200 });
const JOBS = [
  { n: 'hero', q: 'scene=hero', w: 1600, h: 1000, cut: 1, flat: '#fbf4e4', out: 1280, qual: 52 },
  { n: 'hero-sp', q: 'scene=hero', w: 900, h: 1150, cut: 1, flat: '#fbf4e4', out: 780, qual: 60 },
  { n: 'bunting', q: 'scene=bunting', w: 1600, h: 150, cut: 1, out: 1600 },
  { n: 'train', q: 'scene=train', w: 1700, h: 400, cut: 1, out: 1400 },
  { n: 'hill', q: 'scene=hill', w: 1600, h: 400, cut: 1, out: 1600 },
  { n: 'about', q: 'scene=about', w: 900, h: 560, cut: 1, out: 720 },
  ...[0, 1, 2, 3].map(k => ({ n: `grow${k}`, q: `scene=grow&k=${k}`, w: 300, h: 420, cut: 1, out: 240 })),
  { n: 'catch', q: 'scene=catch', w: 360, h: 460, cut: 1, out: 300 },
  { n: 'parade', q: 'scene=parade', w: 1600, h: 360, cut: 1, out: 1280, qual: 70 },
  ...['clock', 'bus', 'speech', 'onigiri', 'home', 'calendar', 'notes', 'star', 'ball', 'moon', 'cookie', 'book', 'sun', 'cloud', 'balloons', 'butterfly', 'child', 'heart'].map(icon),
];
const want = process.argv.slice(2);
for (const j of JOBS.filter(j => !want.length || want.includes(j.n))) {
  const q = `${j.q}&w=${j.w}&h=${j.h}${j.cut ? '&cut=1' : ''}`;
  const { browser, page } = await openDemo(HERE, { w: j.w, h: j.h, q });
  if (j.cut) await page.evaluate(() => { document.body.style.background = 'transparent'; document.documentElement.style.background = 'transparent'; });
  await page.evaluate(() => window.render(0));
  const url = await page.evaluate(() => document.getElementById('gl').toDataURL('image/png'));
  await browser.close();
  const png = Buffer.from(url.split(',')[1], 'base64');
  const f = path.join(OUT, `${j.n}.webp`);
  let img = sharp(png);
  if (j.flat) img = sharp(await img.flatten({ background: j.flat }).toBuffer());   // まわりをページの紙の色でうめる（透明より軽い）
  const info = await img.resize({ width: j.out }).webp({ quality: j.qual || 80, alphaQuality: 90, effort: 6 }).toFile(f);
  console.log(j.n, `${info.width}x${info.height}`, Math.round(info.size / 1024) + 'KB');
  if (process.env.PNG) fs.writeFileSync(path.join(process.env.PNG, `${j.n}.png`), png);
}
closeServer();
