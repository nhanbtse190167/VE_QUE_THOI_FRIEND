// Đồ dùng chung cho mọi tỉnh: nhà ống, cây, cột điện, đèn, hàng quán, đồ Tết.
import { still, extra, cub, scooter } from './people.js';
import { leaves } from './pho.js';
import { rng } from './kit.js';

export const WALL = ['#e8c77d', '#d9826b', '#7fb3a6', '#e9ddc4', '#a9c3d6', '#c9d1a4', '#e5a98c', '#f0e6d2', '#b9a7c9', '#d8b26a', '#93b7a0', '#efc9b0'];
const ROOF = ['#a8452f', '#8d4a3a', '#5d7f8f', '#9a5140'], DOOR = ['#3f6f86', '#7a4a33', '#4c7a5c', '#8a8f96'], SHOPBG = ['#c8201e', '#1f5fa8', '#0f7a4d', '#f2b51d', '#6b2a7d', '#d4561c'];
const pick = (r, a) => a[r() * a.length | 0];
const SHOPS = ['TẠP HÓA CÔ BA', 'CƠM TẤM SƯỜN', 'PHỞ BÒ ÚT LÀNH', 'CÀ PHÊ VÕNG', 'SỬA XE HAI TÀI', 'HỚT TÓC NAM', 'TIỆM VÀNG KIM NGỌC', 'NHÀ THUỐC TÂY', 'HỦ TIẾU GÕ', 'BÁNH MÌ NÓNG', 'ĐIỆN THOẠI GIÁ RẺ', 'GIẶT ỦI 15K', 'MAY ÁO DÀI', 'BÚN BÒ CÔ SÁU', 'TRÀ SỮA NHÀ LÀM', 'VẬT LIỆU XÂY DỰNG', 'BÁNH KẸO TẾT', 'QUÁN CHAY AN LẠC', 'RỬA XE 24H', 'NỆM GỐI DRAP'];

export function windowUnit(k, r, x, y, z, w, h, lit) { k.box(x, y, z, w + .16, h + .16, .06, '#f3eee2'); k.box(x, y + .08, z + .02, w, h, .06, lit ? pick(r, ['#ffcf7a', '#ffdf9e', '#ffe9c4', '#cfe6ff']) : '#33424f', lit ? { lit: 1 } : {}); k.box(x, y + .08, z + .055, .05, h, .02, '#f3eee2'); k.box(x, y + h * .55, z + .055, w, .05, .02, '#f3eee2'); }

