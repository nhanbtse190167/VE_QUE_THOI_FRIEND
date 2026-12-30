// Mảnh ghép lớn dùng cho các tỉnh miền Tây: đường quốc lộ, cầu dây văng, ghe, nhà sàn, ruộng vườn.
import * as P from './props.js';
import { leaves } from './pho.js';
import { still, extra } from './people.js';

export const hump = (x, a, b, c, d, h) => { const s = t => t * t * (3 - 2 * t); return x <= a || x >= d ? 0 : x < b ? h * s((x - a) / (b - a)) : x > c ? h * s((d - x) / (d - c)) : h; };

// quốc lộ thẳng theo trục x, có thể gồ lên thành dốc cầu
export function highway(k, x0, x1, hw = 7, y = () => 0, o = {}) {
  const st = o.step || 6; for (let x = x0; x < x1; x += st) {
    const a = y(x), b = y(x + st), m = (a + b) / 2, rz = Math.atan2(b - a, st), l = Math.hypot(st, b - a) + .06; const hi = m > 1.2;
    k.add('box', x + st / 2, m - .15, 0, l, .3, hw * 2, '#4c4b50', { rz }); for (const s of [-1, 1]) { k.add('box', x + st / 2, m + .006, s * (hw - .7), l, .012, .13, '#e8e4d8', { rz }); if (hi) { k.add('box', x + st / 2, m + .45, s * hw, l, .9, .25, '#d6d3ca', { rz }); k.add('box', x + st / 2, m + 1.15, s * hw, l, .08, .08, '#9aa4ab', { rz }); } else k.add('box', x + st / 2, m - .12, s * (hw + 1), l, .24, 2, o.edge || '#b09a78', { rz }); }
    if ((Math.round((x - x0) / st) & 1) === 0) k.add('box', x + st / 2, m + .008, 0, 3, .012, .14, '#f2c63c', { rz });
    if (hi && o.fill !== false && m < 7) k.box(x + st / 2, -.3, 0, st + .02, Math.max(.05, Math.min(a, b) - .1), hw * 2 - .6, '#a7a297');
  }
}
// cầu dây văng: xs là vị trí các trụ tháp. kind 'A': hai chân xòe ở mặt cầu rồi chụm ở đỉnh (Mỹ Thuận); còn lại là chữ Y ngược (Cần Thơ)
export function pylonBridge(k, xs, top, deck, hw, o = {}) {
  const c = o.c || '#dcd9d0', cab = o.cable || '#f3efe2', sp = o.span || 58, A = o.kind === 'A', n = o.n || 11, th = o.th || .16, edge = hw - .45, rail = deck + (o.rail ?? .95), kn = hw + 1.5, jy = A ? top : top * .64;
  for (const x of xs) {
    k.poly([[-6, -1], [-4, -1.6], [4, -1.6], [6, -1], [6, 1], [4, 1.6], [-4, 1.6], [-6, 1]].map(([a, b]) => [x + a, b * (hw * .75)]), 2.2, '#b8b2a4', { flat: 1, y: .9 });
    for (const s of [-1, 1]) {
      k.beam([x, -1, s * (hw * .62)], [x, deck - .4, s * kn], 2, 2.8, c); k.beam([x, deck - 1.2, s * kn], [x, jy, s * (A ? 1.2 : .8)], 1.7, 2.5, c); k.box(x, deck - 2, s * kn, 3, 2.2, 2.4, c); k.beam([x + 1.28, deck + 1, s * (kn - .1)], [x + 1.28, jy - 1, s * (A ? 1.25 : .85)], .5, .12, '#c5c1b6');
      for (const d of [-1, 1]) for (let i = 1; i <= n; i++) { const f = (i - 1) / (n - 1), x1 = x + d * (sp * .12 + sp * .88 * f), y0 = jy + (top - jy) * (.12 + .8 * f), yy = A ? top * (.76 + .2 * f) : y0, z0 = A ? kn + (1.2 - kn) * (yy - deck) / (jy - deck) : 1.1; k.beam([x + d * 1, yy, s * z0], [x1, rail, s * edge], th, th, cab, o.lit ? { lit: 1 } : {}); k.box(x1, rail - .5, s * edge, .8, .75, .42, '#eceae2'); if (i % 4 === 0 && !o.toy) k.halo((x + x1) / 2, (yy + rail) / 2, s * (z0 + edge) / 2, 3, o.glow || '#ffd98a'); }
    }
    k.box(x, deck - 2.4, 0, 2.6, 1.7, kn * 2, c); if (A) { k.box(x, top - 7.5, 0, 2.3, 7.5, 3.4, c); k.box(x, top, 0, 2.8, .9, 4, c); } else k.box(x, jy - 1.5, 0, 2.6, top - jy + 1.5, 2.6, c);
    k.add('ball', x, top + 1.6, 0, .9, .9, .9, '#ff3b2a', { lit: 1 }); k.halo(x, top + 1.6, 0, 7, '#ff4a30');
  }
}
// Landmark 81: bó ống vuông cao thấp như bó tre, khối đế trắng xếp bậc, công viên quanh chân
export function landmark81(k, o = {}) {
  const H = [[88, 128, 162, 118, 70], [142, 194, 214, 174, 108], [168, 226, 250, 206, 150], [112, 186, 230, 190, 134], [58, 124, 152, 146, 94]], G = ['#7fa6bd', '#8fb6ca', '#739bb3', '#9cc0d1'], u = 8.4;
  if (!o.bare) { k.box(0, -.4, 0, 124, 1, 112, '#ecebe4'); for (let i = 0; i < 46; i++) { const a = i * 2.4, q = 40 + (i * 7.3 % 17); k.box(Math.cos(a) * q, .6, Math.sin(a) * q * .9, 4, 1 + i % 3, 4, i % 4 ? ['#8fc63d', '#6da52f', '#4f8a2f'][i % 3] : '#9cc9ee'); } }
  for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283, q = 27 + (i * 5 % 9); k.box(Math.cos(a) * q, 0, Math.sin(a) * q, 9 + i % 4, 7 + (i * 7 % 13), 9 + i % 3, i % 3 ? '#f4f5f3' : '#d9e4ea'); if (!o.toy) for (let y = 1.2; y < 5.5 + (i * 7 % 13); y += 3.1) k.box(Math.cos(a) * q, y, Math.sin(a) * q, 9.12 + i % 4, 1.9, 9.12 + i % 3, i % 2 ? '#4a6b80' : '#55788d'); }
  H.forEach((row, a) => row.forEach((h, b) => { const x = (b - 2) * u, z = (a - 2) * u, c = G[(a * 3 + b * 2) % 4]; k.box(x, 0, z, u - .5, h, u - .5, c); k.box(x, h, z, u - .3, 2.4, u - .3, '#f2f7f9');
    for (const s of [-1, 1]) { for (const t of [-2.7, 0, 2.7]) { k.box(x + s * (u / 2 - .2), 0, z + t, .22, h, .55, '#c8dfe9'); k.box(x + t, 0, z + s * (u / 2 - .2), .55, h, .22, '#c8dfe9'); } }
    if (!o.toy) for (let y = 14 + (a * 5 + b * 3) % 9; y < h; y += 9) for (const s of [-1, 1]) { const w = (y * 7 + a * 11 + b * 5 | 0) % 5; if (w > 1) k.box(x + s * (u / 2 - .16), y, z, .2, .9, u - 1, w > 3 ? '#ffe3a8' : '#4d7389', { lit: 1 }); k.box(x, y, z + s * (u / 2 - .16), u - 1, .9, .2, w % 2 ? '#ffe3a8' : '#4d7389', { lit: 1 }); } }));
  k.box(1, 248, 0, 5, 32, 3, '#a9cddc'); k.box(-2.2, 248, .8, 3, 22, 3, '#8fb6ca'); k.box(1, 280, 0, 2.6, 7, 2.6, '#e9f3f7'); if (!o.toy) k.halo(1, 288, 0, 10, '#ff5a40');
}
// Bitexco: thân búp sen vát đỉnh, sân đậu trực thăng nhô ra một bên, khối đế mái cong
export function bitexco(k, o = {}) {
  const Hh = 190, n = o.toy ? 46 : 92, m = o.toy ? 20 : 30, ring = j => { const t = j / n, bulge = .84 + .34 * Math.sin(Math.min(1, t * 1.25 + .06) * Math.PI * .78) - .62 * Math.pow(t, 2.3), R0 = 21 * bulge, step = t > .7 ? 1 - Math.min(1, (t - .7) / .04) * .2 : 1;
    return Array.from({ length: m }, (_, i) => { const a = -i / m * Math.PI * 2, cx = Math.cos(a), sz = Math.sin(a), e = .82, px = Math.sign(cx) * Math.pow(Math.abs(cx), e), pz = Math.sign(sz) * Math.pow(Math.abs(sz), e), x = px > 0 ? px * R0 * .98 * step : px * R0 * .74, z = pz * R0 * .72 * (px > 0 ? 1 - .16 * px : 1); return [x - 3 * t, t * (Hh - (t > .55 ? (t - .55) / .45 * (x / 21) * 26 : 0)), z]; }); };
  k.loft(n, ring, j => { const t = j / n; if (t > .4 && t < .425) return '#2f3a44'; if (t > .945) return '#3b4650'; return j % 2 ? '#5f7486' : '#b4c3ce'; });
  const cap = ring(n), c = cap.reduce((a, p) => a.map((v, i) => v + p[i] / m), [0, 0, 0]); k.loft(1, j => j ? cap.map(() => c) : cap, () => '#59646d');
  if (!o.toy) k.loft(n, j => ring(j).map(([x, y, z]) => [x * 1.004 - .01, y, z * 1.004]), j => j % 6 === 3 ? '#ffe9b8' : '#5f7486', j => j % 6 === 3 && j < n * .92);
  k.add('tube', 21, Hh * .735, 0, 24, 1.8, 24, '#eef1f2'); k.add('cone', 17, Hh * .735 - 4.6, 0, 20, 8, 20, '#aab6be', { rx: Math.PI }); k.add('tube', 21, Hh * .735 + 1, 0, 17, .3, 17, '#cfd6d9'); for (const s of [-1, 1]) k.box(21, Hh * .735 + 1.2, s * 2.6, 7, .2, 1.4, '#f2c63c'); k.box(21, Hh * .735 + 1.2, 0, 1.4, .2, 5.4, '#f2c63c');
  if (!o.bare) k.box(8, -.6, 0, 92, 1.2, 66, '#59616c'); k.box(-1, 0, 0, 44, 4, 40, '#c9cdd0'); k.at(28, 0, 8, .12, () => { k.box(0, 0, 0, 40, 15, 34, '#cfd5d8'); for (const y of [4.4, 7.6, 10.8]) { k.box(0, y, 0, 40.2, 2.3, 34.2, '#3b5262'); if (!o.toy) for (let j = 0; j <= 16; j++) k.box(-20 + j * 2.5, y, 0, .14, 2.3, 34.4, '#dfe4e6'); if (!o.toy) for (let j = 0; j <= 14; j++) k.box(0, y, -17 + j * 2.43, 40.4, 2.3, .14, '#dfe4e6'); } for (let i = 0; i < 10; i++) { const a = i / 10 - .45; k.add('box', a * 42, 17 + (1 - a * a * 4) * 3.4 + a * 5, 0, 4.7, 1, 38, i % 2 ? '#eef1f2' : '#e2e7e9', { rz: -a * .62 + .12 }); } }); k.add('dome', 6, .4, 24, 16, 4, 9, '#5fb5b0');
}
export function countryHouse(k, r, x, z, ry, w = 11, o = {}) { // nhà ngói ba gian
  const c = o.c || '#e9d3a0', d = 6.5; k.at(x, 0, z, ry, () => { k.box(0, 0, -d / 2, w + 1.6, .45, d + 3.6, '#a8745a'); k.box(0, .45, -d / 2, w, 3, d, c); k.wall(0, -d / 2, w, d, 4.5); k.add('prism', 0, 3.35, -d / 2, w + 1.4, 2.5, d + 1.6, o.roof || '#b0472f'); k.add('box', 0, 3.02, 1.25, w + 1.4, .12, 2.6, o.roof || '#a8432d', { rx: .2 });
    for (let i = 0; i <= 4; i++) k.cyl(-w / 2 + .2 + i * (w - .4) / 4, .45, 1.4, .11, 2.45, '#7a4a33'); for (const s of [-1, 1]) { P.windowUnit(k, r, s * w * .32, 1.3, .02, w * .17, 1.3, 1); } k.box(0, .47, .03, w * .24, 2.35, .06, '#ffd99a', { lit: 1 }); for (const s of [-1, 1]) k.box(s * w * .16, .47, .1, w * .09, 2.35, .07, '#7a4a33', {}); k.box(0, 1.1, .07, .9, 1.2, .06, '#a5211d'); k.sign(o.text || 'PHÚC LỘC THỌ', 0, 3.05, .08, w * .3, .42, { bg: '#a5211d', fg: '#ffd640' });
    k.halo(0, 2.7, 1, 5, '#ffc070', true); k.pool(0, 3, 6, '#ffa856'); for (const s of [-1, 1]) { P.lantern(k, s * 2.2, 2.65, 1.6, .9); P.pot(k, s * (w * .5 + .1), 2.4, 'mai', 1.5); } P.flag(k, w / 2 - .2, 2.6, 1.6); });
}
export function stiltHouse(k, r, x, z, ry, w = 7, o = {}) { const d = 5.5, h = o.h || 1.3; k.at(x, 0, z, ry, () => { for (const a of [-1, 0, 1]) for (const b of [0, 1, 2]) k.cyl(a * (w / 2 - .3), -2.5, 1.6 - b * 3.4, .11, h + 2.6, '#5f4a38'); k.box(0, h - .1, -d / 2 + .8, w + .3, .16, d + 3, '#8a6a48'); k.box(0, h, -d / 2, w, 2.6, d, o.c || P.pick(r, ['#9ab7a5', '#b98f63', '#8fb0c4', '#c7a873'])); k.wall(0, -d / 2, w, d, 4); k.add('prism', 0, h + 2.55, -d / 2 + .3, w + 1, 1.7, d + 2.2, o.roof || P.pick(r, ['#8e9aa3', '#a3563c', '#8d7a55'])); k.box(-w * .15, h, .04, 1.1, 2.1, .06, '#5e4028'); P.windowUnit(k, r, w * .22, h + .9, .02, 1.5, 1.1, o.lit ?? r() > .35); for (let i = 0; i <= 6; i++) k.box(-w / 2 + i * w / 6, h, 2.2, .06, .8, .06, '#6b5139'); k.box(0, h + .8, 2.2, w, .07, .07, '#6b5139'); if (o.lit !== false) { k.halo(-w * .15, h + 2.3, .8, 4, '#ffb45c', true); } }); }
export function ghe(k, r, load, o = {}) { // ghe bầu: mũi quay về +z
  const L = o.l || 9, W = o.w || 2.5, c = o.c || '#7b4a2c'; const n = 8; for (let i = 0; i < n; i++) { const t = (i + .5) / n, w = W * Math.pow(Math.sin(Math.PI * (.12 + t * .76)), .6), z = (t - .5) * L, up = Math.pow(Math.abs(t - .5) * 2, 3) * .7; k.box(0, -.35 + up * .4, z, w, .75 + up * .5, L / n + .02, i % 2 ? c : '#86522f'); k.box(0, .4 + up * .9, z, w + .14, .1, L / n + .02, '#b5342b'); }
  for (const s of [-1, 1]) { k.add('ball', s * W * .24, .55, L * .47, .34, .34, .12, '#ffffff'); k.add('ball', s * W * .24, .55, L * .485, .17, .2, .1, '#111'); } k.box(0, .28, L * .45, W * .5, .75, .5, '#b5342b');
  if (o.cabin !== false) { k.box(0, .4, -L * .22, W * .82, 1.35, L * .34, '#9c7a4e'); k.add('tube', 0, 1.7, -L * .22, W * .95, L * .38, .95, '#c9ab6a', { rx: Math.PI / 2 }); k.halo(0, 1.5, L * -.03, 3, '#ffc070'); k.box(0, 1.2, -L * .22 + L * .172, .5, .3, .04, '#ffd48a', { lit: 1 }); }
  const F = { khom: '#e2a02c', dua: '#5f9a48', bido: '#e07a2c', chuoi: '#e8c93a', duahau: '#3f7a3c', cai: '#7ab34a', hoa: '#ffc92e' }, fc = F[load];
  if (fc) { for (let i = 0; i < 34; i++) { const a = i % 6, b = i / 6 | 0; k.add(load === 'hoa' ? 'ico' : 'ball', (a - 2.5) * W * .13, .55 + (b % 3) * .26 + (i % 2) * .05, L * .02 + b * L * .055, load === 'khom' ? .26 : .36, load === 'khom' ? .44 : .33, .32, i % 4 ? fc : P.pick(r, ['#c98a24', '#f0b83c', fc])); if (load === 'khom' && i % 2) k.add('cone', (a - 2.5) * W * .13, .86 + (b % 3) * .26, L * .02 + b * L * .055, .22, .3, .22, '#4e8a3c'); }
    if (o.beo !== false) { k.cyl(W * .3, .3, L * .3, .05, 5.2, '#a58a55'); for (let i = 0; i < 4; i++) { k.add('ball', W * .3 + .12, 5.2 - i * .5, L * .3, .34, .42, .34, fc); if (load === 'khom') k.add('cone', W * .3 + .12, 5.5 - i * .5, L * .3, .2, .24, .2, '#4e8a3c'); } } }
  if (o.crew !== false) { const e = extra(r); e.hat = 'nonla'; still(k, -W * .1, -L * .42, 0, e, 0, .45); if (r() > .5) { const f = extra(r); still(k, W * .15, L * .32, r() * 6, f, .34, .45); } }
}
// vỏ lãi đua: thân xanh dương, sọc trắng, mũi đỏ bẹt vểnh lên có viền đen, máy đen đặt sau lái. Lòng ghe luôn cao hơn mặt nước
export function voLai(k) {
  const BL = '#1f74d2', BD = '#1a5fb4', WH = '#f3f5f8', RD = '#d3221f', BK = '#17181b', z0 = -3, z1 = 2.75, n = 24;
  const S = z => { const t = (z - z0) / (z1 - z0), up = Math.pow(t, 3.2); return { z, w: .7 - .06 * Math.pow(1 - t, 2) - .13 * Math.pow(t, 3), top: .44 + up * .24, bot: -.45 + up * .62, floor: .06 + up * .36, a: .1 + .1 * t, b: .34 - .06 * t }; }, at = j => S(z0 + (z1 - z0) * j / n);
  const ring = q => { const h = q.top - q.bot, y1 = q.top - h * q.a * 1.1, y2 = q.top - h * (q.a + q.b), y3 = q.bot + h * .2; return [[-q.w, q.top], [-q.w * .99, y1], [-q.w * .97, y2], [-q.w * .88, y3], [-q.w * .5, q.bot], [q.w * .5, q.bot], [q.w * .88, y3], [q.w * .97, y2], [q.w * .99, y1], [q.w, q.top], [q.w * .9, q.top], [q.w * .84, q.floor], [-q.w * .84, q.floor], [-q.w * .9, q.top]].map(([x, y]) => [x, y, q.z]); };
  const col = [BL, WH, BL, BD, BD, BD, BL, WH, BL, BL, '#2b80dc', '#2f86e0', '#2b80dc', BL]; k.loft(n, j => ring(at(j)), (j, i) => col[i]);
  const e = at(0); k.box(0, e.bot + .04, e.z, e.w * 1.86, e.top - e.bot - .04, .08, BD); k.box(0, e.top - .3, e.z - .045, e.w * 1.5, .1, .02, WH);
  // mép ghe, sọc đỏ mảnh, hoa văn ziczac gần lái
  for (const s of [-1, 1]) { for (let j = 0; j < n; j++) { const a = at(j), b = at(j + 1); k.beam([s * a.w * .97, a.top + .02, a.z], [s * b.w * .97, b.top + .02, b.z], .05, .11, BL); const y = q => q.top - (q.top - q.bot) * (q.a + q.b) + .07; if (j > 3) k.beam([s * (a.w * .98 + .008), y(a), a.z], [s * (b.w * .98 + .008), y(b), b.z], .022, .02, RD); }
    for (let i = 0; i < 6; i++) { const f = z => { const q = S(z); return [q.w + .006, q.top, q.z]; }, z = -2.8 + i * .24, a = f(z), b = f(z + .24), u = i % 2 ? .1 : .3, v = i % 2 ? .3 : .1; k.beam([s * a[0], a[1] - u, a[2]], [s * b[0], b[1] - v, b[2]], .035, .02, BD); }
    k.add('ball', s * (S(1.2).w + .002), S(1.2).top - .17, 1.2, .03, .14, .5, '#ffd23c'); k.add('ball', s * (S(1.2).w + .008), S(1.2).top - .17, 1.2, .03, .08, .36, RD); }
  // mũi: khối đỏ bẹt nhô ra trước, nắp đen, mắt ghe và trái tim trắng hai bên
  const m = 6, N = j => { const t = j / m, q = S(z1); return { z: 2.35 + t * 1.4, w: q.w * (1.03 + .03 * t), top: .66 + t * .3, bot: -.02 + Math.pow(t, .8) * .78 }; };
  k.loft(m, j => { const q = N(j); return [[-q.w, q.top], [-q.w * .92, q.bot], [q.w * .92, q.bot], [q.w, q.top]].map(([x, y]) => [x, y, q.z]); }, () => RD); const f = N(m), g = N(0); k.box(0, f.bot - .02, f.z, f.w * 2.02, f.top - f.bot + .02, .07, BK); k.box(0, .3, g.z + .02, g.w * 1.86, g.top - .3, .06, RD);
  // viền đen chạy quanh mép mũi, mặt trên vẫn đỏ
  for (const s of [-1, 1]) k.beam([s * g.w, g.top + .02, g.z], [s * f.w, f.top + .02, f.z + .03], .1, .09, BK); k.box(0, f.top - .04, f.z, f.w * 2.09, .12, .1, BK); k.box(0, g.top - .03, g.z, g.w * 2.08, .1, .07, BK); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const q = N(.6 + i * 1.15); k.add('ball', s * q.w, q.top + .075, q.z, .035, .02, .035, '#8d9298'); }
  for (const s of [-1, 1]) { const h = (t, y) => { const q = N(t * m); return [s * (q.w * .985 + .004), q.top - y, q.z]; }; let p = h(.62, .16); for (const d of [-.05, .05]) k.add('ball', p[0], p[1], p[2] + d, .04, .12, .12, WH); k.add('box', p[0], p[1] - .045, p[2], .036, .115, .115, WH, { rx: Math.PI / 4 }); p = h(.24, .3); k.add('ball', p[0], p[1], p[2], .05, .22, .26, WH); k.add('ball', p[0] + s * .012, p[1], p[2] + .02, .05, .13, .14, BK); k.add('ball', p[0] + s * .03, p[1] + .03, p[2] + .045, .03, .04, .04, WH); }
  k.box(0, f.top - .14, f.z + .045, .3, .09, .04, '#fff2c0', { lit: 1 }); k.halo(0, f.top - .1, f.z + .1, 3, '#ffe2a0');
  // khung lòng ghe, băng ngồi, dây neo
  for (const z of [-1.2, -.35, 1.35, 2]) k.box(0, S(z).floor, z, S(z).w * 1.6, .05, .07, BD); for (const z of [-1.86, .5]) { const q = S(z); k.box(0, .3, z, q.w * 1.78, .06, .42, BL); k.box(0, .06, z, q.w * 1.4, .24, .06, BD); }
  k.add('ring', .3, .42, 2.05, .24, .24, .3, '#e8e4d8', { rx: Math.PI / 2 }); k.beam([.3, .42, 1.95], [.5, .52, 1.3], .03, .03, '#e8e4d8');
  // máy: khối đen, bình xăng xám, puli, ống bô, cần lái và láp chân vịt
  k.box(0, .44, -2.88, .56, .08, .5, '#3b3f45'); k.box(0, .52, -2.9, .42, .34, .5, BK); k.box(0, .6, -2.62, .3, .24, .12, '#2a2c31'); for (let i = 0; i < 4; i++) k.box(.225, .56 + i * .07, -2.92, .05, .03, .36, '#43474e'); k.box(.04, .87, -2.9, .5, .2, .46, '#7d8289'); k.box(.04, 1.06, -2.9, .42, .07, .38, '#8f949b'); k.add('tube', .04, 1.15, -2.9, .13, .06, .13, BK);
  k.add('tube', -.27, .72, -2.95, .3, .07, .3, '#2a2c31', { rz: Math.PI / 2 }); k.add('tube', -.31, .72, -2.95, .13, .05, .13, '#c4c8cc', { rz: Math.PI / 2 }); k.add('tube', .3, .62, -3.08, .13, .4, .13, '#8a8f95', { rx: Math.PI / 2 }); k.add('ring', -.18, .98, -2.76, .3, .42, .3, BK, { ry: 1.2 });
  k.beam([0, .6, -3.1], [0, -.4, -5.1], .08, .08, '#8f979d'); k.add('tube', 0, -.4, -5.12, .36, .05, .36, '#c9a23c', { rx: 1.2 }); const H = [-0.33, 0.89, -2.27]; k.beam([-.1, .74, -2.7], H, .045, .045, '#8f979d'); k.beam([H[0], H[1], H[2]], [H[0] + .02, H[1] + .03, H[2] + .16], .065, .065, BK);
}
export function bicycle(k) { for (const z of [-.52, .55]) { k.add('ring', 0, .34, z, .6, .6, .35, '#1d1d1f', { ry: Math.PI / 2 }); for (let i = 0; i < 4; i++) k.add('box', 0, .34, z, .012, .6, .012, '#c9ccd0', { rx: i * .785 }); } const c = '#c9547a'; k.add('tube', 0, .5, .12, .045, .78, .045, c, { rx: 1 }); k.add('tube', 0, .58, -.2, .045, .62, .045, c, { rx: -.22 }); k.add('tube', 0, .34, -.26, .035, .55, .035, c, { rx: 1.57 }); k.add('tube', 0, .66, .5, .045, .7, .045, c, { rx: -.2 }); k.add('ball', 0, .92, -.27, .22, .1, .32, '#3a2a22'); k.add('tube', 0, 1.02, .4, .03, .56, .03, '#c9ccd0', { rz: Math.PI / 2 }); for (const s of [-1, 1]) k.add('tube', s * .25, 1.02, .34, .045, .14, .045, '#3a2a22', { rx: 1.57 }); k.box(0, .74, .72, .44, .28, .34, '#cda568'); k.box(0, .66, -.62, .16, .04, .5, '#9aa0a6'); P.pot(k, 0, .72, 'cuc', .42, .82); k.box(0, .3, 0, .36, .04, .1, '#333'); }
export function saltTruck(k, tilt = 0) { k.box(0, .55, .2, 2.2, .3, 7, '#3a3f46'); k.box(0, .8, 2.7, 2.25, 1.9, 1.7, '#2f74b5'); k.box(0, 1.6, 3.57, 1.9, .85, .05, '#22303a'); for (const s of [-1, 1]) { k.box(s * 1.13, 1.6, 2.8, .04, .75, 1, '#22303a'); k.box(s * .8, .95, 3.58, .4, .25, .05, '#fff2cc', { lit: 1 }); k.box(s * 1.12, .85, -.9, .08, .9, 5, '#c9a35a'); } k.box(0, .85, -3.4, 2.3, .9, .08, '#c9a35a'); k.box(0, .85, 1.55, 2.3, 1.2, .08, '#c9a35a'); for (let i = 0; i < 5; i++) k.add('cone', (i % 2 - .5) * .5, 1.9, -2.6 + i * .9, 2, .9, 2, '#fbfaf5'); k.box(0, .9, -.9, 2.1, .72, 4.8, '#f5f3ea'); for (const x of [-1, 1]) for (const z of [-2.2, -1.1, 2.6]) k.add('tube', x, .45, z, .9, .3, .9, '#17181b', { rz: Math.PI / 2 }); k.sign('MUỐI BẠC LIÊU', 1.17, 1.35, -.9, 3.6, .6, { ry: Math.PI / 2, bg: '#c9a35a', fg: '#5a2a12' }); k.sign('MUỐI BẠC LIÊU', -1.17, 1.35, -.9, 3.6, .6, { ry: -Math.PI / 2, bg: '#c9a35a', fg: '#5a2a12' }); }
export function mangrove(k, r, x, z, h = 6) { // cây đước rễ chùm
  k.cyl(x, 1.2, z, .13, h * .6, '#6d5846'); for (let i = 0; i < 6; i++) { const a = i * 1.05 + r(), q = .55 + r() * .4; k.at(x, 0, z, a, () => k.add('box', q * .55, .7, 0, .09, 2.1, .09, '#7a6350', { rz: .62 })); } for (let i = 0; i < 4; i++) { const a = r() * 6.28; const px = x + Math.cos(a) * h * .15, y = h * (.72 + r() * .28), pz = z + Math.sin(a) * h * .15; k.add('ico', px, y, pz, h * .3, h * .22, h * .3, '#2f5233', { ry: r() * 3 }); leaves(k, r, px, y, pz, h * .22, 24, h * .12, ['#3f7a44', '#4d8a48', '#356b42', '#5a9450'], { flat: .8 }); }
}
export function reeds(k, r, x, z) { for (let i = 0; i < 5; i++) k.at(x + (r() - .5) * 1.2, 0, z + (r() - .5) * 1.2, r() * 6, () => { k.add('box', .3, 1.1, 0, .12, 2.6 + r(), .03, P.pick(r, ['#6f9a48', '#5c8a40', '#86a856']), { rz: -.25 }); }); } // dừa nước
export function gate(k, x, text, hw, bg = '#c8201e', back = text) { for (const s of [-1, 1]) { k.box(x, 0, s * (hw + 1.4), 1.4, 7.6, 1.4, '#ecdcb8'); k.wall(x, s * (hw + 1.4), 1.4, 1.4, 7); } k.box(x, 6.4, 0, 1.2, 1.9, hw * 2 + 5, bg); k.box(x, 8.3, 0, 1.8, .3, hw * 2 + 6, '#f2c63c'); for (const s of [-1, 1]) k.sign(s > 0 ? text : back, x + s * .62, 7.35, 0, hw * 2 + 3, 1.6, { ry: s * Math.PI / 2, bg, fg: '#ffe27a', res: 52 }); for (let i = 0; i < 5; i++) P.lantern(k, x, 5.8, -hw + 1 + i * (hw * 2 - 2) / 4, 1.2); }
export function crate(k, x, z, c, y = 0) { k.box(x, y, z, .7, .42, .5, '#b88a54'); for (let i = 0; i < 6; i++) k.add('ball', x - .22 + (i % 3) * .22, y + .46, z - .11 + (i / 3 | 0) * .22, .24, .22, .24, c); }
// Biểu tượng Mũi Cà Mau: con thuyền cánh buồm. Tọa độ lấy theo ảnh mẫu, mũi thuyền bên trái khi nhìn từ +z.
// Lòng thuyền rỗng, có sàn cao DECK và bậc thang ở đuôi (+x)
const DECK = 1.5, STEP = 7, SX = 4.2, SL = .39, beam = x => 1.55 + x * .2;
export function boatGround(x, z) { if (x < -6.6 || Math.abs(z) > beam(x) - .1) return 0; if (x < SX) return DECK; const n = Math.floor((x - SX) / SL) + 1; return n >= STEP ? 0 : DECK * (1 - n / STEP); }
export function muiCaMau(k) {
  const S = .0099, q = a => a.map(([x, y]) => [(x - 780) * S, (520 - y) * S]), w = e => x => beam(x) + e, side = (p, e, c, t = .06) => { for (const s of [-1, 1]) k.poly(q(p), w(e), c, { side: s, t }); };
  const bez = (a, b, c, d, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]); });
  const top = bez([100, 112], [230, 200], [420, 250], [700, 272]), low = bez([68, 175], [150, 270], [400, 325], [700, 338]), rim = [...top, [1305, 306], [1300, 368], [1484, 392]], red = '#b3171c', blue = '#2487d6';
  side([[48, 112], ...rim, [1455, 485], [1455, 515], [85, 515], [66, 180]], 0, red, .16); // hai vách thân
  k.poly(q([[40, 72], [98, 72], [104, 150], [150, 515], [85, 515], [66, 180]]), .24, red); // mũi thuyền
  side([[48, 112], ...rim, [1455, 485], [1418, 480], [1432, 428], [1246, 402], [1244, 360], ...low.reverse(), [56, 172]], .05, blue); // dải xanh
  side([...rim, ...rim.map(([x, y]) => [x - 3, y + 9]).reverse()], .07, '#34495e', .3); // gờ trên
  const wave = dy => bez([106, 345 + dy], [150, 270 + dy], [230, 310 + dy], [330, 385 + dy], 8).concat(bez([330, 385 + dy], [430, 450 + dy * .7], [530, 470 + dy * .5], [625, 476 + dy * .4], 8).slice(1));
  side([[85, 520], ...wave(0), [1455, 485], [1500, 500], [1508, 522]], .12, '#1f7fc0', .1); // sóng
  for (const dy of [0, 34, 62]) { const l = wave(dy); side([...l, ...l.map(([x, y]) => [x, y + 7]).reverse()], .15, '#dff3ff'); }
  // sàn lát đá và bậc thang đuôi thuyền
  const slab = (a, b, y, h, c) => { const e = .1; k.poly([[a, beam(a) - e], [b, beam(b) - e], [b, -beam(b) + e], [a, -beam(a) + e]], h / 2, c, { flat: 1, y }); };
  slab(-6.8, SX, DECK, .2, '#a9a5a3'); for (let x = -5.5; x < SX; x += .8) slab(x, x + .03, DECK + .004, .01, '#8b8786'); for (let z = -1.6; z <= 1.6; z += .8) { const x0 = Math.max(-6, (Math.abs(z) - 1.4) / .2); k.box((x0 + SX) / 2, DECK, z, SX - x0, .004, .03, '#8b8786'); }
  for (let i = 1; i < STEP; i++) { const a = SX + (i - 1) * SL, y = DECK * (1 - i / STEP); slab(a, a + SL, y, y, '#b7b3b0'); slab(a + SL - .07, a + SL + .012, y + .006, .05, '#e9e5df'); } slab(SX - .07, SX + .012, DECK + .006, .05, '#e9e5df'); slab(SX - .1, SX, DECK, DECK, '#9b9795');
  // chậu hoa giấy trên sàn và bồn hoa phía sau
  const hoa = (x, y, z, s) => { for (let i = 0; i < 7; i++) k.add('ico', x + Math.sin(i * 2.4) * .34 * s, y + (i % 3) * .2 * s, z + Math.cos(i * 2.4) * .34 * s, .5 * s, .42 * s, .5 * s, i % 4 === 3 ? '#4d8a46' : ['#d02a7c', '#e24a94', '#b81f68'][i % 3]); };
  k.add('taper', 3, DECK + .22, -.75, .8, .44, .8, '#33383c', { rx: Math.PI }); k.cyl(3, DECK + .4, -.75, .05, .6, '#5c4030'); hoa(3, DECK + 1.05, -.75, .8);
  for (let x = -5; x < 6; x += .95) if (Math.abs(x + .6) > 1.6) { const z = -beam(x) - 1.3; k.box(x, 0, z, .96, .35, .9, '#eeeae2'); hoa(x, .6, z, 1.05); }
  const sail = [[505, 262], [706, -330], [728, -330], [728, -525], [1086, 111], ...bez([1086, 111], [960, 120], [860, 180], [850, 285]).slice(1), [850, 372], [505, 372]];
  k.poly(q(sail), .34, '#f2f3f6'); for (const y of [-262, -95, 64, 236]) { const [[x, yy]] = q([[735, y]]); for (const s of [-1, 1]) { k.box(x, yy, s * .4, .75, .07, .26, '#d3d7de'); } }
  const [[fx, fy]] = q([[722, -345]]); k.cyl(fx, fy, 0, .045, 5.2, '#59636b'); k.add('ball', fx, fy + 5.24, 0, .16, .16, .16, '#ffd21f'); P.quocKy(k, fx + .03, fy + 3.55, 0, 2.25, .13, 12, 1);
  // mặt sau canh phải để chữ nằm sát cột buồm, không tràn ra mép nghiêng
  for (const s of [-1, 1]) { const sg = (t, X, Y, W, H, res) => { const [[x, y]] = q([[X, Y]]); k.sign(t, x + W / 2, y, s * .36, W, H, { ry: s < 0 ? Math.PI : 0, bg: 'none', fg: '#b5121b', align: s < 0 ? 'right' : 'left', res }); }; sg('MŨI\nCÀ MAU', 782, -90, 1.98, 1.6, 120); sg('8°37\'30" VĨ ĐỘ BẮC\n104°43\' KINH ĐỘ ĐÔNG', 782, 20, 2.24, .6, 180); }
}
export function boatWalls(k) { for (let x = -7; x < 6.6; x += .45) for (const s of [-1, 1]) k.wall(x + .22, s * (beam(x + .22) - .08), .46, .2, x < 5 ? 2.4 : 1.4); k.wall(-7.1, 0, .5, .6, 3); k.wall(-1, 0, 3.5, .7, 9); k.wall(3, -.75, .7, .7, 2.6); for (let x = -5; x < 6; x += .95) if (Math.abs(x + .6) > 1.6) k.wall(x, -beam(x) - 1.3, .96, .9, 1.3); }
export function plaza(k, rad) { // sân tròn lát đá, viền vàng, lan can và đèn trụ phía biển (−z)
  const c = R => Array.from({ length: 40 }, (_, i) => [Math.cos(i * .15708) * R, Math.sin(i * .15708) * R]); k.poly(c(rad), .3, '#b9b3ab', { flat: 1, y: .1 }); k.poly(c(rad - 1.7), .3, '#e3b65a', { flat: 1, y: .115 }); k.poly(c(rad - 2.5), .3, '#c9c6c6', { flat: 1, y: .13 });
  for (let i = 0; i < 24; i++) k.at(0, 0, 0, i * Math.PI / 12, () => k.box(rad * .5, .131, 0, rad - 5.2, .004, .05, '#a5a1a2'));
  for (let i = 0; i <= 26; i++) { const a = Math.PI + (i - 1) / 24 * Math.PI, R = rad - .5, x = Math.cos(a) * R, z = Math.sin(a) * R; k.box(x, .1, z, .3, .75, .3, '#eeeae2'); if (i < 26) k.at(Math.cos(a + .0654) * R, 0, Math.sin(a + .0654) * R, -a - .0654 + Math.PI / 2, () => { k.box(0, .82, 0, R * .134, .16, .26, '#3b3d42'); k.box(0, .4, 0, R * .134, .08, .1, '#eeeae2'); }); }
  for (const a of [Math.PI * 1.08, Math.PI * 1.32, Math.PI * 1.68, Math.PI * 1.92]) k.at(Math.cos(a) * (rad - 1.2), .1, Math.sin(a) * (rad - 1.2), 0, () => { k.cyl(0, 0, 0, .2, .5, '#22252a'); k.cyl(0, 0, 0, .07, 4.4, '#22252a'); k.box(0, 3.9, 0, 1.3, .07, .07, '#22252a'); for (const [x, y] of [[-.6, 3.6], [.6, 3.6], [0, 4.5]]) { k.add('ball', x, y, 0, .28, .36, .28, '#fff0c8', { lit: 1 }); } k.halo(0, 4, 0, 5, '#ffc878', true); k.pool(0, 1, 5, '#ffb060', .06); });
}
