// Bến xe Miền Tây: cổng số 2 ngoài đường và nhà bán vé trong sân, dựng theo ảnh thật.
import * as P from './props.js';
import { still, extra, car } from './people.js';
const RED = '#d01c1f', BLUE = '#2447b8', W = '#eceae3', back = { ry: Math.PI, bg: 'none' };

export function gateTwo(k, r) { // gốc ở giữa cổng, mặt cổng quay ra đường (−z)
  for (const s of [-1, 1]) { k.add('tube', s * 10.6, 3.2, 0, 2.3, 6.4, 2.3, '#dfddd6'); k.box(s * 10.6, 0, 0, 3, .5, 3, '#b9b4a8'); k.wall(s * 10.6, 0, 2.3, 2.3, 6); k.box(s * 13.2, 0, .2, 4, 1.1, .6, '#b7b1a4'); k.wall(s * 13.2, .2, 4, .7, 1.2); P.pot(k, s * 8.4, -1.4, 'mai', 1.7, .16); }
  // mái mỏng vểnh hai đầu
  k.poly([[-17, 8], [-15.4, 7.1], [-12, 6.4], [12, 6.4], [15.4, 7.1], [17, 8], [16.6, 8.15], [-16.6, 8.15]], 2.7, '#dcdad3'); k.box(0, 8.12, 0, 33, .12, 5.2, '#efeee9'); for (const z of [-2.5, 2.5]) { k.box(0, 8.75, z, 32, .06, .06, '#8d9499'); for (let x = -16; x <= 16; x += 2) k.box(x, 8.2, z, .05, .6, .05, '#8d9499'); }
  k.box(0, 5.75, -1, 19, .16, .16, '#7d8489'); for (let x = -8; x <= 8; x += 4) k.box(x, 5.8, -1, .1, .7, .1, '#7d8489');
  // bảng tên lớn
  k.box(0, 8.2, 0, 17, 7.6, 1.6, W); for (const y of [11.9]) k.box(0, y, -.82, 17, .07, .05, '#b3b0a6'); for (const x of [-4.2, 0, 4.2]) k.box(x, 12, -.82, .05, 3.8, .04, '#c4c1b7');
  for (const s of [-1, 1]) { const o = { ry: s < 0 ? Math.PI : 0, bg: 'none' }; k.sign('CÔNG TY CỔ PHẦN BẾN XE MIỀN TÂY', s * .9, 10.75, s * .86, 14, 1.25, { ...o, fg: '#23262b', res: 70 }); k.sign('WEST COACH STATION JOINT STOCK COMPANY', s * .9, 9.8, s * .86, 13.4, .62, { ...o, fg: '#23262b', res: 70, weight: 700 }); k.sign('395 Kinh Dương Vương, TP. Hồ Chí Minh', s * .9, 9.1, s * .86, 10, .42, { ...o, fg: '#4a4d52', res: 80, weight: 700 }); k.add('tube', -s * 7.3, 10.6, s * .84, 1.4, .1, 1.4, '#e8a62c', { rx: Math.PI / 2 }); k.add('tube', -s * 7.3, 10.6, s * .87, 1, .1, 1, '#2f7fb5', { rx: Math.PI / 2 });
    k.add('tube', 0, 13.9, s * .84, 5, .12, 2.7, '#9aa0a3', { rx: Math.PI / 2 }); k.add('tube', 0, 13.9, s * .88, 4.6, .12, 2.3, '#d9dbda', { rx: Math.PI / 2 }); k.sign('SAMCO', 0, 13.9, s * .97, 3.9, 1.1, { ...o, fg: '#5d6468', res: 80 }); }
  k.sign('CỔNG SỐ 2', 0, 5.1, -1.1, 5.4, 1, { ry: Math.PI, bg: '#e9b872', fg: RED, res: 90 }); k.sign('THƯỢNG LỘ BÌNH AN', 0, 5.1, -.9, 5.4, 1, { bg: '#e9b872', fg: RED, res: 90 });
  // vây cao bo tròn, có lỗ tròn
  const arc = (a, b) => Array.from({ length: 9 }, (_, i) => { const t = a + (b - a) * i / 8; return [-12.7 + Math.cos(t) * .85, 12.4 + Math.sin(t) * 1.25]; }), H = Math.PI / 2;
  k.poly([[-12.7, 8], [-11, 8], [-11, 16.4], [-12.7, 15.6], ...arc(H, -H)], .9, '#e4e2dc'); k.poly([[-12.7, 8], ...arc(-H, -3 * H), [-12.7, 15.6], [-14, 14.4], [-14.9, 12.4], [-15.2, 10], [-15.2, 8]], .9, '#e4e2dc');
  for (const x of [-7, -2.4, 2.4, 7]) { k.add('tube', x, 16.7, -.9, .06, 2.2, .06, '#6e757a', { rx: -.7 }); k.box(x, 17.4, -1.9, .7, .2, .4, '#fff3d6', { lit: 1 }); k.halo(x, 17.3, -2, 3, '#ffe2b0'); }
  for (let i = 0; i < 6; i++) P.lantern(k, -7.5 + i * 3, 5.3, .2, 1.2); k.halo(0, 5.6, -.6, 10, '#ffdca0', true); k.pool(0, -1.4, 11, '#ffc070'); for (const s of [-1, 1]) k.halo(s * 6, 9, -2.6, 9, '#fff0d0');
  for (let i = 0; i < 5; i++) k.box(0, .046, 3.4 + i * .75, 17, .01, .22, '#e2bf4a'); k.box(0, .047, 9, .3, .01, 2.6, '#efece2'); for (const s of [-1, 1]) k.box(s * .55, .047, 10.2, 1.2, .01, .28, '#efece2', { ry: s * .7 });
  k.sign('5', -10.6, 3.6, -1.22, .9, .9, { ry: Math.PI, bg: '#fff', fg: '#222', border: RED, res: 90 }); P.umbrella(k, -13.6, -2.2, '#e8b08a', '#f3dcc4'); P.umbrella(k, 13.8, -2.2, '#4f9a5a', '#f2c63c'); P.table(k, r, -13.6, -2.1); P.table(k, r, 13.8, -2.1);
}

