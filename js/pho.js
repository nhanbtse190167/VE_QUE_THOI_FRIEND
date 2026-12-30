// Phố thật hơn: nhà phố cũ tường vàng cửa gỗ cao, tiệm có chiều sâu, cây có tán lá từng chiếc, dây đèn lồng và cờ Tết giăng ngang đường.
import * as THREE from 'three';
import { quocKy, lantern } from './props.js';
import { still, extra } from './people.js';
const pick = (r, a) => a[r() * a.length | 0], C = new THREE.Color(), NM = new THREE.Matrix3();
const WALL = ['#d6ae5c', '#dcb96e', '#cba050', '#d9b765', '#d8c394', '#c79468', '#bdb79c', '#a3b1a2', '#dbcdb0'], GATE = ['#2f5a50', '#4a3b30', '#5c402c', '#3c4d5a', '#6a5038'], SHUT = ['#2f5a4a', '#4a3524', '#3d5f6a', '#6a4a30'], CLOTH = ['#7e2a26', '#2f5145', '#b89a63', '#38506a', '#8a4a2c'], SIGN = ['#8e1f1c', '#1d4a3a', '#23405f', '#c9992e', '#3a2a22', '#f0ebe0', '#6b2430', '#2c5c58'];
const NAME = ['TẠP HÓA CÔ BA', 'CƠM TẤM SƯỜN', 'PHỞ BÒ ÚT LÀNH', 'CÀ PHÊ VÕNG', 'SỬA XE HAI TÀI', 'HỚT TÓC NAM', 'TIỆM VÀNG KIM NGỌC', 'NHÀ THUỐC TÂY', 'HỦ TIẾU GÕ', 'BÁNH MÌ NÓNG', 'ĐIỆN THOẠI GIÁ RẺ', 'MAY ÁO DÀI', 'BÚN BÒ CÔ SÁU', 'TRÀ SỮA NHÀ LÀM', 'BÁNH KẸO TẾT', 'QUÁN CHAY AN LẠC', 'NỆM GỐI DRAP', 'TRÀ MỨT HẠT DƯA', 'HOA TƯƠI NGỌC LAN', 'VẢI SỢI THANH HÀ'];
const GOODS = ['#9c3a30', '#c2923e', '#4f7566', '#4a6484', '#7a5238', '#8f5a70', '#d8cdb4', '#5d6a3c', '#3b3f46'];