// Nhà ống: mặt tiền tại z=0 nhìn ra +z, thân nhà lùi về sau
export function house(k, r, x, z, ry, w, floors, o = {}) {
  const d = o.d || 13, fh = 3.3, c = o.c || pick(r, WALL), trim = '#f6f0e2';
  k.at(x, 0, z, ry, () => {
    const H = 3.7 + (floors - 1) * fh; k.box(0, 0, -d / 2, w, H, d, c); k.wall(0, -d / 2, w, d, H);
    k.box(0, 3.5, -.02, w, .24, .3, trim);
    const shop = o.shop !== 0 && (o.shop || r() > .28);
    if (shop) { // tiệm mở cửa: hốc tối, đèn ấm, hàng hóa
      k.box(0, .1, .02, w - .5, 2.75, .05, '#4a3626'); k.box(0, .12, .05, w - .7, 2.4, .03, pick(r, ['#ffd48a', '#ffe2ac', '#e9f1ff']), { lit: 1 });
      for (const y of [1.05, 1.75]) { k.box(0, y, .1, w - .9, .05, .12, '#7a5636'); for (let i = 0; i < (w - 1) / .34; i++) if (r() > .18) k.box(-w / 2 + .6 + i * .34, y + .05, .11, .2, .2 + r() * .3, .1, pick(r, ['#c8453b', '#e0a63a', '#2f7d6b', '#3f6fa0', '#8a5a3c', '#b85a86'])); }
      for (let i = 0; i < 5; i++) { const bx = -w / 2 + .7 + i * (w - 1.4) / 4; for (let j = 0; j < 1 + r() * 1.6; j++) k.box(bx, .12 + j * .42, .12, .55, .36, .28, pick(r, ['#c8453b', '#e0a63a', '#4d8c78', '#3f6fa0', '#efe6d0', '#8a5a3c'])); }
      k.sign(o.name || pick(r, SHOPS), 0, 3.32, .5, w - .3, .85, { bg: o.bg || pick(r, SHOPBG), fg: pick(r, ['#ffffff', '#ffe27a', '#fff6d5']), res: 52 }); k.box(0, 2.88, .22, w - .24, .9, .5, '#4a4640');
      const a = pick(r, ['#d9483b', '#2f8f7d', '#2b6cb0', '#e7a62f']); for (let i = 0; i < 6; i++) k.add('box', -w / 2 + (i + .5) * w / 6, 2.68, .95, w / 6, .05, 1.5, i % 2 ? '#f5efe0' : a, { rx: .24 });
      k.halo(0, 2.3, .9, 3.2, '#ffc877'); k.pool(0, 1.6, 3.4, '#ffb860');
    } else { const dc = pick(r, DOOR); k.box(-w * .12, .05, .02, w * .62, 2.7, .08, dc); for (let i = 0; i < 6; i++) k.box(-w * .12, .3 + i * .42, .07, w * .6, .05, .04, '#2c3338'); windowUnit(k, r, w * .34, 1.1, .02, w * .2, 1.2, r() > .5); k.add('box', 0, 2.98, .6, w, .07, 1.2, pick(r, ROOF), { rx: .16 }); }
    for (let f = 1; f < floors; f++) {
      const y = 3.7 + (f - 1) * fh, t = r();
      if (t > .42) { // ban công
        k.box(0, y, .55, w - .1, .14, 1.15, trim); const rc = pick(r, ['#e9e4d6', '#39434a', '#2f6f63', '#9d7a43']); k.box(0, y + .95, 1.08, w - .1, .07, .07, rc); for (let i = 0; i <= 8; i++) k.box(-w / 2 + .1 + i * (w - .2) / 8, y + .14, 1.08, .045, .82, .045, rc);
        k.box(-w * .2, y + .14, .02, w * .28, 2.25, .06, '#6b4a34'); windowUnit(k, r, w * .22, y + .9, .02, w * .34, 1.3, r() > .45);
        for (let i = 0; i < 4; i++) if (r() > .4) { const px = -w / 2 + .5 + i * (w - 1) / 3; k.cyl(px, y + .14, .85, .13, .24, '#b5623c'); k.add('ico', px, y + .58, .85, .45, .5, .42, pick(r, ['#4c8a46', '#6fa04a', '#d94f7a', '#f2c230', '#3d7a4c'])); }
      } else for (const s of w > 4.6 ? [-.27, .27] : [0]) windowUnit(k, r, s * w, y + .9, .02, w * .28, 1.45, r() > .45);
      if (r() > .55) { k.box(w * .33, y + 2.35, .28, .8, .55, .32, '#e6e6e2'); k.add('tube', w * .33 - .12, y + 2.62, .45, .4, .03, .4, '#9aa0a6', { rx: Math.PI / 2 }); }
      k.box(0, y + fh - .12, -.02, w, .16, .22, trim);
    }
    if (floors > 1 && r() > .72) k.sign(pick(r, ['NHA KHOA', 'KARAOKE', 'KHÁCH SẠN', 'SPA', 'CHO THUÊ']).split('').join(''), w / 2 - .25, 3.7 + fh * .75, 1.3, .9, 2.6, { bg: pick(r, SHOPBG), fg: '#ffffff', ry: 0, res: 40 });
    // mái: tôn, bồn nước, sân thượng
    const t = r(); if (t > .5 || floors < 2) { k.add('prism', 0, H, -d / 2, w + .3, 1.3, d + .5, pick(r, ROOF)); k.box(0, H - .02, .05, w + .2, .3, .3, trim); }
    else { k.box(0, H, -.1, w, .8, .16, c); k.box(-w / 2 + .08, H, -d / 2, .16, .8, d, c); k.box(w / 2 - .08, H, -d / 2, .16, .8, d, c); k.box(0, H, -d * .55, w * .7, 2.3, d * .3, trim); k.add('ico', w * .25, H + .8, -1.2, 1.1, 1.2, 1, '#4d8a4a'); }
    if (r() > .45) { const bx = (r() - .5) * w * .4, by = H + (t > .5 ? 1.1 : 2.3); for (const s of [-.45, .45]) k.box(bx + s, by - .7, -d * .55, .08, 1.1, .8, '#777'); k.add('tube', bx, by + .85, -d * .55, 1.05, 1.7, 1.05, '#cfd6dc', { rz: Math.PI / 2 }); }
    if (r() > .5) flag(k, w / 2 - .15, 3.1, .3);
  });
}
// Quốc kỳ Việt Nam: tỉ lệ 2:3, sao vàng năm cánh ở giữa, bán kính sao bằng 1/5 chiều dài. Mép trái ở x, mép dưới ở y; amp là độ lượn, n là số nếp chia
export function quocKy(k, x, y, z, w, amp = 0, n = 1, lit = 0) {
  const h = w * 2 / 3, wave = u => amp * Math.sin(u / w * 5.6) * Math.min(1, u / w * 2.2), T = w * .008; k.at(x, y, z, 0, () => {
    for (let i = 0; i < n; i++) { const a = w * i / n, b = w * (i + 1) / n; k.poly([[a, 0], [b, 0], [b, h], [a, h]], u => wave(u) + T, lit ? '#cc1f18' : '#da251d', { side: 1, t: T * 2, lit }); }
    const P = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, q = w * (i % 2 ? .0764 : .2); return [w / 2 + Math.cos(a) * q, h / 2 + Math.sin(a) * q]; });
    const cut = (p, X, s) => p.flatMap((a, i) => { const b = p[(i + 1) % p.length], ia = (a[0] - X) * s >= 0, ib = (b[0] - X) * s >= 0, t = (X - a[0]) / (b[0] - a[0]); return [...(ia ? [a] : []), ...(ia !== ib ? [[X, a[1] + (b[1] - a[1]) * t]] : [])]; });
    for (let j = 0; j < 10; j++) for (let i = 0; i < n; i++) { let p = [[w / 2, h / 2], P[j], P[(j + 1) % 10]]; if (n > 1) p = cut(cut(p, w * i / n, 1), w * (i + 1) / n, -1); if (p.length < 3) continue; const e = T * .6; k.poly(p, u => wave(u) + T + e, lit ? '#f3ca00' : '#ffde00', { side: 1, t: e, lit }); k.poly(p, u => wave(u) - T, lit ? '#f3ca00' : '#ffde00', { side: 1, t: e, lit }); }
  });
}
export function flag(k, x, y, z) { k.add('tube', x, y + .45, z + .35, .035, 1.5, .035, '#d8d0bd', { rx: .75 }); quocKy(k, x, y + .4, z + .79, .81); }

