// Khu trung tâm Sài Gòn: đường lớn kéo dài về phía đông, năm con đường cắt nhau thành ô bàn cờ, dẫn tới Landmark 81 và Bitexco.
import * as THREE from 'three';
import * as P from './props.js';
import { nhaPho, cay, bui, dayGiang, leaves, rod } from './pho.js';
import { still, extra } from './people.js';
// đường dọc (theo z) và đường ngang (theo x): [tâm, nửa lòng đường, tên]
export const VX = [[232, 7, 'Đường Điện Biên Phủ'], [352, 7, 'Đường Tôn Đức Thắng'], [486, 7, 'Đường Hàm Nghi']], HZ = [[-58, 7, 'Đường Nguyễn Hữu Cảnh'], [0, 11, 'Đại lộ Võ Văn Kiệt'], [112, 7, 'Đường Nguyễn Huệ']];
export const X0 = 221.5, X1 = 496.5, Z0 = -170, Z1 = 122.5, LM = [430, -126, .35], BT = [424, 70, 2.5];
const SW = 3.5, far = h => h + (h > 8 ? 4 : SW);
// mặt đất trong khu: 0 ở lòng đường, .16 ở vỉa hè, null là hết chỗ đi
export function groundTT(x, z) { if (x < X0 - 6 && Math.abs(z) > 15.5) return null; if (z < Z0 || z > Z1 || x > X1) return null; for (const [c, h] of VX) if (Math.abs(x - c) < h) return z < -69 && c !== 352 ? null : 0; for (const [c, h] of HZ) if (Math.abs(z - c) < h) return 0; return .16; }
export const zonesTT = [[362, 476, -170, -68, 'Landmark 81'], [362, 476, 15, 102, 'Tháp Bitexco'], [362, 476, -48, -15, 'Công viên bờ sông'], ...VX.flatMap(([x, , n]) => [[x - 10.5, x + 10.5, -170, -11, n], [x - 10.5, x + 10.5, 11, 122.5, n]]), [X0, X1, -69, -47, HZ[0][2]], [X0, X1, 101, 122.5, HZ[2][2]], [205, X1, -170, 122.5, HZ[1][2]]];
export const placesTT = [{ id: 'ngatu', name: 'Ngã tư trung tâm', at: [214, 5, Math.PI / 2], pitch: .12, dist: 7 }, { id: 'landmark', name: 'Landmark 81', at: [424, -62.5, Math.PI - .12], pitch: -.12, dist: 6 }, { id: 'bitexco', name: 'Tháp Bitexco', at: [372, 13, .72], pitch: -.12, dist: 6 }];
export const walkersTT = [[250, 336, -13, 3], [364, 474, -13, 3], [250, 336, 13, 3], [364, 474, 13, 4], [364, 474, -66.5, 4], [250, 336, -49.5, 2]];
export const lanesTT = [
  ...VX.flatMap(([x]) => [{ ax: 'z', z: x - 2, dir: 1, bikes: 7, cars: 0, v: 6.6 }, { ax: 'z', z: x - 4.8, dir: 1, bikes: 0, cars: 3, v: 6 }, { ax: 'z', z: x + 2, dir: -1, bikes: 7, cars: 0, v: 6.8 }, { ax: 'z', z: x + 4.8, dir: -1, bikes: 0, cars: 3, v: 5.8 }]).map(l => ({ ...l, range: [-260, 250] })),
  ...[-58, 112].flatMap(z => [{ z: z + 2, dir: 1, bikes: 6, cars: 0, v: 6.6 }, { z: z + 4.8, dir: 1, bikes: 0, cars: 3, v: 6 }, { z: z - 2, dir: -1, bikes: 6, cars: 0, v: 6.8 }, { z: z - 4.8, dir: -1, bikes: 0, cars: 3, v: 5.8 }]).map(l => ({ ...l, range: [150, 610] })),
];
// ---- đèn giao thông: cả khu chạy chung một nhịp. Trả về [đường ngang, đường dọc]: 0 đỏ, 1 vàng, 2 xanh
export function lightAt(t) { const q = t % 32; return [q < 13 ? 2 : q < 15 ? 1 : 0, q >= 19 && q < 27 ? 2 : q >= 27 && q < 28.5 ? 1 : 0]; }
// chỗ phải dừng của một làn: [vị trí tâm ngã tư, khoảng lùi từ tâm tới vạch dừng]
export const stopsOf = l => l.ax === 'z' ? HZ.map(([c, h]) => [c, h + 5]) : VX.map(([c, h]) => [c, h + 5]);
const CORNER = VX.flatMap(([x, a]) => HZ.map(([z, b]) => [x, z, a, b]));
export function makeLights() { // đèn sáng tắt được: ba màu cho hai hướng
  const g = new THREE.Group(), ON = ['#ff2d1c', '#ffb31a', '#25e06a'], M = [0, 1].map(() => ON.map(() => new THREE.MeshBasicMaterial({ color: '#333', toneMapped: false }))), D = new THREE.Object3D(), ball = new THREE.SphereGeometry(.15, 12, 8);
  for (const ax of [0, 1]) for (const i of [0, 1, 2]) { const at = []; for (const [x, z, a, b] of CORNER) for (const s of [-1, 1]) at.push(ax === 0 ? [x + s * (a + .9), 5.42 - i * .4, z + s * (b + .9 - 2.9) - 0, s] : [x - s * (a + .9 - 2.4), 5.42 - i * .4, z + s * (b + .9), s]); const m = new THREE.InstancedMesh(ball, M[ax][i], at.length); at.forEach(([x, y, z, s], j) => { D.position.set(x - (ax === 0 ? s * .17 : 0), y, z - (ax ? s * .17 : 0)); D.updateMatrix(); m.setMatrixAt(j, D.matrix); }); m.frustumCulled = false; g.add(m); }
  let last = ''; return { group: g, set(t) { const s = lightAt(t); if (last === s.join()) return; last = s.join(); for (const a of [0, 1]) for (const i of [0, 1, 2]) M[a][i].color.set(s[a] === i ? ON[i] : ['#3a1210', '#3a2c10', '#0f3320'][i]); } };
}
// vật cản cho khối xoay: chia thành ô nhỏ
function solidRect(k, x, z, w, d, ry, h) { const n = Math.ceil(w / 6), m = Math.ceil(d / 6), c = Math.cos(ry), s = Math.sin(ry); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = (i + .5) * w / n - w / 2, b = (j + .5) * d / m - d / 2; k.wall(x + a * c + b * s, z - a * s + b * c, 6, 6, h); } }