// lá: mỗi chiếc là một miếng thoi gập nhẹ, hai mặt, pháp tuyến hướng ra ngoài tán để sáng tối mềm
export function leaves(k, r, cx, cy, cz, R, n, size, cols, o = {}) {
  const key = 'solid' + k.cell(k.m.elements[12] + (k.m.elements[0] * cx + k.m.elements[8] * cz), k.m.elements[14] + (k.m.elements[2] * cx + k.m.elements[10] * cz)), b = k.b[key] ||= { p: [], n: [], c: [] }, A = new THREE.Vector3(), N = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), q = new THREE.Vector3(); NM.getNormalMatrix(k.m);
  for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996 + r(), s = Math.sqrt(1 - y * y), d = R * (.62 + .42 * r()); N.set(Math.cos(a) * s, y, Math.sin(a) * s); A.set(cx + N.x * d, cy + N.y * d * (o.flat || .72), cz + N.z * d);
    u.set(r() - .5, r() - .8, r() - .5).addScaledVector(N, .5).normalize(); v.set(r() - .5, r() - .5, r() - .5).cross(u).normalize(); const L = size * (.7 + r() * .6), W = L * .3; C.set(pick(r, cols)).multiplyScalar(.72 + .4 * r() + .18 * N.y); N.y += .35; N.applyMatrix3(NM).normalize();
    const P = [[-.5, 0], [0, 1], [.5, 0], [0, -1]].map(([l, w]) => q.copy(A).addScaledVector(u, l * L).addScaledVector(v, w * W).applyMatrix4(k.m).toArray()); for (const t of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { b.p.push(...P[t]); b.n.push(N.x, N.y, N.z); b.c.push(C.r, C.g, C.b); } }
}
const LEAF = [['#4c7a38', '#5f8f42', '#3b6630', '#7aa04e'], ['#41703a', '#57853f', '#33602f', '#6f9a48'], ['#55803a', '#6d9444', '#446f33', '#8aa850']];
// thanh tròn nối hai điểm
export function rod(k, a, b, q, c) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d); k.add('tube', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, q * 2, L, q * 2, c, { ry: Math.atan2(-d[2], d[0]), rz: Math.atan2(d[1], Math.hypot(d[0], d[2])) - Math.PI / 2 }); }
export function cay(k, r, x, z, h = 8) { // cây vỉa hè tán rộng
  const c = pick(r, LEAF), t = pick(r, ['#6b5a49', '#75685a', '#5d4f42']), bx = (r() - .5) * .5, bz = (r() - .5) * .3, fork = [x + bx, h * .42, z + bz]; k.add('taper', x, .14, z, .62, .3, .62, t); rod(k, [x, 0, z], [x + bx * .5, h * .22, z + bz * .4], .17, t); rod(k, [x + bx * .5, h * .2, z + bz * .4], fork, .145, t); k.add('ball', x + bx * .5, h * .21, z + bz * .4, .33, .3, .33, t); k.add('ball', ...fork, .3, .3, .3, t); k.box(x, .165, z, 1.25, .02, 1.25, '#6a5c48'); for (const s of [-1, 1]) { k.box(x + s * .64, .16, z, .06, .07, 1.34, '#cfc8ba'); k.box(x, .16, z + s * .64, 1.34, .07, .06, '#cfc8ba'); }
  const n = 8; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * .5, q = i === 0 ? 0 : h * (.15 + r() * .12), y = h * (.66 + r() * .2) + (i === 0 ? h * .1 : 0), p = [fork[0] + Math.cos(a) * q, y, fork[2] + Math.sin(a) * q]; rod(k, fork, [p[0], y - h * .03, p[2]], .055, t); leaves(k, r, ...p, h * .19, 72, .46, c); }
}
export function bui(k, r, x, y, z, s = 1, bloom) { k.add('ico', x, y, z, .95 * s, .5 * s, .5 * s, '#2f4d29'); leaves(k, r, x, y + .03, z, .52 * s, 34, .2 * s, bloom ? ['#c23a72', '#d9588c', '#4c7a38', '#b52f66'] : LEAF[1], { flat: .75 }); }