export function tree(k, r, x, z, h = 7, c) { k.add('taper', x, h * .3, z, .42, h * .62, .42, '#6e5743'); const g = c || pick(r, ['#4b7f3f', '#5a8f45', '#3f7446']); for (let i = 0; i < 5; i++) { const a = i * 1.3 + r(), q = i ? h * .17 : 0; const y = h * (.68 + r() * .2), px = x + Math.cos(a) * q, pz = z + Math.sin(a) * q; k.add('ico', px, y, pz, h * .27, h * .2, h * .27, '#34532c', { ry: r() * 3 }); leaves(k, r, px, y, pz, h * .21, 46, h * .075, [g, '#6b9c4e', g, '#7aa650'], { flat: .8 }); } }
export function palm(k, r, x, z, h = 7, nuts = true) { // dừa
  const lean = (r() - .5) * .28; for (let i = 0; i < 5; i++) k.add('cyl', x + lean * i * i * .28 * h / 7, h * (i + .5) / 5, z, .3 - i * .025, h / 5 + .08, .3 - i * .025, i % 2 ? '#8b7355' : '#7d664b', { rz: -lean * i * .16 });
  const tx = x + lean * 25 * .28 * h / 7 * .8, n = 9; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * .3, l = h * .32; for (let j = 0; j < 3; j++) { const q = (j + .5) * l / 3, dr = [.18, .02, -.42][j] * l * .6; k.at(tx, h + dr, z, -a, () => k.add('box', q, 0, 0, l / 3 + .12, .05, .62 - j * .16, j % 2 ? '#5f9a48' : '#4c8740', { rz: [.28, -.32, -.85][j] })); } }
  if (nuts) for (let i = 0; i < 4; i++) k.add('ball', tx + Math.cos(i * 1.6) * .28, h - .25, z + Math.sin(i * 1.6) * .28, .32, .36, .32, '#9aa84a');
}
export function banana(k, r, x, z, h = 3) { k.add('taper', x, h * .35, z, .28, h * .7, .28, '#8ba05a'); for (let i = 0; i < 7; i++) { const a = i * .9 + r(); k.at(x, h * .68, z, -a, () => { k.add('box', .5, .28, 0, 1.1, .04, .5, i % 2 ? '#6fae4a' : '#5c9a40', { rz: .55 }); k.add('box', 1.32, .38, 0, .85, .04, .46, '#5c9a40', { rz: -.45 }); }); } }
export function lamp(k, x, z, ry, h = 7.5, lampOn = true) { k.at(x, 0, z, ry, () => { k.cyl(0, 0, 0, .09, h, '#7d868c'); k.add('box', 0, h, .9, .09, .09, 1.9, '#7d868c', { rx: -.1 }); k.box(0, h - .02, 1.8, .28, .1, .6, '#fff0cc', { lit: 1 }); if (lampOn) { k.halo(0, h - .1, 1.8, 7, '#ffb45c', true); k.pool(0, 2.6, 8, '#ff9f48'); } }); }
export function pole(k, r, x, z, h = 8.5) { k.cyl(x, 0, z, .15, h, '#b9b2a4'); for (const y of [h - .5, h - 1.5]) k.box(x, y, z, .12, .12, 1.9, '#7b6f60'); k.box(x + .24, h - 3.2, z, .4, .7, .5, '#8d9499'); k.add('ring', x, h - 2.1, z + .1, .8, .8, 1.2, '#1c1c1e'); k.add('ring', x + .04, h - 2.3, z - .1, .62, .62, 1.6, '#26262a', { rx: .3 }); }
export function poles(k, r, x0, x1, z, step, h = 8.5) { let p; for (let x = x0; x <= x1; x += step) { pole(k, r, x, z, h); if (p !== undefined) { k.wire([p, h - .4, z - .7], [x, h - .4, z - .7], .5, 4, .5, r); k.wire([p, h - 1.4, z + .5], [x, h - 1.4, z + .5], .7, 6, .7, r); k.wire([p, h - 2.2, z], [x, h - 2.2, z], .8, 5, .4, r); } p = x; } }

