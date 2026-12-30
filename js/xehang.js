// Xe nước mía và xe cơm chiên: khung inox, tủ kính, bảng in hình. Mặt khách nhìn vào là +z.
import { still, extra } from './people.js';
const INOX = '#cfd4d7', DARK = '#9aa2a7', PI = Math.PI;
// ---- hình in trên bảng, vẽ bằng canvas trong khung W x H đơn vị
const art = (W, H, fn) => (c, x, y, w, h) => { c.save(); c.translate(x, y); c.scale(w / W, h / H); c.lineJoin = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle'; fn(c); c.restore(); };
const oval = (c, x, y, a, b, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b, rot, 0, 7); c.fill(); };
const text = (c, t, x, y, size, max, fill, o = {}) => { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `900 ${size}px ${o.font || 'Georgia, "Times New Roman", serif'}`; const m = c.measureText(t).width; if (m > max) c.scale(max / m, 1); if (o.shadow) { c.strokeStyle = c.fillStyle = o.shadow; c.lineWidth = o.lw || size * .2; c.strokeText(t, size * .05, size * .07); } if (o.edge) { c.strokeStyle = o.edge; c.lineWidth = o.lw || size * .2; c.strokeText(t, 0, 0); } c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); };
const leaf = (c, x, y, l, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, -l * .16, l, 0); c.quadraticCurveTo(l * .5, l * .16, 0, 0); c.fill(); c.restore(); };
function pine(c, x, y, s) { for (let i = 0; i < 9; i++) leaf(c, x, y - s * .5, s * .95, -PI / 2 + (i - 4) * .24, i % 2 ? '#2f7a33' : '#4d9a3c'); oval(c, x, y, s * .4, s * .58, '#d98d1e'); c.strokeStyle = '#8a5410'; c.lineWidth = s * .04; for (let i = -2; i < 3; i++) for (const q of [-1, 1]) { c.beginPath(); c.moveTo(x + i * s * .15 - q * s * .16, y - s * .4); c.lineTo(x + i * s * .15 + q * s * .16, y + s * .4); c.stroke(); } }
const mia = art(680, 460, c => {
  const g = c.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, '#d9df16'); g.addColorStop(.6, '#b7d30f'); g.addColorStop(1, '#8fc31a'); c.fillStyle = g; c.fillRect(0, 0, 680, 460);
  // sóng nước
  for (const [col, y, k] of [['#8fd3f2', 372, 0], ['#3d9fdc', 392, 2], ['#1c6fb8', 418, 4]]) { c.fillStyle = col; c.beginPath(); c.moveTo(0, 460); for (let x = 0; x <= 680; x += 10) c.lineTo(x, y + Math.sin(x * .021 + k) * 13 + Math.sin(x * .06 + k) * 6); c.lineTo(680, 460); c.fill(); } for (let i = 0; i < 46; i++) oval(c, (i * 97) % 680, 338 + (i * 53) % 70, 2 + i % 4, 2 + i % 4, i % 2 ? '#e8f8ff' : '#7fcdf0');
  // bình nước mía
  c.strokeStyle = '#eef6e0'; c.lineWidth = 9; c.beginPath(); c.ellipse(28, 385, 22, 30, 0, 0, 7); c.stroke(); c.fillStyle = '#d6e27a'; c.beginPath(); c.moveTo(42, 350); c.lineTo(98, 350); c.lineTo(108, 440); c.lineTo(32, 440); c.fill(); c.fillStyle = 'rgba(255,255,255,.65)'; c.fillRect(40, 330, 60, 24); c.fillRect(48, 356, 9, 74);
  // sầu riêng
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; leaf(c, 236 + Math.cos(a) * 44, 376 + Math.sin(a) * 40, 17, a, '#4f6b1c'); } oval(c, 236, 376, 50, 46, '#77902c'); for (let i = 0; i < 30; i++) oval(c, 200 + (i * 37) % 72, 346 + (i * 23) % 60, 4, 4, i % 2 ? '#56701f' : '#93a83c'); oval(c, 214, 398, 40, 21, '#fff3c0', .4); oval(c, 214, 398, 31, 14, '#f3cb3e', .4);
  // lóng mía, ly nước mía
  for (const [x, a] of [[372, -.16], [408, .2]]) { c.save(); c.translate(x, 345); c.rotate(a); c.fillStyle = '#7d9c33'; c.fillRect(-13, -44, 26, 88); c.fillStyle = '#50661d'; c.fillRect(-13, -12, 26, 5); oval(c, 0, -44, 13, 6, '#e9efb4'); c.restore(); } for (let i = 0; i < 6; i++) leaf(c, 390, 392, 92, -PI + .35 + i * .5, i % 2 ? '#3f8a35' : '#67ad3c'); c.fillStyle = '#e3ec9a'; c.beginPath(); c.moveTo(358, 356); c.lineTo(426, 356); c.lineTo(418, 438); c.lineTo(366, 438); c.fill(); oval(c, 392, 356, 34, 9, '#f7fad8'); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(368, 366, 8, 62);
  // tắc, dâu, thơm
  for (const [x, y] of [[484, 372], [510, 388], [482, 402]]) { oval(c, x, y, 18, 17, '#8fae2a'); oval(c, x - 5, y - 6, 5, 4, '#d3e27c'); } leaf(c, 500, 358, 40, -.5, '#2f7d36'); for (const [x, y] of [[600, 306], [628, 294], [622, 322]]) { oval(c, x, y, 16, 18, '#d61f2c'); leaf(c, x, y - 14, 15, -2.6, '#3f9a3c'); leaf(c, x, y - 14, 15, -.5, '#3f9a3c'); for (let i = 0; i < 5; i++) oval(c, x - 8 + i * 4, y - 4 + (i % 3) * 6, 1.4, 2, '#ffe08a'); } pine(c, 566, 392, 62); pine(c, 606, 384, 66); pine(c, 646, 396, 62); for (const x of [586, 624]) { oval(c, x, 434, 24, 17, '#e9b21f'); oval(c, x, 434, 18, 12, '#ffe15a'); }
  text(c, 'Nước', 92, 74, 74, 170, '#4a2a86', { rot: -.42, edge: '#ffffff', lw: 10 }); text(c, 'MÍA', 384, 158, 178, 400, '#d9202a', { edge: '#ffffff', lw: 26 }); text(c, 'Nguyên Chất', 330, 272, 76, 490, '#20307f', { edge: '#ffffff', lw: 14 });
  text(c, 'Thơm Ngon - Tinh Khiết', 350, 436, 40, 470, '#c3164c', { edge: '#ffffff', lw: 8, font: 'italic Georgia, "Times New Roman", serif' });
});
const glass = c => { c.fillStyle = 'rgba(196,224,232,.15)'; c.fillRect(0, 0, 680, 680); c.fillStyle = 'rgba(255,255,255,.13)'; for (const x of [90, 170, 470]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 46, 0); c.lineTo(x - 130, 680); c.lineTo(x - 176, 680); c.fill(); } };
const pane = art(680, 680, glass);
const miaTop = art(680, 300, c => { glass(c); const o = { edge: '#e6ee35', lw: 15 }; text(c, 'Nước Mía', 184, 88, 84, 276, '#e0252f', o); text(c, 'Đánh Bọt', 500, 88, 84, 276, '#22a83a', o); text(c, 'Siêu Ngon', 350, 208, 94, 320, '#e0252f', o); });
const hot = art(340, 400, c => { c.save(); glass(c); c.restore(); c.save(); c.translate(170, 190); c.rotate(-.18); c.fillStyle = '#e3202b'; c.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283, q = i % 2 ? .66 : 1; c.lineTo(Math.cos(a) * 132 * q, Math.sin(a) * 86 * q); } c.fill(); c.restore(); text(c, 'HOT', 170, 190, 80, 150, '#f4e52c', { rot: -.3 }); });
// ---- bảng cơm chiên
const RED = '#cf1a22', YEL = '#f6d21f', TEN = 'CƠM CHIÊN DƯƠNG CHÂU';
function dish(c, x, y, s) { // đĩa cơm gà, tô cơm chiên, chén canh
  c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 9; i++) oval(c, -70 + i * 17, -62 - (i % 3) * 9, 21, 15, i % 2 ? '#4fa53a' : '#7cc24a', i); oval(c, -48, -28, 40, 36, '#fbfbf6'); for (let i = 0; i < 26; i++) oval(c, -76 + (i * 31) % 56, -52 + (i * 17) % 44, 4, 2, '#e2e2d6', i); oval(c, 14, -54, 34, 21, '#8a3f14', .3); oval(c, 8, -60, 20, 9, '#c4702a', .3);
  oval(c, -10, 46, 122, 44, '#d9d9d6'); oval(c, -10, 41, 120, 42, '#ffffff'); oval(c, -18, 18, 42, 33, '#edc24a'); for (let i = 0; i < 30; i++) oval(c, -50 + (i * 23) % 64, -4 + (i * 13) % 42, 4, 2, i % 2 ? '#f8dd7c' : '#d49f2a', i); oval(c, 44, 34, 40, 21, '#a8531a', -.35); oval(c, 38, 27, 25, 9, '#dc8d3a', -.35); c.strokeStyle = '#f3e3c4'; c.lineWidth = 8; c.beginPath(); c.moveTo(74, 14); c.lineTo(88, -10); c.stroke();
  for (let i = 0; i < 4; i++) { oval(c, -92 + i * 17, 46 + i * 4, 16, 11, '#d6402c'); oval(c, -92 + i * 17, 46 + i * 4, 10, 6, '#f08a68'); } for (let i = 0; i < 4; i++) { oval(c, -34 + i * 17, 65, 15, 8, '#5fa846'); oval(c, -34 + i * 17, 65, 11, 5, '#d5edb4'); }
  oval(c, 104, -10, 58, 44, '#1f1f21', -.12); oval(c, 104, -26, 55, 27, '#35322f', -.12); oval(c, 104, -31, 47, 22, '#e5a63c', -.12); for (let i = 0; i < 44; i++) oval(c, 66 + (i * 29) % 78, -46 + (i * 11) % 30, 5, 3, ['#f7d98a', '#e2553c', '#5aa642', '#f3a58a', '#fff0c0'][i % 5], i);
  oval(c, -124, 0, 38, 25, '#e6e6e4'); oval(c, -124, -9, 37, 16, '#ffffff'); oval(c, -124, -9, 30, 11, '#dca35a'); for (let i = 0; i < 8; i++) oval(c, -144 + (i * 13) % 40, -12 + (i * 5) % 9, 4, 3, i % 2 ? '#5aa642' : '#d84a34'); oval(c, 142, 52, 25, 16, '#ffffff'); oval(c, 142, 49, 18, 9, '#4a1a10'); c.restore();
}
const name = (c, x, y, size, max, rot = 0) => text(c, TEN, x, y, size, max, '#d61f2c', { rot, edge: '#ffffff', shadow: '#1b1f4a', lw: size * .2 });
const comFront = art(860, 440, c => { c.fillStyle = RED; c.fillRect(0, 0, 860, 440); c.fillStyle = YEL; c.beginPath(); c.roundRect(48, 26, 764, 92, 46); c.fill(); c.beginPath(); c.moveTo(0, 366); c.lineTo(560, 366); c.lineTo(860, 306); c.lineTo(860, 372); c.lineTo(600, 424); c.lineTo(0, 424); c.fill(); name(c, 430, 74, 62, 700); text(c, '20K', 200, 244, 190, 330, YEL, { font: '"Be Vietnam Pro", sans-serif' }); dish(c, 610, 236, 1.22); text(c, 'NÓNG HỔI · ĐẦY ĐẶN · GIAO TẬN NƠI', 300, 396, 34, 520, RED, { font: '"Be Vietnam Pro", sans-serif' }); });
const comTop = art(860, 160, c => { c.fillStyle = YEL; c.fillRect(0, 0, 860, 160); name(c, 430, 84, 86, 800); });
const comSide = art(400, 440, c => { c.fillStyle = RED; c.fillRect(0, 0, 400, 440); c.fillStyle = YEL; c.fillRect(0, 0, 400, 150); text(c, 'CƠM CHIÊN', 200, 46, 54, 350, '#d61f2c', { edge: '#ffffff', shadow: '#1b1f4a', lw: 11 }); text(c, 'DƯƠNG CHÂU', 200, 106, 54, 350, '#d61f2c', { edge: '#ffffff', shadow: '#1b1f4a', lw: 11 }); dish(c, 200, 296, 1.05); });
// ---- phần chung
const put = (k, id, draw, x, y, z, w, h, ry = 0, res = 260) => k.sign(id, x, y, z, w, h, { draw, ry, res });
function caster(k, x, z, r, hub, turn = .3) { k.at(x, 0, z, turn, () => { k.add('tube', 0, r, 0, r * 2, .06, r * 2, '#1d1e20', { rz: PI / 2 }); k.add('tube', 0, r, 0, r * 1.15, .068, r * 1.15, hub, { rz: PI / 2 }); k.add('tube', 0, r, 0, r * .4, .1, r * .4, '#dfe3e6', { rz: PI / 2 }); for (const s of [-.05, .05]) k.box(s, r * .8, 0, .012, r * 1.5, r * .8, '#b9c0c4'); k.box(0, r * 2.18, 0, .13, .03, .13, '#b9c0c4'); }); }
const post = (k, x, z, y0, y1, w = .045) => k.box(x, y0, z, w, y1 - y0, w, INOX);