function gate(k, r, w, h) { // cửa gỗ xếp cao, có song sắt phía trên
  const c = pick(r, GATE), n = Math.max(4, Math.round(w / .62)), d = w / n, dk = '#1c1f20'; k.box(0, .12, -.1, w, h, .06, dk); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * d, z = -.03 + (i % 2) * .02; k.box(x, .12, z, d - .03, h, .05, c); k.box(x, .3, z + .03, d - .16, h * .3, .015, dk); k.box(x, .32, z + .036, d - .2, h * .3 - .04, .015, c); k.box(x, h * .46, z + .03, d - .14, h * .5, .012, '#0f1214'); k.detail(() => { for (let j = 0; j < 3; j++) k.box(x - d * .22 + j * d * .22, h * .46, z + .045, .02, h * .5, .02, c); }); k.box(x, h * .7, z + .045, d - .14, .03, .02, c); }
}
function shop(k, r, w, h, o) { // tiệm mở cửa, có chiều sâu 1,7 m
  const D = 1.7, warm = pick(r, ['#e8c890', '#efd9b0', '#dfe3e0']), bk = pick(r, ['#c9b48c', '#b8a688', '#a9aca4']); k.box(0, .1, -D - .02, w, h, .06, bk); k.box(0, .1, -D / 2, w, .03, D, '#8f8576'); k.box(0, h - .05, -D + .5, w * .7, .05, .12, warm, { lit: 1 }); k.box(0, h - .05, -.5, w * .5, .04, .12, warm, { lit: 1 });
  const rack = (x, z, ry, L) => k.at(x, 0, z, ry, () => { for (let y = 0; y < 5; y++) { const yy = .16 + y * .5; k.box(0, yy, 0, L, .03, .34, '#6a5440'); let px = -L / 2 + .05; const c = pick(r, GOODS), c2 = pick(r, GOODS); while (px < L / 2 - .14) { const b = .15 + r() * .2; if (r() > .1) k.box(px + b / 2, yy + .03, .02, b * .92, .16 + r() * .24, .24, r() > .5 ? c : r() > .4 ? c2 : pick(r, GOODS)); px += b; } } for (const s of [-1, 1]) k.box(s * L / 2, .1, 0, .03, 2.6, .34, '#54412f'); });
  k.detail(() => { rack(0, -D + .2, 0, w - .5); rack(-w / 2 + .2, -.85, Math.PI / 2, 1.25); if (r() > .4) rack(w / 2 - .2, -.85, -Math.PI / 2, 1.25);
  k.box(w * .16, .12, -.42, w * .42, .82, .42, '#6d4a30'); k.box(w * .16, .94, -.42, w * .46, .04, .48, '#a88a62'); for (let i = 0; i < 4; i++) k.box(w * .04 + i * .2, .98, -.42, .15, .1 + r() * .16, .2, pick(r, GOODS)); for (let i = 0; i < 3; i++) k.box(-w * .3 + i * .42, .12, .16, .36, .24 + r() * .2, .34, pick(r, ['#a88458', '#8a6a44', '#b7a27a'])); }); // thùng hàng bày ra vỉa hè
  if (r() > .5) k.detail(() => still(k, -w * .12, -.9, (r() - .5) * .8, { ...extra(r), hat: 0 }, 0, .1));
  k.halo(0, h - .2, -.3, 2.6, '#ffd9a0'); k.pool(0, 1.3, 3, '#ffb860');
}
function cuaSo(k, r, x, y, w, h, lit) { // cửa sổ cao có hai cánh chớp mở
  const s0 = pick(r, SHUT); k.box(x, y - .06, .0, w + .3, .07, .2, '#e6dcc4'); k.box(x, y, -.02, w + .14, h + .1, .08, '#e6dcc4'); k.box(x, y + .02, .02, w, h, .04, lit ? pick(r, ['#e9c27a', '#f0d6a2']) : '#1d272d', lit ? { lit: 1 } : {}); k.box(x, y + .02, .045, .04, h, .02, s0); k.box(x, y + h * .66, .045, w, .04, .02, s0); k.box(x, y + h + .1, .02, w + .34, .09, .18, '#e6dcc4');
  for (const s of [-1, 1]) k.at(x + s * w / 2, 0, .04, s * -.22, () => { const cx = s * w * .26; k.box(cx, y, .02, w * .5, h, .035, s0); k.detail(() => { for (let i = 0; i < 6; i++) k.add('box', cx, y + h * (.11 + i * .155), .045, w * .4, .06, .012, '#1d2422', { rx: .5 }); }); });
}
// mặt tiền ở z = 0 nhìn ra +z, giống house() trong props.js
export function nhaPho(k, r, x, z, ry, w, floors, o = {}) {
  const d = o.d || 13, fh = 3.35, G = 3.75, H = G + (floors - 1) * fh, c = o.c || pick(r, WALL), tr = '#e6dcc4', iron = pick(r, ['#23282b', '#2b3a36', '#3a3029']);
  k.at(x, 0, z, ry, () => {
    const open = o.shop ?? (r() > .42 ? 1 : 0), D = 1.8; k.wall(0, -d / 2, w, d, H); k.box(0, 0, -(d + D) / 2, w, H, d - D, c); k.box(0, 3.1, -D / 2, w, H - 3.1, D, c); for (const s of [-1, 1]) k.box(s * (w / 2 - .19), 0, -D / 2, .38, 3.1, D, c); k.box(0, 0, -.2, w, .12, .9, '#a9a192');
    for (const s of [-1, 1]) { k.box(s * (w / 2 - .19), 0, .03, .34, 3.3, .1, tr); k.box(s * (w / 2 - .19), 0, .04, .4, .35, .14, '#a39a88'); k.box(s * (w / 2 - .19), 3.2, .04, .42, .14, .16, tr); }
    const iw = w - .8; if (open) shop(k, r, iw, 2.98, o); else gate(k, r, iw, 2.96);
    k.box(0, 3.62, .05, w, .1, .3, tr); k.box(0, 3.72, .02, w, .08, .2, tr);
    if (open || r() > .6) { const bg = o.bg || pick(r, SIGN); k.box(0, 3.08, .06, w - .7, .5, .08, '#2a2622'); k.sign(o.name || pick(r, NAME), 0, 3.33, .11, w - .8, .44, { bg, fg: bg === '#f0ebe0' ? '#8e1f1c' : bg === '#c9992e' ? '#5a1614' : '#f3e6c2', res: 72 }); }
    if (open && r() > .3) { const a = pick(r, CLOTH), n = 7; for (let i = 0; i < n; i++) { const px = -w / 2 + .3 + (i + .5) * (w - .6) / n; k.add('box', px, 2.78, .72, (w - .6) / n, .02, 1.42, i % 2 && r() > .1 ? '#d9d0ba' : a, { rx: .3 }); k.box(px, 2.4, 1.39, (w - .6) / n - .01, .17, .015, i % 2 ? '#d9d0ba' : a); } for (const s of [-1, 1]) k.beam([s * (w / 2 - .32), 2.3, .05], [s * (w / 2 - .32), 2.56, 1.38], .03, .03, iron); }
    for (const s of [-1, 1]) if (r() > .35) lamplet(k, s * (w / 2 - .2), 2.62, .32);
    for (let f = 1; f < floors; f++) { const y = G + (f - 1) * fh, bal = r() > .45, n = w > 5.2 ? 3 : 2;
      if (bal) { k.box(0, y + .02, .5, w - .3, .12, 1.0, tr); k.box(0, y - .06, .46, w - .5, .09, .8, '#cbbfa4'); for (const s of [-1, 0, 1]) k.add('prism', s * (w / 2 - .45), y - .06, .3, .1, -.32, .5, tr); const B = Math.round((w - .4) / .19); k.detail(() => { for (let i = 0; i <= B; i++) k.box(-w / 2 + .2 + i * (w - .4) / B, y + .14, .96, .02, .84, .02, iron); }); for (const q of [.16, .5, .96]) k.box(0, y + q, .96, w - .34, .03, .03, iron); for (const s of [-1, 1]) { k.box(s * (w / 2 - .18), y + .94, .48, .03, .03, .96, iron); for (let i = 0; i < 6; i++) k.box(s * (w / 2 - .18), y + .14, .1 + i * .16, .016, .82, .016, iron); }
        for (let i = 0; i < 3; i++) if (r() > .4) { const px = -w / 2 + .6 + i * (w - 1.2) / 2; k.cyl(px, y + .14, .7, .13, .22, pick(r, ['#9a5236', '#7a7f80', '#c9c2b2'])); leaves(k, r, px, y + .58, .7, .3, 22, .22, r() > .6 ? ['#c23a72', '#d9588c', '#4c7a38'] : LEAF[i]); } }
      for (let i = 0; i < n; i++) { const px = (i - (n - 1) / 2) * (w - .7) / n; cuaSo(k, r, px, bal ? y + .16 : y + .75, .72, bal ? 2.15 : 1.6, r() > .62); }
      if (r() > .6) { const ax = w / 2 - .55; k.box(ax, y + 2.55, .2, .78, .5, .3, '#d8d6ce'); k.add('tube', ax - .1, y + 2.8, .36, .38, .02, .38, '#8b9094', { rx: Math.PI / 2 }); k.beam([ax + .3, y + 2.5, .06], [ax + .32, y + .2, .04], .03, .03, '#c9c6bc'); }
      k.box(0, y + fh - .13, .02, w, .12, .2, tr); if (r() > .7) k.box(0, y + .9, .001, w, .03, .02, tr); }
    // nhà đầu dãy: mặt hông có cửa sổ, chỉ tường và vệt mốc
    if (o.side) k.at(o.side * w / 2, 0, -d / 2, o.side * Math.PI / 2, () => { k.box(0, 0, 0, d, .9, .06, '#8f8674'); for (let f = 0; f < floors; f++) { const y = f ? G + (f - 1) * fh + .75 : 1.35; for (let i = 0; i < 4; i++) cuaSo(k, r, (i - 1.5) * (d - 1.6) / 4, y, .8, 1.6, r() > .55); if (f) k.box(0, y - .9, .02, d, .12, .12, tr); } });
    k.box(0, H, .06, w + .06, .16, .4, tr); const t = r();
    if (t > .5) { k.add('prism', 0, H + .14, -d / 2, w + .2, 1.6, d + .7, pick(r, ['#8c4430', '#7d3d2c', '#96503a'])); }
    else { k.box(0, H + .1, -.06, w, .75, .16, c); k.box(0, H + .85, -.06, w + .04, .08, .24, tr); const P = Math.round(w / .5); k.detail(() => { for (let i = 0; i < P; i++) k.box(-w / 2 + (i + .5) * w / P, H + .3, .03, .22, .36, .03, tr); }); for (const s of [-1, 1]) k.box(s * (w / 2 - .08), H, -d / 2, .16, .7, d, c); k.box(0, H, -d * .55, w * .7, 2.3, d * .3, '#c9bfa8'); leaves(k, r, w * .24, H + 1.1, -1, .6, 40, .3, LEAF[0]); }
    if (r() > .5) { const bx = (r() - .5) * w * .4, by = H + (t > .5 ? 1.2 : 2.3); for (const s of [-.45, .45]) k.box(bx + s, by - .7, -d * .55, .08, 1.1, .8, '#6b6b69'); k.add('tube', bx, by + .85, -d * .55, 1.05, 1.7, 1.05, '#bcc4c9', { rz: Math.PI / 2 }); }
    if (r() > .25) co(k, r, (r() > .5 ? 1 : -1) * (w / 2 - .2), 3.95);
  });
}
function lamplet(k, x, y, z) { const lo = k.low; k.low = true; lantern(k, x, y, z, .62, '#c8261d'); k.low = lo; }
// cờ treo xéo ra đường, cán gắn vào tường
export function co(k, r, x, y) { const a = .62, L = 2.5; k.beam([x, y, .05], [x, y + Math.cos(a) * L, .05 + Math.sin(a) * L], .035, .035, '#cfc6b0'); k.at(x, y + Math.cos(a) * L - 1.18, .05 + Math.sin(a) * L - .02, Math.PI / 2 + (r() - .5) * .7, () => quocKy(k, 0, 0, 0, 1.65, .09, 6)); }
// một dây giăng ngang đường tại x: kind 0 đèn lồng, 1 cờ nhỏ đỏ vàng
export function dayGiang(k, r, x, z0, z1, y, kind) {
  const n = 40, sag = 1.1, at = t => [x + Math.sin(t * 3.1) * .3, y - sag * 4 * t * (1 - t), z0 + (z1 - z0) * t]; for (let i = 0; i < 16; i++) k.beam(at(i / 16), at((i + 1) / 16), .015, .015, '#2a2624'); const lo = k.low; k.low = true;
  if (!kind) { const m = 12, cs = ['#d4281e', '#e8a92a', '#d4281e', '#e0672a', '#c9447a', '#d4281e', '#3f9a78', '#e8a92a', '#7a4fa0']; for (let i = 1; i < m; i++) { const p = at(i / m), s = .85 + r() * .45; k.beam(p, [p[0], p[1] - .25, p[2]], .01, .01, '#2a2624'); lantern(k, p[0], p[1] - .25 - s * .2, p[2], s, cs[(i * 5 + (x | 0)) % cs.length < 0 ? 0 : (i * 5 + Math.abs(x | 0)) % cs.length]); } }
  else { const m = 26; for (let i = 1; i < m; i++) { const p = at(i / m), q = .3, red = i % 2; k.at(p[0], p[1], p[2], Math.PI / 2 + (r() - .5) * .6, () => k.poly([[-.21, 0], [.21, 0], [0, -.52]], .006, red ? '#cf231b' : '#e8b52c')); } }
  k.low = lo;
}