export function gateOne(k) { // cổng số 1 cho xe ra vào, nhỏ hơn cổng số 2, cùng kiểu mái vểnh; gốc ở giữa cổng, mặt quay ra đường (−z)
  for (const s of [-1, 1]) { k.add('tube', s * 4.75, 2.7, 0, 1.3, 5.4, 1.3, '#dfddd6'); k.box(s * 4.75, 0, 0, 1.8, .45, 1.8, '#b9b4a8'); k.box(s * 4.75, .45, 0, 1.45, .16, 1.45, RED); k.wall(s * 4.75, 0, 1.5, 1.5, 6); k.halo(s * 4.75, 4.6, -.9, 4, '#ffe2b0'); }
  k.poly([[-6.9, 6.7], [-6, 5.9], [-4.4, 5.4], [4.4, 5.4], [6, 5.9], [6.9, 6.7], [6.6, 6.85], [-6.6, 6.85]], 1.9, '#dcdad3'); k.box(0, 6.82, 0, 13.1, .1, 3.7, '#efeee9'); for (const z of [-1.8, 1.8]) { k.box(0, 7.3, z, 12.6, .06, .06, '#8d9499'); for (let x = -6; x <= 6; x += 2) k.box(x, 6.9, z, .05, .43, .05, '#8d9499'); }
  k.box(0, 6.9, 0, 9.4, 3.3, 1, W); k.box(0, 6.9, -.02, 9.42, .28, 1.04, BLUE); for (const s of [-1, 1]) { const o = { ry: s < 0 ? Math.PI : 0, bg: 'none' }; k.sign('BẾN XE', s * -2.75, 9.3, s * .53, 3.3, 1, { ...o, fg: BLUE, res: 90 }); k.sign('MIỀN TÂY', s * 1.3, 9.3, s * .53, 4.7, 1, { ...o, fg: RED, res: 90 }); k.sign('395 Kinh Dương Vương, TP. Hồ Chí Minh', 0, 8.38, s * .53, 8, .46, { ...o, fg: '#4a4d52', res: 90, weight: 700 }); }
  k.box(0, 5.25, -1, 8.4, .12, .12, '#7d8489'); for (const x of [-2.1, 2.1]) k.box(x, 5.2, -1, .08, .3, .08, '#7d8489'); k.box(0, 4.42, -1, 5, .88, .12, '#7d8489'); k.sign('CỔNG SỐ 1', 0, 4.86, -1.08, 4.9, .82, { ry: Math.PI, bg: '#e9b872', fg: RED, res: 100 }); k.sign('THƯỢNG LỘ BÌNH AN', 0, 4.86, -.92, 4.9, .82, { bg: '#e9b872', fg: RED, res: 100 });
  for (const x of [-3.7, -2.9, 2.9, 3.7]) P.lantern(k, x, 4.9, -1, 1); k.box(0, 5.32, .2, 5, .08, .3, '#fff6e0', { lit: 1 }); k.halo(0, 5.1, -.3, 7, '#ffdca0', true); k.pool(0, -.6, 7, '#ffc070'); P.pot(k, -6.1, -1.5, 'mai', 1.5, .16); P.pot(k, 6.1, -1.5, 'mai', 1.5, .16);
  // chốt bảo vệ và thanh chắn đang mở
  k.at(-3.25, 0, 4.2, 0, () => { k.box(0, 0, 0, 1.7, .12, 1.7, '#b9b4a8'); k.box(0, .12, 0, 1.5, .95, 1.5, '#2f6fa0'); k.box(0, 1.07, 0, 1.4, 1, 1.4, '#cfe3ec'); for (const x of [-.7, .7]) for (const z of [-.7, .7]) k.box(x, 1.05, z, .1, 1.1, .1, '#eceae3'); k.box(0, 2.12, 0, 2, .16, 2, W); k.sign('BẢO VỆ', 0, 1.92, -.78, 1.1, .26, { ry: Math.PI, bg: '#1f5fa8', fg: '#fff', res: 140 }); k.halo(0, 1.8, 0, 2.4, '#ffe6bc'); k.wall(0, 0, 1.8, 1.8, 2.4); });
  k.box(-2.1, 0, 2.7, .32, 1.05, .32, '#e8a62c'); k.wall(-2.1, 2.7, .4, .4, 1.1); for (let i = 0; i < 8; i++) { const a = 1.3, d = .25 + i * .5; k.add('box', -2.1 + Math.cos(a) * d, .95 + Math.sin(a) * d, 2.7, .5, .11, .07, i % 2 ? '#f4f1ea' : RED, { rz: a }); }
  for (let i = 0; i < 4; i++) k.box(1.2, .046, 2.6 + i * .7, 5, .01, .2, '#e2bf4a');
}