export function xeNuocMia(k, r, x, z, ry) {
  k.at(x, 0, z, ry, () => {
    const W = 1.5, D = .8, Y = 1.13, T = 2.42, hw = W / 2, hd = D / 2; k.wall(0, 0, W + .15, D + .1, 2.4); for (const s of [-1, 1]) for (const q of [-1, 1]) caster(k, s * (hw - .12), q * (hd - .13), .085, '#6f777c', s * .35);
    // thùng dưới
    k.box(0, .2, 0, W, Y - .24, D, '#d3d8da'); put(k, 'mia', mia, 0, .645, hd + .006, W - .04, Y - .29, 0, 460); for (const s of [-1, 1]) put(k, 'mia', mia, s * (hw + .006), .645, 0, D - .04, Y - .29, s * PI / 2, 200);
    k.box(0, Y - .05, 0, W + .06, .05, D + .06, INOX); for (const s of [-1, 1]) { k.beam([s * hw, 1.02, .16], [s * (hw + .1), .96, .16], .03, .03, INOX); k.beam([s * (hw + .1), .97, .16], [s * (hw + .1), .7, .16], .03, .03, INOX); k.beam([s * (hw + .1), .7, .16], [s * hw, .63, .16], .03, .03, INOX); }
    // khung và kính
    for (const s of [-1, 1]) for (const q of [-1, 1]) { k.cyl(s * hw, Y, q * hd, .025, T - Y, INOX); k.add('ball', s * hw, T + .01, q * hd, .066, .066, .066, INOX); } for (const y of [1.88, T - .08]) { for (const q of [-1, 1]) k.box(0, y, q * hd, W, .035, .03, INOX); for (const s of [-1, 1]) k.box(s * hw, y, 0, .03, .035, D, INOX); } k.box(0, T - .05, hd, W, .07, .035, INOX); k.box(0, T - .06, 0, W - .04, .02, D - .04, '#e4e8ea');
    k.box(.02, Y, hd, .035, .75, .03, INOX); k.box(hw - .05, Y, hd, .025, .75, .025, DARK); k.box(.38, Y, hd, .7, .025, .035, INOX);
    put(k, 'miatop', miaTop, 0, 2.115, hd + .012, W - .06, .42, 0, 420); put(k, 'miahot', hot, .38, 1.5, hd + .02, .68, .7, 0, 260); for (const s of [-1, 1]) put(k, 'kinh', pane, s * hw, 1.76, 0, D - .06, 1.16, s * PI / 2, 90);
    // máy ép mía hai trục
    k.at(-.36, Y, .06, 0, () => { for (const s of [-1, 1]) k.box(s * .235, 0, 0, .1, .44, .36, '#dde2e4'); k.box(0, 0, 0, .4, .13, .34, '#c5cbce'); k.box(0, .3, 0, .38, .12, .32, '#e6eaec'); for (const [y, q] of [[.17, .06], [.25, -.04]]) k.add('tube', 0, y, q, .1, .38, .1, '#8d959a', { rz: PI / 2 }); k.beam([0, .22, .1], [.05, .3, .5], .04, .04, '#b8c26a'); k.add('tube', .31, .28, 0, .13, .03, .13, '#25282a', { rz: PI / 2 }); k.box(0, .02, .22, .26, .02, .16, '#e8edef'); k.cyl(0, .04, .22, .045, .13, '#cbd96e'); });
    // mía cây dựng sau, thùng đá, ly nhựa, tắc
    for (let i = 0; i < 13; i++) { const u = -.62 + i * .052, y = 1.98 + (i * 7 % 5) * .05; k.beam([u, Y, -hd + .06 + (i % 2) * .05], [u + .03, y, -hd + .05], .034, .034, i % 3 ? '#8a9a3c' : '#6f7d2c'); for (const t of [.25, .5, .75]) k.box(u + .03 * t, Y + (y - Y) * t, -hd + .055 + (i % 2) * .03, .042, .014, .042, '#d7dca0'); }
    k.box(.5, Y, -.14, .38, .3, .34, '#d6402f'); k.box(.5, Y + .3, -.14, .4, .04, .36, '#f3f1ea'); for (let i = 0; i < 3; i++) for (let j = 0; j < 5 - i; j++) k.cyl(.17 + i * .1, Y + j * .055, .17, .04, .05, j % 2 ? '#f4f8f4' : '#dfeadf'); for (let i = 0; i < 9; i++) k.add('ball', .5 + (i % 3) * .06, Y + .03 + (i > 5 ? .045 : 0), .16 + (i / 3 | 0) % 2 * .06, .055, .055, .055, i % 2 ? '#6fa32c' : '#8dbb36');
    k.box(0, T - .1, .1, .9, .03, .05, '#fff3d0', { lit: 1 }); k.halo(0, T - .15, .25, 2.2, '#ffe2a8', true); k.pool(0, 1.1, 2.4, '#ffc878');
  });
}
export function xeCom(k, r, x, z, ry) {
  k.at(x, 0, z, ry, () => {
    const W = 1.7, D = .84, Y = 1.12, T = 2.3, hw = W / 2, hd = D / 2; k.wall(0, 0, W + .9, D + .1, 2.3); for (const s of [-1, 1]) for (const q of [-1, 1]) caster(k, s * (hw - .12), q * (hd - .14), .13, '#c0202a', s * q * .5);
    k.box(0, .3, 0, W, Y - .34, D, RED); put(k, 'comfront', comFront, 0, .69, hd + .006, W, Y - .34, 0, 440); for (const s of [-1, 1]) put(k, 'comside', comSide, s * (hw + .006), .69, 0, D, Y - .34, s * PI / 2, 260); k.box(0, Y - .05, 0, W + .03, .05, D + .03, INOX);
    for (const s of [-1, 1]) for (const q of [-1, 1]) post(k, s * (hw - .025), q * (hd - .025), Y, 2.02); post(k, .04, hd - .025, Y, 2.02); post(k, .04, -hd + .025, Y, 2.02);
    // bảng tên trên nóc
    k.box(0, 2.0, hd - .02, W + .03, T - 1.98, .05, YEL); put(k, 'comtop', comTop, 0, 2.16, hd + .012, W + .03, T - 1.98, 0, 330); k.box(0, 2.0, 0, W, .03, D, '#dfe4e6'); for (const s of [-1, 1]) k.box(s * hw, 2.0, 0, .03, .12, D, YEL);
    // vách inox bên trái, chảo cơm chiên trên bếp
    k.box(-hw / 2 + .02, Y, hd - .015, hw - .05, .3, .02, '#c2c8cb'); k.box(-hw + .012, Y, 0, .02, .3, D - .08, '#b9c0c4'); k.box(-.42, Y, -.04, .5, .09, .46, '#4a5054'); k.add('tube', -.42, Y + .105, -.04, .26, .02, .26, '#3a8ff0', { lit: 1 }); k.add('ball', -.42, Y + .23, -.04, .54, .24, .54, '#26282a'); k.add('tube', -.42, Y + .25, -.04, .545, .035, .545, '#3a3d40'); k.add('ball', -.42, Y + .245, -.04, .46, .14, .46, '#e9b04a'); k.beam([-.42, Y + .26, -.28], [-.42, Y + .34, -.58], .035, .035, '#6b4326');
    k.detail(() => { for (let i = 0; i < 34; i++) { const a = i * 2.4, q = Math.sqrt(i / 34) * .19; k.add('ball', -.42 + Math.cos(a) * q, Y + .312 - q * q * 1.1, -.04 + Math.sin(a) * q, .034, .02, .026, ['#f8dc8c', '#e2553c', '#5aa642', '#f3a58a', '#fff0c0'][i % 5]); } }); k.beam([-.34, Y + .3, .04], [-.12, Y + .56, .18], .02, .03, '#d5dadd'); k.emit('hoi', -.42, Y + .4, -.04);
    // tủ kính bên phải: ba tầng đồ ăn
    const cx = hw / 2 + .01, cw = hw - .08; for (const y of [Y + .3, Y + .58]) { k.box(cx, y, 0, cw, .014, D - .08, '#b9dcd6'); k.box(cx, y, hd - .04, cw, .018, .012, '#5fb3a4'); }
    for (const [i, c, q] of [[0, '#b8652a', 0], [1, '#d6452f', 0], [2, '#f3d36a', 0], [0, '#7fb848', 1], [1, '#e08a4a', 1], [2, '#f5efe0', 1]]) { const u = cx - .25 + i * .25, y = Y + q * .3 + (q ? .014 : 0); k.box(u, y, .1, .22, .06, .3, '#e0e4e6'); for (let j = 0; j < 7; j++) k.add('ball', u - .06 + (j % 3) * .06, y + .07, .02 + (j / 3 | 0) * .075, .075, .05, .085, c); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { k.box(cx - .25 + i * .25, Y + .6 + j * .06, .06, .19, .05, .19, '#fbfaf5'); k.box(cx - .25 + i * .25, Y + .645 + j * .06, .06, .195, .008, .195, '#d9dcd6'); }
    put(k, 'kinh', pane, cx, Y + .44, hd - .004, cw, .84, 0, 90); for (const s of [-1, 1]) put(k, 'kinh', pane, s < 0 ? .04 : hw, Y + .44, 0, D - .08, .84, s * PI / 2, 90);
    // hai cánh bàn gập
    for (const s of [-1, 1]) { k.box(s * (hw + .23), Y - .09, 0, .46, .035, D - .06, INOX); for (const q of [-1, 1]) k.beam([s * hw, .68, q * (hd - .08)], [s * (hw + .4), Y - .09, q * (hd - .08)], .025, .025, DARK); }
    for (const [u, w, c] of [[-1.16, .1, '#d6202a'], [-1.04, .1, '#3a2414'], [-1.1, -.08, '#e88a1c']]) { k.cyl(u, Y - .055, w, .032, .17, c); k.add('cone', u, Y + .145, w, .05, .07, .05, '#f3efe4'); } for (let j = 0; j < 6; j++) k.cyl(1.1, Y - .055 + j * .02, .05, .1, .014, '#f7f6f1'); k.cyl(1.08, Y - .055, -.2, .05, .13, '#c9ced1'); for (let i = 0; i < 6; i++) k.box(1.06 + i * .009, Y, -.2 + (i % 3) * .012, .007, .22, .007, i % 2 ? '#c8a06a' : '#d5dadd');
    k.box(0, 1.96, .1, 1.1, .03, .05, '#fff3d0', { lit: 1 }); k.halo(0, 1.9, .3, 2.2, '#ffe2a8', true); k.pool(0, 1.1, 2.4, '#ffc878'); still(k, -.42, -.82, 0, { ...extra(r), hat: 0 }, 0, 0);
  });
}