export function pot(k, x, z, kind, s = 1, y = 0) { // mai, đào, quất, cúc mâm xôi
  const r = rng(Math.round(x * 71 + z * 37));
  k.add('cyl', x, y + .2 * s, z, .55 * s, .4 * s, .55 * s, kind === 'cuc' ? '#2f3338' : '#a4502f');
  if (kind === 'cuc' || kind === 'cucdo') { k.add('cyl', x, y + .44 * s, z, .7 * s, .14 * s, .7 * s, '#4d8a46'); k.add('ball', x, y + .66 * s, z, .7 * s, .46 * s, .7 * s, kind === 'cuc' ? '#a8861c' : '#8a4420'); leaves(k, r, x, y + .68 * s, z, .47 * s, 190, .13 * s, kind === 'cuc' ? ['#f2b81a', '#ffce33', '#e5a512', '#ffdc5a'] : ['#c9552a', '#e0743a', '#b8461f', '#e98a4a'], { flat: .74 }); return; }
  if (kind === 'quat') { for (let i = 0; i < 4; i++) leaves(k, r, x, y + (.62 + i * .36) * s, z, (.5 - i * .1) * s, 60 - i * 10, .17 * s, ['#3f7a3c', '#2f6330', '#558f45'], { flat: .8 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = (1 - i / 17) * .42 * s; k.add('ico', x + Math.cos(a) * q, y + (.5 + i * .085) * s, z + Math.sin(a) * q, .13 * s, .13 * s, .13 * s, '#ff9420'); } return; }
  const c = kind === 'dao' ? ['#f08aa8', '#f7b4c6'] : ['#ffd22e', '#ffe36b']; k.add('taper', x, y + .8 * s, z, .1 * s, .9 * s, .1 * s, '#5c4030');
  for (let i = 0; i < 7; i++) { const a = i * 2.1, h = (.95 + i * .13) * s, q = (.42 - i * .035) * s; k.add('tube', x + Math.cos(a) * q * .5, y + h - .05, z + Math.sin(a) * q * .5, .035 * s, q * 1.2, .035 * s, '#5c4030', { rz: -Math.cos(a) * 1, rx: Math.sin(a) * 1 }); for (let j = 0; j < 3; j++) leaves(k, r, x + Math.cos(a + j * .5) * q * (.7 + j * .25), y + h + .1 * j * s, z + Math.sin(a + j * .5) * q * (.7 + j * .25), .125 * s, 15, .1 * s, [...c, c[0], '#8aa850'], { flat: 1 }); }
}
export function lantern(k, x, y, z, s = 1, c = '#e02a20') { k.add('ball', x, y, z, .42 * s, .38 * s, .42 * s, c, { lit: 1 }); k.cyl(x, y + .16 * s, z, .1 * s, .06 * s, '#ffd24a'); k.cyl(x, y - .22 * s, z, .1 * s, .06 * s, '#ffd24a'); k.cyl(x, y - .5 * s, z, .025 * s, .28 * s, '#ffd24a'); k.halo(x, y, z, 1.7 * s, '#ff5a38'); }
export function stool(k, x, z, c = '#d8372c', h = .32) { k.box(x, h - .04, z, .34, .05, .34, c); for (const a of [-.12, .12]) for (const b of [-.12, .12]) k.box(x + a, 0, z + b, .05, h, .05, c); }
export function table(k, r, x, z, c = '#2f6fb0') { k.box(x, .5, z, .75, .05, .75, c); for (const a of [-.3, .3]) for (const b of [-.3, .3]) k.box(x + a, 0, z + b, .05, .5, .05, c); k.cyl(x, .55, z, .05, .16, '#d99a3a'); k.cyl(x + .2, .55, z + .1, .04, .12, '#eee'); stool(k, x - .7, z); stool(k, x + .7, z); stool(k, x, z + .7); }
export function umbrella(k, x, z, c1 = '#d9372c', c2 = '#f7f0dd', h = 2.5) { k.cyl(x, 0, z, .035, h, '#c9c9c9'); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; k.at(x, h, z, a, () => k.add('box', .62, -.13, 0, 1.3, .035, .98, i % 2 ? c1 : c2, { rz: -.24 })); } }
export function cart(k, r, x, z, ry, name, o = {}) { // xe đẩy hàng rong
  k.at(x, 0, z, ry, () => { k.wall(0, 0, 1.9, .9, 1.4); k.box(0, .5, 0, 1.8, .5, .85, o.c || '#d23a2c'); k.box(0, 1, 0, 1.8, .04, .85, '#dfe4e8'); k.box(0, 1.04, -.1, 1.7, .55, .5, '#bcdbe6'); k.box(0, 1.08, -.1, 1.55, .3, .4, '#ffdd9c', { lit: 1 }); for (let i = 0; i < 6; i++) k.add('ball', -.6 + i * .24, 1.2, .02, .22, .14, .3, o.food || '#d9973f'); for (const s of [-.85, .85]) k.box(s, 1.04, -.38, .05, 1.15, .05, '#aaa'); k.box(0, 2.18, 0, 2.1, .07, 1.3, o.roof || '#e8b52c'); k.sign(name, 0, .76, .44, 1.7, .44, { bg: o.bg || '#ffd640', fg: '#b3151a', res: 100 }); for (const s of [-.6, .6]) k.add('tube', s, .3, .3, .6, .08, .6, '#222', { rz: Math.PI / 2 }); if (/HỦ TIẾU|XÔI|BẮP|TÉT/.test(name)) k.emit('hoi', -.45, 1.6, 0); k.halo(0, 1.9, .2, 2.6, '#ffd28a'); k.pool(0, 1.2, 2.6, '#ffb860'); });
}
export function parked(k, r, x, z, ry, n, gap = .8) { k.at(x, 0, z, ry, () => { for (let i = 0; i < n; i++) k.at(i * gap, 0, (r() - .5) * .15, (r() - .5) * .12, () => (r() > .35 ? scooter : cub)(k, pick(r, ['#b7262b', '#2a2d33', '#e9e6de', '#2c5f9e', '#6d7178', '#1f6f5c']))); k.wall((n - 1) * gap / 2, 0, n * gap, 1.7, 1.1); }); }
export function crowd(k, r, x0, x1, z0, z1, n, bags = true) { for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), a = r() * 6.28; still(k, x, z, a, extra(r)); if (bags && r() > .35) bag(k, r, x + .5, z + .1); } }
export function bag(k, r, x, z, y = 0) { const t = r(); if (t > .6) { k.box(x, y + .06, z, .4, .6, .26, pick(r, ['#2f5f9e', '#c23a4a', '#2b2e35', '#3b8a7a'])); k.box(x, y + .66, z, .2, .25, .03, '#888'); } else if (t > .3) { k.box(x, y, z, .7, .5, .45, '#c79d68'); k.box(x, y + .22, z, .72, .06, .47, '#e7d8b6'); } else { k.add('ball', x, y + .3, z, .62, .62, .5, '#d9483b'); k.add('ball', x + .05, y + .34, z, .6, .4, .52, '#f0ead8'); } }
export function banner(k, r, x0, x1, y, z, text, o) { k.sign(text, (x0 + x1) / 2, y, z, x1 - x0, 1.25, o || { bg: '#c8161d', fg: '#ffdf4f' }); k.sign(text, (x0 + x1) / 2, y, z - .02, x1 - x0, 1.25, { ...(o || { bg: '#c8161d', fg: '#ffdf4f' }), ry: Math.PI }); }
// khối nhà xa, ít chi tiết
export function block(k, r, x, z, w, d, h, c) { k.box(x, 0, z, w, h, d, c || pick(r, WALL)); k.box(x, h, z, w * .92, .5, d * .92, pick(r, ROOF)); for (let y = 2; y < h - 1.5; y += 3.3) for (const s of [-1, 1]) { for (let i = 0; i < w / 2.6 - .5; i++) if (r() > .35) k.box(x - w / 2 + 1.3 + i * 2.6, y, z + s * d / 2, 1.1, 1.3, .06, r() > .5 ? pick(r, ['#ffd98a', '#ffe9c0', '#bcd8ff']) : '#3b4a57', { lit: 1 }); if (r() > .3) for (let i = 0; i < d / 2.6 - .5; i++) if (r() > .4) k.box(x + s * w / 2, y, z - d / 2 + 1.3 + i * 2.6, .06, 1.3, 1.1, r() > .5 ? '#ffd98a' : '#3b4a57', { lit: 1 }); } }
export { pick };