function chair(k, x, z, c) { // ghế xoay của người bán vé: chân năm nhánh có bánh xe, nệm, lưng tựa; người ngồi quay về −z
  k.soft(() => k.at(x, .2, z, 0, () => { for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4 + Math.PI / 2, u = Math.cos(a), v = Math.sin(a); k.beam([0, .12, 0], [u * .3, .08, v * .3], .04, .05, '#2a2d31'); k.add('ball', u * .3, .035, v * .3, .07, .07, .07, '#15161a'); }
    k.cyl(0, .1, 0, .03, .32, '#aeb4b8'); k.box(0, .4, 0, .3, .03, .3, '#2a2d31'); k.box(0, .43, 0, .5, .08, .48, c); k.beam([0, .42, .2], [0, .62, .29], .04, .06, '#2a2d31'); k.add('box', 0, .86, .3, .46, .5, .07, c, { rx: .1 }); for (const s of [-.27, .27]) { k.box(s, .42, .06, .035, .26, .035, '#2a2d31'); k.box(s, .67, 0, .055, .035, .28, '#2a2d31'); } }));
  k.wall(x, z, .5, .5, 1.2);
}

export function ticketHall(k, r) { // gốc ở giữa mặt tiền, phòng nằm phía +z, mặt tiền quay ra sân (−z)
  const L = 64, D = 14, h = 4.4, DOOR = [-20, 0, 20], R = (a, b) => a + r() * (b - a);
  k.box(0, 0, D / 2 - 1.6, L + 1, .18, D + 3.6, '#cfc8ba'); k.box(0, .18, D / 2, L - .4, .02, D - .3, '#e6e1d6'); for (let x = -31; x < 32; x += 2) k.box(x, .201, D / 2, .04, .003, D, '#c6bfb0'); for (let z = 1; z < D; z += 2) k.box(0, .201, z, L, .003, .04, '#c6bfb0');
  // tường: mặt trước có ba cửa ra vào và ô kính, mặt sau một cửa ra bãi xe
  for (const s of [-1, 1]) { k.box(s * L / 2, 0, D / 2, .3, h, D + .3, W); k.wall(s * L / 2, D / 2, .5, D + .4, h); }
  for (const [a, b] of [[-32, -2.5], [2.5, 32]]) { k.box((a + b) / 2, 0, D, b - a, h, .3, W); k.wall((a + b) / 2, D, b - a, .5, h); k.box((a + b) / 2, .2, D - .17, b - a, 1.1, .05, '#8fb4c9'); } k.box(0, 3.3, D, 5, h - 3.3, .3, W); k.sign('RA BÃI XE', 0, 3.8, D - .18, 3, .6, { ry: Math.PI, bg: '#0f6b45', fg: '#fff' }); k.sign('PHÒNG VÉ', 0, 3.8, D + .18, 3, .6, { bg: '#1f5fa8', fg: '#fff' });
  k.box(0, 3.3, 0, L, h - 3.3, .3, W); const PO = ['#e4572e', '#2e86c1', '#f2c63c', '#3c9d5a', '#d8453b', '#f3f0e6', '#c94f8a'];
  for (const [a, b] of [[-32, -22.5], [-17.5, -2.5], [2.5, 17.5], [22.5, 32]]) { const n = Math.round((b - a) / 3), w = (b - a) / n; k.wall((a + b) / 2, 0, b - a, .5, h); k.box((a + b) / 2, 0, 0, b - a, 1.05, .3, '#dcd7ca'); k.box((a + b) / 2, .2, -.17, b - a, .5, .05, '#2f6fa0');
    for (let i = 0; i <= n; i++) k.box(a + i * w, 1, 0, .16, 2.4, .22, '#c3cad0'); for (let i = 0; i < n; i++) { const x = a + (i + .5) * w; k.box(x, 2.75, -.05, w - .2, .5, .05, '#fdfbf4', { lit: 1 }); for (let j = 0; j < 3; j++) if (r() > .25) k.box(x - w / 3 + j * w / 3.1, 1.2 + r() * .3, -.06, w / 4, .7 + r() * .5, .04, P.pick(r, PO)); } }
  for (const x of DOOR) { for (const s of [-1, 1]) k.box(x + s * 2.5, 0, 0, .26, 3.4, .4, '#9aa7b0'); k.sign('CỬA VÀO PHÒNG VÉ', x, 3.75, -.2, 4.2, .6, { ry: Math.PI, bg: '#1f5fa8', fg: '#fff', res: 80 }); k.halo(x, 3, -1.4, 6, '#fff0d0', true); k.pool(x, -2, 7, '#ffe0a8', .19); }
  // hiên và mặt dựng
  k.box(0, h, -1.7, L + 1.4, .34, 3.9, '#f4f2ec'); k.box(0, h - .12, -3.6, L + 1.4, .5, .16, '#d8d5cb'); for (let x = -30; x <= 30; x += 7.5) if (Math.abs(x) > 1) { k.box(x, .1, -3.2, .5, h, .5, '#e9e6de'); k.wall(x, -3.2, .6, .6, h); }
  for (let i = 0; i < 9; i++) k.box(-28 + i * 7, h - .1, -1.8, 2.4, .08, .22, '#fbfdff', { lit: 1 });
  const f = pts => pts.map(([u, y]) => [-u, y]); k.at(0, .8, -.2, 0, () => { k.poly(f([[-32.4, 3.7], [-32.4, 6], [-13.6, 7.6], [-15.4, 11], [3.5, 10.6], [32.4, 6.6], [32.4, 3.7]]), .25, '#f1efe8'); k.at(0, 0, -.27, 0, () => { k.poly(f([[-13.6, 10.4], [-12, 7.7], [7, 7.7], [2.6, 10]]), .05, '#16302c'); for (let i = 0; i < 3; i++) { const u = -7.6 + i * 3.1; for (let j = 0; j < 5; j++) { const a = j / 5, b = (j + 1) / 5, q = t => [-(u + t * t * 4.6), 7.7 + Math.sin(t * 1.5) * 2.55, -.06]; k.beam(q(a), q(b), .5 - a * .22, .06, '#f1efe8'); } }
    for (const [u, y, q] of [[9.6, 8.3, 2.3], [15, 7.75, 1.7], [19.6, 7.3, 1.3], [23.4, 6.95, 1]]) { k.add('tube', -u, y, 0, q + .3, .12, q + .3, '#c9c6bc', { rx: Math.PI / 2 }); k.add('tube', -u, y, -.04, q, .14, q, '#2c5a4c', { rx: Math.PI / 2 }); } }); });
  const z = -.52; k.sign('BẾN XE', 10.9, 7.4, z, 6, 1.5, { ...back, fg: BLUE, res: 70 }); k.sign('MIỀN TÂY', 3.5, 7.4, z, 8.6, 1.5, { ...back, fg: RED, res: 70 }); k.sign('TICKET OFFICE', 7, 6.3, z, 8, .85, { ...back, fg: BLUE, res: 70 }); k.sign('KHU VỰC DNVT BÁN VÉ', 23.5, 5.9, z, 12, .95, { ...back, fg: '#a32025', res: 70 }); k.sign('KHU VỰC DNVT BÁN VÉ', -14, 6.1, z, 13, 1.05, { ...back, fg: '#a32025', res: 70 }); for (const x of [23, 7, -8, -20]) k.halo(x, 5.6, -2.6, 9, '#eaf0ff');
  // trần và mái
  k.box(0, h, D / 2, L, .2, D, '#f7f5ef'); k.wall(0, D / 2, L, D, .8, h); k.add('prism', 0, h + .2, D / 2, L + .6, 1.9, D + .8, '#9db4c2');
  for (let i = 0; i < 8; i++) for (const q of [3.6, 9.6]) k.box(-28 + i * 8, h - .1, q, 2.6, .08, .3, '#fbfdff', { lit: 1 }); for (let i = 0; i < 6; i++) { k.halo(-27 + i * 11, h - .4, 6.6, 5, '#f2f6ff', true); k.pool(-27 + i * 11, 6.6, 7, '#dfe6f5', .22); } for (let i = 0; i < 9; i++) P.lantern(k, -28 + i * 7, 3.75, 1.2, 1);
  // quầy vé dọc tường sau
  const T = ['CÀ MAU', 'BẠC LIÊU', 'CẦN THƠ', 'TIỀN GIANG', 'LONG AN'];
  T.forEach((t, i) => { const x = 28 - i * 5, z = 10.6; k.box(x, .2, z, 5, 1, .8, i % 2 ? '#2f6fa0' : '#c8302b'); k.box(x, 1.2, z, 5, .08, 1, '#f1ece0'); k.box(x + 2.5, .2, z + .2, .12, 3, 1.28, '#dfe4e7'); for (const s of [-1, 1]) k.box(x + s * 1.65, 1.28, z, 1.5, 1.3, .05, '#bcd6e2'); k.box(x, 3, z, 5, 1.3, .4, '#22303a'); k.sign(t, x, 3.98, z - .22, 4.6, .6, { ry: Math.PI, bg: '#143a5a', fg: '#fff', res: 80 }); k.sign('HẾT VÉ', x, 3.36, z - .22, 4.6, .56, { ry: Math.PI, bg: '#160b0b', fg: '#ff4433', res: 80 }); k.sign('' + (i + 21), x + 2, 2.4, z - .1, .5, .4, { ry: Math.PI, bg: '#fff', fg: RED, res: 100 }); k.box(x - .9, 1.28, z + .3, .5, .4, .06, '#1b1d22'); still(k, x, z + 1.1, Math.PI, extra(r), .62, .2); chair(k, x, z + 1.14, i % 2 ? '#c8302b' : '#2f6fa0'); k.halo(x, 3.4, z - .6, 2, '#ff4a30');
    for (let j = 0; j < 4; j++) if (r() > .3) { still(k, x + R(-.3, .3), z - 1.2 - j * 1.1, R(-.3, .3), extra(r), 0, .2); if (r() > .55) P.bag(k, r, x + .8, z - 1.2 - j * 1.1, .2); } }); k.wall(18, 10.6, 25, 1.1, 1.4); k.box(5.5, .2, 12.3, .14, 3.4, 3.2, '#dfe4e7'); k.wall(5.5, 12.3, .4, 3.4, 3.4);
  // ghế chờ
  for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { const x = -29 + a * 7.8, z = 5 + b * 5; for (let i = 0; i < 6; i++) { k.box(x + i * .72, .55, z, .62, .07, .55, '#2f8fb5'); k.box(x + i * .72, .62, z + .26, .62, .6, .06, '#2f8fb5'); if (r() > .4) still(k, x + i * .72, z - .1, Math.PI, extra(r), .5, .18); } k.box(x + 1.8, .2, z, 4.3, .36, .1, '#7d868c'); k.wall(x + 1.8, z, 4.4, .7, 1.1); P.bag(k, r, x - .7, z, .2); P.bag(k, r, x + 4.6, z, .2); }
  k.sign('GIỜ XE CHẠY\nCÀ MAU 19:00 · 21:00 · 23:00\nCẦN THƠ MỖI 30 PHÚT\nLONG AN · TIỀN GIANG MỖI 20 PHÚT', -17, 2.9, D - .2, 8, 2, { ry: Math.PI, bg: '#12324a', fg: '#ffe27a', weight: 700 }); for (const x of [-30.8, 3.6]) P.pot(k, x, 1.4, 'mai', 1.6, .2); k.sign('CHÚC MỪNG NĂM MỚI', -8, 3.9, .22, 9, .8, { bg: '#c8201e', fg: '#ffe27a' });
  for (const [x, z, c] of [[-25, -6.6, 'vf3'], [-11, -6.4, 'merc'], [25, -6.6, '#2f74b5'], [-18, -6.5, 'hyundai']]) { k.at(x, 0, z, Math.PI / 2, () => car(k, c)); k.wall(x, z, 4.4, 1.9, 1.5); } P.parked(k, r, 8, -5.2, 0, 7);
}