export function trungTam(k, r) {
  const R = (a, b) => a + r() * (b - a), ROAD = '#4b4a4e', PAVE = '#b9ab97';
  // ---- lòng đường, vỉa hè, vạch kẻ
  for (const [x, h] of VX) k.box(x, -.2, -10, h * 2, .206, 560, ROAD); for (const [z, h] of HZ) if (z) k.box(390, -.2, z, 480, .203, h * 2, ROAD); k.box(560, -.2, 0, 330, .2, 22, ROAD);
  const xs = [X0 - 16, VX[0][0] - 7, VX[0][0] + 7, VX[1][0] - 7, VX[1][0] + 7, VX[2][0] - 7, VX[2][0] + 7, 640], zs = [-290, -65, -51, -11, 11, 105, 119, 270];
  for (let i = 0; i < 8; i += 2) for (let j = 0; j < 8; j += 2) { const a = xs[i], b = xs[i + 1], c = zs[j], d = zs[j + 1]; k.box((a + b) / 2, -.2, (c + d) / 2, b - a, .36, d - c, PAVE); for (const [x, z, w, e] of [[(a + b) / 2, c + .12, b - a, .24], [(a + b) / 2, d - .12, b - a, .24], [a + .12, (c + d) / 2, .24, d - c], [b - .12, (c + d) / 2, .24, d - c]]) k.box(x, -.2, z, w, .385, e, '#e4dcc8'); }
  const crossX = x => VX.some(([c, h]) => Math.abs(x - c) < h + 5.4), crossZ = z => HZ.some(([c, h]) => Math.abs(z - c) < h + 5.4);
  for (let x = 209; x < 600; x += 7) if (!crossX(x)) { for (const z of [-6, 6]) k.box(x, .005, z, 3, .012, .14, '#e8e4d8'); for (const [z] of HZ) if (z) k.box(x, .008, z, 3, .012, .14, '#f0c53c'); } for (let z = -250; z < 240; z += 7) if (!crossZ(z)) for (const [x] of VX) k.box(x, .009, z, .14, .012, 3, '#f0c53c');
  for (const [x, z, a, b] of CORNER) { for (const s of [-1, 1]) { for (let i = 0; i < b * 2 - 1; i += 1.15) k.box(x + s * (a + 2.2), .008, z - b + 1.1 + i, 2.8, .012, .6, '#efece2'); for (let i = 0; i < a * 2 - 1; i += 1.15) k.box(x - a + 1.1 + i, .01, z + s * (b + 2.2), .6, .012, 2.8, '#efece2'); k.box(x + s * (a + 4.4), .008, z + s * -1 * -b / 2, .35, .012, b - .6, '#efece2'); k.box(x - s * a / 2, .01, z + s * (b + 4.4), a - .6, .012, .35, '#efece2'); }
    for (const s of [-1, 1]) P.lamp(k, x + s * (a + 3), z - s * (b + 1), s > 0 ? 0 : Math.PI, 7.4);
    // cột đèn: tay vươn ra trên lòng đường
    for (const s of [-1, 1]) { const px = x + s * (a + .9), pz = z + s * (b + .9); k.cyl(px, 0, pz, .11, 6, '#4a5258'); k.beam([px, 5.85, pz], [px, 5.85, pz - s * 2.9], .1, .1, '#4a5258'); k.box(px, 4.38, pz - s * 2.9, .3, 1.3, .42, '#17191b'); k.wall(px, pz, .3, .3, 6);
      const qx = x - s * (a + .9), qz = z + s * (b + .9); k.cyl(qx, 0, qz, .11, 6, '#4a5258'); k.beam([qx, 5.85, qz], [qx + s * 2.4, 5.85, qz], .1, .1, '#4a5258'); k.box(qx + s * 2.4, 4.38, qz, .42, 1.3, .3, '#17191b'); k.wall(qx, qz, .3, .3, 6);
      const nm = VX.find(v => v[0] === x)[2], nh = HZ.find(v => v[0] === z)[2], bl = { bg: '#1f4fa0', fg: '#ffffff', res: 90 }; for (const q of [0, Math.PI]) { k.at(px, 3.3, pz, q, () => k.sign(nh.toUpperCase(), .95, 0, .02, 1.75, .36, bl)); k.at(px, 2.9, pz, q + Math.PI / 2, () => k.sign(nm.toUpperCase(), .95, 0, .02, 1.75, .36, bl)); } } }
  // dải phân cách trên đại lộ
  for (const [a, b] of [[246, 338], [366, 472], [500, 610]]) { k.box((a + b) / 2, 0, 0, b - a, .28, .7, '#cfc8b8'); for (let x = a + 1.5; x < b; x += 2.6) bui(k, r, x, .52, 0, 1.25, r() > .65); k.wall((a + b) / 2, 0, b - a, .7, .8); }
  // ---- nhà phố quanh các ô
  const row = (n0, n1, at, ry, axis) => { let u = n0; const q = Math.sign(axis ? -Math.sin(ry) : Math.cos(ry)); while (u < n1 - 3) { let w = Math.min(R(4.4, 6.4), n1 - u); if (n1 - u - w < 3.1) w = n1 - u; const c = u + w / 2, side = u === n0 ? -q : u + w > n1 - .1 ? q : 0; axis ? nhaPho(k, r, at, c, ry, w, 2 + (r() * 2.6 | 0), { side }) : nhaPho(k, r, c, at, ry, w, 2 + (r() * 2.6 | 0), { side }); u += w; } }, PI = Math.PI;
  k.at(0, .16, 0, 0, () => {
    row(243, 341, -15, 0); row(243, 341, -47.5, PI); row(243, 341, 15, PI); row(243, 341, 101.5, 0); row(28.5, 88, 242.5, -PI / 2, 1); row(28.5, 88, 341.5, PI / 2, 1); row(-47.5, -15.5, 221.5, PI / 2, 1); row(15.5, 101.5, 221.5, PI / 2, 1); row(243, 341, -68.5, 0);
    row(-47.5, -15.5, 496.5, -PI / 2, 1); row(15.5, 101.5, 496.5, -PI / 2, 1); row(243, 341, 122.5, PI); row(363, 475, 122.5, PI);
  });
  // cây, đèn đường, xe dựng
  const trees = (a, b, f) => { for (let u = a; u < b; u += 14) f(u); }; for (const z of [-11.9, 11.9]) { trees(248, 338, u => cay(k, r, u, z, R(7, 9))); for (let u = 255; u < 480; u += 27) if (!crossX(u)) P.lamp(k, u, z * .985, z < 0 ? 0 : PI); }
  for (const z of [-49.7, -66.3, 103.7, 120.3]) { trees(250, 338, u => cay(k, r, u, z, R(6, 7.5))); for (let u = 257; u < 480; u += 32) if (!crossX(u)) P.lamp(k, u, z, Math.abs(z + 58) > 8 && z < -58 || z === 103.7 ? 0 : PI, 6.8); }
  for (const x of [223.7, 240.3, 343.7, 360.3, 477.7, 494.3]) { trees(26, 98, u => cay(k, r, x, u, R(6, 7.5))); for (const u of [-31, 34, 66, 92]) P.lamp(k, x, u + 6, x === 240.3 || x === 360.3 || x === 494.3 ? -PI / 2 : PI / 2, 6.8); }
  for (const [x, z, a] of [[262, -14, 0], [300, -14, 0], [276, 14, PI], [318, 14, PI], [290, -48.6, PI], [270, -67.4, 0]]) k.at(0, .16, 0, 0, () => P.parked(k, r, x, z, a, 4 + (r() * 3 | 0)));
  k.at(0, .16, 0, 0, () => { P.cart(k, r, 250, -12.9, 0, 'CÀ PHÊ SỮA ĐÁ', { c: '#5a3a2a', roof: '#c8302b' }); P.cart(k, r, 330, 13, PI, 'BÁNH TRÁNG TRỘN', { c: '#2c65a5' }); P.cart(k, r, 372, -66.6, 0, 'KEM TƯƠI', { c: '#d0607a', roof: '#f5efe0' }); });
  for (let x = 250, i = 0; x < 336; x += 9, i++) dayGiang(k, r, x, -15, 15, 8.8 + (i % 3) * .3, i % 2);
  // ---- công viên giữa đại lộ và Landmark
  k.box(419, .1, -31.2, 113, .1, 32.5, '#5d8a42'); for (const [a, b, c, d] of [[362.5, 475.5, -31.2, 3.2], [402, 406, -31.2, 32.5], [446, 450, -31.2, 32.5]]) k.box((a + b) / 2, .1, c, b - a, .115, d, '#d2c4a8');
  for (let i = 0; i < 26; i++) { const x = R(365, 473), z = -17 - r() * 28; if (Math.abs(z + 31.2) < 3 || Math.abs(x - 404) < 4 || Math.abs(x - 448) < 4) continue; r() > .4 ? cay(k, r, x, z, R(6, 9)) : bui(k, r, x, .4, z, R(1.4, 2.4), r() > .4); }
  for (let i = 0; i < 9; i++) { const x = 370 + i * 12.5; if (Math.abs(x - 404) < 3 || Math.abs(x - 448) < 3) continue; k.at(x, .2, -33.6, 0, () => { k.box(0, .4, 0, 1.7, .06, .45, '#8a5f3e'); k.box(0, .5, -.22, 1.7, .4, .05, '#8a5f3e'); for (const s of [-.7, .7]) k.box(s, 0, 0, .06, .42, .42, '#3a3f42'); }); if (i % 3 === 1) still(k, x, -33.55, 0, extra(r), .46, .2); P.lamp(k, x + 5, -28.9, PI, 4.2); }
  k.at(420, .16, -16.4, 0, () => { k.box(0, 0, 0, 9, .9, .5, '#8a8276'); k.sign('CÔNG VIÊN BỜ SÔNG', 0, .5, .27, 8.6, .62, { bg: '#2f5a3a', fg: '#f6efd8', res: 80 }); });
  P.crowd(k, r, 366, 474, -32.5, -30, 8, false);
  // ---- quảng trường Landmark 81
  const [lx, lz, la] = LM; k.box(419, .1, -119, 113, .12, 101, '#cfc9bd'); for (let i = 0; i < 12; i++) k.box(367 + i * 9.5, .222, -119, .1, .004, 101, '#a9a294'); for (let i = 0; i < 10; i++) k.box(419, .223, -72 - i * 9.5, 113, .004, .1, '#a9a294');
  k.at(lx, .2, lz, la, () => { // khối đế: kính cao, trụ đá, mái đón
    for (let i = 0; i < 4; i++) k.at(0, 0, 0, i * PI / 2, () => { k.box(0, 0, 35.5, 58, 7.4, 1, '#23343f'); for (let j = 0; j <= 20; j++) k.box(-29 + j * 2.9, 0, 36.1, j % 5 ? .1 : .7, 7.6, j % 5 ? .22 : .6, j % 5 ? '#aeb9bf' : '#e9e6de'); for (const y of [2.6, 5]) k.box(0, y, 36.1, 58, .08, .16, '#aeb9bf'); k.box(0, 7.4, 34, 60, .9, 5.4, '#eceae4'); for (let j = 0; j < 10; j++) k.box(-26 + j * 5.8, .3, 36.04, 2.5, 2.2, .05, j % 3 ? '#ffe2ae' : '#cfe4f2', { lit: 1 }); k.pool(-15, 39, 8, '#ffd79a'); k.pool(15, 39, 8, '#ffd79a'); });
    k.box(0, 4.7, 39.6, 17, .4, 7.4, '#f4f2ec'); k.box(0, 4.62, 39.6, 16, .08, 6.6, '#fff0cc', { lit: 1 }); for (const s of [-1, 1]) { k.cyl(s * 7.4, 0, 42.4, .22, 4.7, '#c9ced1'); k.wall(s * 7.4, 42.4, .6, .6, 5); } k.sign('LANDMARK 81', 0, 5.75, 43.36, 12, 1.3, { bg: '#16222b', fg: '#f3d48a', res: 90 }); k.sign('LANDMARK 81', 0, 3.9, 36.45, 6, .8, { bg: 'none', fg: '#fff4d6', res: 100 }); k.halo(0, 4.3, 41, 8, '#ffe2ae', true); });
  solidRect(k, lx, lz, 60, 74, la, 24); solidRect(k, lx, lz, 74, 60, la, 24);
  // đài phun nước và bồn hoa
  for (const [x, z] of [[384, -84], [474, -84]]) { k.add('tube', x, .4, z, 9, .55, 9, '#bdb6a8'); k.add('tube', x, .62, z, 8.3, .16, 8.3, '#4f9fc0'); k.add('tube', x, .9, z, 1.6, 1.4, 1.6, '#d8d2c4'); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; for (let j = 0; j < 4; j++) { const t = (j + .5) / 4; k.add('ball', x + Math.cos(a) * t * 2.9, .8 + (1 - (t * 2 - .7) ** 2) * 1.9, z + Math.sin(a) * t * 2.9, .16, .34, .16, '#dff1f8'); } } k.wall(x, z, 8.4, 8.4, .9); k.walls.at(-1).man = 1; }
  for (let i = 0; i < 9; i++) { const x = 368 + i * 12.6; if (Math.abs(x - 424) < 9) continue; k.box(x, .2, -71.8, 6.4, .5, 1.5, '#a39a8a'); for (let j = 0; j < 5; j++) bui(k, r, x - 2.5 + j * 1.25, .95, -71.8, 1.3, (i + j) % 2); k.wall(x, -71.8, 6.4, 1.5, .8); } for (const x of [366, 473]) for (let z = -160; z < -92; z += 12) cay(k, r, x, z, R(6.5, 8.5));
  k.at(0, .2, 0, 0, () => { for (const s of [-1, 1]) { P.pot(k, 424 + s * 6.5, -73.5, 'mai', 2.2); P.pot(k, 424 + s * 9.2, -72.6, 'cuc', 1.3); } P.crowd(k, r, 380, 470, -78, -74, 12, false); }); // ---- quảng trường Bitexco
  const [bx, bz, ba] = BT; k.box(419, .1, 58.2, 113, .12, 86.4, '#c6c4bf'); for (let i = 0; i < 12; i++) k.box(367 + i * 9.5, .222, 58.2, .1, .004, 86.4, '#9d9b96'); for (let i = 0; i < 9; i++) k.box(419, .223, 20 + i * 9.5, 113, .004, .1, '#9d9b96');
  k.at(bx, .2, bz, ba, () => {
    for (let i = 0; i < 4; i++) k.at(-1, 0, 0, i * PI / 2, () => { const w = i % 2 ? 40 : 44, d = i % 2 ? 22.1 : 20.1; k.box(0, 0, d, w, 5.2, .3, '#1f303b'); for (let j = 0; j <= 14; j++) k.box(-w / 2 + j * w / 14, 0, d + .2, .16, 5.4, .3, '#b4bec4'); for (let j = 0; j < 7; j++) k.box(-w / 2 + (j * 2 + 1) * w / 14, .3, d + .17, w / 14 - .5, 2.6, .04, '#ffe6b8', { lit: 1 }); k.box(0, 5.2, d - .4, w + 1.4, .5, 2, '#e8ebec'); k.pool(0, d + 4, 8, '#ffd79a'); });
    k.at(28, 0, 8, .12, () => { for (const s of [0, 1, 2, 3]) k.at(0, 0, 0, s * PI / 2, () => { const w = s % 2 ? 34 : 40, d = s % 2 ? 20.05 : 17.05; k.box(0, 0, d, w, 3.7, .2, '#22343f'); for (let j = 0; j <= 12; j++) k.box(-w / 2 + j * w / 12, 0, d + .15, .14, 3.9, .24, '#dfe4e6'); for (let j = 0; j < 6; j++) k.box(-w / 2 + (j * 2 + 1) * w / 12, .3, d + .13, w / 12 - .5, 2.2, .04, j % 2 ? '#ffe2ae' : '#cfe4f2', { lit: 1 }); }); }); });
  solidRect(k, bx - Math.cos(ba), bz + Math.sin(ba), 44, 41, ba, 24); { const c = Math.cos(ba), s = Math.sin(ba); solidRect(k, bx + 28 * c + 8 * s, bz - 28 * s + 8 * c, 38, 32, ba + .12, 18); }
  k.at(372, .2, 24, PI + .62, () => { k.box(0, 0, 0, 8, 1.5, .7, '#2b3338'); k.sign('BITEXCO FINANCIAL TOWER', 0, .85, .37, 7.6, .8, { bg: '#2b3338', fg: '#f2f5f6', res: 90 }); k.sign('BITEXCO FINANCIAL TOWER', 0, .85, -.37, 7.6, .8, { ry: PI, bg: '#2b3338', fg: '#f2f5f6', res: 90 }); for (let j = 0; j < 6; j++) for (const s of [-1, 1]) bui(k, r, -3.6 + j * 1.45, .3, s * 1, 1.2, j % 2); }); k.wall(372, 24, 6, 5, 1.6);
  for (let x = 366; x < 474; x += 13) { cay(k, r, x, 18.2, R(6.5, 8.5)); cay(k, r, x + 5, 98, R(6.5, 8.5)); } k.at(0, .2, 0, 0, () => { P.crowd(k, r, 440, 472, 20, 34, 8, false); P.parked(k, r, 460, 40, PI / 2, 6); for (let i = 0; i < 8; i++) P.pot(k, 446 + i * 3.4, 17.2, i % 2 ? 'cuc' : 'mai', 1.3); });
  // ---- bảng chỉ đường treo ngang đường lớn
  const gantry = (x, face, L, Rr) => k.at(x, 0, 0, face, () => { for (const s of [-10.9, 10.9]) k.cyl(s, 0, 0, .2, 8.6, '#8f979d'); k.box(0, 8.1, 0, 22, .4, .4, '#8f979d'); for (const [t, c] of [[L, -5.3], [Rr, 5.3]]) { k.box(c, 5.4, .05, 9.4, 2.7, .14, '#1f5fa8'); k.sign(t, c, 6.75, .14, 9.2, 2.5, { bg: '#1f5fa8', fg: '#ffffff', weight: 700, border: '#ffffff' }); k.sign('SÀI GÒN\nCHÚC MỪNG NĂM MỚI', c, 6.75, -.05, 9.2, 2.5, { ry: PI, bg: '#b3171c', fg: '#ffe27a' }); } });
  // face -π/2: mặt bảng quay về phía tây, cho xe đang đi về hướng đông đọc
  gantry(208, -PI / 2, '← LANDMARK 81\nĐ. ĐIỆN BIÊN PHỦ', '↑ BITEXCO\nTRUNG TÂM QUẬN 1'); gantry(328, -PI / 2, '← LANDMARK 81\nĐ. TÔN ĐỨC THẮNG', '↑ THÁP BITEXCO\n120 M'); gantry(374, PI / 2, '← ĐƯỜNG NGUYỄN HUỆ', '→ LANDMARK 81\n↑ BẾN XE MIỀN TÂY'); gantry(256, PI / 2, '↑ BẾN XE MIỀN TÂY\nQUỐC LỘ 1', '→ LANDMARK 81\nĐ. NGUYỄN HỮU CẢNH');
  // biển cấm ở chỗ hết đường chạy được
  for (const [x, z, a] of [[499, 9.5, -PI / 2], ...VX.flatMap(([x]) => [[x - 6.2, 123.6, PI], ...(x === 352 ? [[x + 6.2, -170.6, 0]] : [[x + 6.2, -69.6, 0]])]), [220.5, -64, PI / 2], [220.5, 106, PI / 2], [499, -52, -PI / 2], [499, 118, -PI / 2]]) k.at(x, 0, z, a, () => { k.cyl(0, 0, 0, .045, 2.9, '#c9ced1'); k.add('tube', 0, 2.6, .05, .8, .03, .8, '#d3202a', { rx: PI / 2 }); k.box(0, 2.53, .075, .56, .14, .02, '#ffffff'); });
  // ---- khối nhà lấp phía trong và phía xa
  const free = (x, z) => VX.every(([c]) => Math.abs(x - c) > 19) && HZ.every(([c, h]) => Math.abs(z - c) > h + 12); for (let x = 256; x < 330; x += 13) for (let z = 40; z < 80; z += 14) P.block(k, r, x, z, R(8, 11), R(8, 11), R(10, 26));
  for (let x = 212; x < 620; x += 15) for (let z = -230; z < 230; z += 16) { if (x > 219 && x < 514 && z > -47 && z < 105) continue; if (x > 345 && x < 480 && z < 0 && z > -178) continue; if (x > 235 && x < 512 && z > 105 && z < 141) continue; if (x > 235 && x < 348 && z < -52 && z > -86) continue; if (Math.abs(z) < 26 || x < 221 && z > -52 && z < 106 || !free(x, z) || r() < .14) continue; P.block(k, r, x + R(-1, 1), z, R(9, 12), R(9, 12), R(9, 22) + (r() > .85 ? R(14, 34) : 0)); }
}