// cột cây số quốc lộ: đầu tròn sơn đỏ, thân trắng, chữ hai mặt
export function milestone(k, km, place, left) {
  const top = (y0, w) => { const p = [[w, y0], [w, .82]]; for (let i = 1; i < 14; i++) { const a = Math.PI * i / 14; p.push([Math.cos(a) * w, .82 + Math.sin(a) * .33]); } p.push([-w, .82], [-w, y0]); return p; };
  k.soft(() => {
    k.box(0, 0, 0, .86, .07, .44, '#a8a094'); k.box(0, .07, 0, .76, .03, .34, '#b9b2a6'); k.poly(top(.08, .35), .12, '#eceae4'); k.poly(top(.76, .342), .126, '#d3202a');
    for (const s of [-1, 1]) k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.box(0, .755, .125, .69, .012, .006, '#ffffff'); for (const x of [-.3, .3]) for (const y of [.18, .42, .66]) k.add('ball', x, y, .121, .022, .022, .014, '#8b8f92');
      const t = { bg: 'none', weight: 800, res: 420 }; k.sign('QL.1', 0, 1.045, .13, .3, .12, { ...t, fg: '#ffffff' }); k.sign(km, 0, .885, .13, .58, .17, { ...t, fg: '#ffffff' }); k.sign(place, 0, .575, .124, .67, .25, { ...t, fg: '#16181b' }); k.sign(left, 0, .32, .124, .6, .25, { ...t, fg: '#16181b' });
    });
  });
  k.wall(0, 0, .8, .4, 1.1);
}
