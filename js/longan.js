// Long An: tiệm vá xe của Khoa trên Quốc lộ 1, ruộng thanh long thắp đèn, nhà bà Sáu.
import * as P from './props.js';
import * as B from './parts.js';
import { still, extra } from './people.js';
import { rng } from './kit.js';
const path = z => -40 + Math.sin(z * .05) * 5; // lối đất vào nhà bà Sáu
export default {
  id: 'longan', flies: 1, name: 'Long An', when: 'Đêm 27 Tết', time: 'night', bounds: [-205, 205, -46, 118], range: [-240, 240], aerial: [-30, 0, 30, 130],
  rides: [{ t: 'cub', at: [50.5, -11.4, .9] }],
  places: [{ id: 'vaxe', name: 'Tiệm vá xe', at: [56, -8.6, Math.PI - .25], pitch: .12 }, { id: 'ruong', name: 'Ruộng thanh long', at: [-39, 20, .06], pitch: .3, dist: 7 }, { id: 'basau', name: 'Nhà bà Sáu', at: [-42.5, 82, 0], pitch: .14, dist: 7 }, { id: 'cong', name: 'Cổng Long An', at: [172, -8, -Math.PI / 2], pitch: .08 }],
  zones: [[-240, 240, -46, 11, 'Quốc lộ 1, Bến Lức'], [-64, -18, 78, 118, 'Nhà bà Sáu'], [-240, 240, 11, 118, 'Ruộng thanh long']],
  npc: [{ who: 'Khoa', at: [58.6, -13.6, .2], name: 'Anh Khoa', say: 'Tiền nong gì. Tết mà, xui một lần đủ rồi.' }, { who: 'Sau', at: [-39.4, 90.6, Math.PI], y: 0, name: 'Bà Sáu', say: 'Con Loan nó khỏe hông con? Vô đây ăn miếng cơm đã.' }],
  lanes: [{ z: -2, dir: -1, bikes: 7, cars: 0, v: 9 }, { z: -4.6, dir: -1, bikes: 0, cars: 6, v: 9 }, { z: 2, dir: 1, bikes: 5, cars: 0, v: 9 }, { z: 4.6, dir: 1, bikes: 0, cars: 4, v: 10 }],
  ground: () => 0,
  build(k) {
    const r = rng(27), R = (a, b) => a + r() * (b - a);
    k.box(0, -1.2, 0, 1100, 1, 1100, '#6f8a4c'); B.highway(k, -450, 450);
    // tiệm vá xe
    k.box(56, -.1, -16, 17, .16, 13, '#9a8d78'); k.at(58, 0, -15.5, 0, () => { k.box(0, 0, -5.5, 9, 3.2, .2, '#8fa3a8'); k.wall(0, -5.5, 9, .4, 3); for (const s of [-4.5, 4.5]) { k.box(s, 0, -3, .2, 3.2, 5, '#7d9297'); k.wall(s, -3, .3, 5, 3); } for (let i = 0; i < 10; i++) k.add('box', -4.6 + i * 1.02, 3.5, -2.2, .98, .08, 8.4, i % 2 ? '#8e6a55' : '#a27a60', { rx: .1 }); for (const s of [-4.4, 4.4]) k.cyl(s, 0, 1.7, .08, 3.2, '#777');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5 - i % 3; j++) k.add('ring', -3.8 + i * .85, .12 + j * .2, -4.7, .72, .72, 1.6, '#1d1d20', { rx: Math.PI / 2 }); for (let i = 0; i < 4; i++) k.add('ring', 1.4 + i * .8, 2.3, -5.3, .75, .75, 1, '#1d1d20'); k.box(3.1, 0, -4, 1.7, .9, .9, '#9a5c34'); for (let i = 0; i < 6; i++) k.box(2.5 + i * .22, .9, -4, .12, .1 + r() * .3, .2, P.pick(r, ['#c8302b', '#2f6fa0', '#d9a33a', '#888'])); k.add('tube', 3.4, .5, -1.9, .6, 1.3, .6, '#d0482c', { rz: Math.PI / 2 }); k.cyl(3.1, .8, -1.9, .12, .35, '#333'); k.box(-1.2, .28, -1.2, 1, .1, .5, '#5d6d75'); k.box(-.2, 0, -2.4, 1, .28, .6, '#3f86b0'); k.add('ring', -.2, .35, -2.4, .7, .7, .8, '#1b1b1e', { rx: 1.4 });
      k.sign('VÁ XE ĐÊM', 0, 4.25, 1.9, 6.4, 1.2, { bg: '#ffd23f', fg: '#b3151a' }); k.box(0, 3.6, 1.84, 6.6, 1.35, .08, '#7a4a33'); k.sign('KHOA · BƠM HƠI · THAY RUỘT', 0, .6 + 2.7, 1.95, 5.6, .42, { bg: '#1f5fa8', fg: '#fff' }); k.box(0, 3.05, -1, 1.6, .07, .14, '#fff', { lit: 1 }); k.halo(0, 2.6, -2.5, 3, '#f2f6ff', true); k.pool(0, .5, 8, '#cfe0ff'); k.halo(0, 3, 1.4, 4, '#ffd27a'); });
    k.at(64, 0, -10.2, 0, () => { k.add('ring', 0, 1.1, 0, 1.5, 1.5, 2, '#1b1b1e'); k.cyl(0, 0, 0, .05, 2.6, '#999'); k.sign('VÁ XE →', 0, 2.2, .06, 1.5, .5, { bg: '#ffffff', fg: '#c8161d' }); }); P.table(k, r, 50, -16); still(k, 49.3, -16, 1.57, extra(r), .34); for (let i = 0; i < 26; i++) k.add('cone', 30 + r() * 44, .05, -6 + r() * 5, .05, .12, .05, '#c9ccd2');
    B.gate(k, 150, 'LONG AN KÍNH CHÀO QUÝ KHÁCH', 7.6, '#c8201e', 'HẸN GẶP LẠI'); 
    // nhà ven đường, cây, cột điện
    for (let x = -190; x < 200; x += R(7, 17)) if (Math.abs(x - 57) > 15 && Math.abs(x - 150) > 8) { const w = R(5, 7); P.house(k, r, x, -13.5 - r() * 2, 0, w, 1 + (r() * 1.7 | 0), { d: 11, shop: r() > .5 ? 1 : 0 }); if (r() > .5) P.palm(k, r, x + 5.4, -15, R(7, 10)); }
    for (let x = 28; x < 200; x += R(9, 20)) if (Math.abs(x - 150) > 8) P.house(k, r, x, 13.5, Math.PI, R(5, 7), 1 + (r() * 1.6 | 0), { d: 10, shop: r() > .6 ? 1 : 0 });
    P.poles(k, r, -200, 200, -10.4, 25); for (let x = -190; x < 200; x += 32) P.lamp(k, x, 9.2, Math.PI, 8); for (let i = 0; i < 40; i++) { const x = R(-230, 230), z = -R(30, 90); r() > .5 ? P.palm(k, r, x, z, R(7, 11)) : P.tree(k, r, x, z, R(5, 9)); }
    // ruộng lúa phía bắc
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) k.box(-225 + i * 30, -.19, -42 - j * 30, 28.4, .1, 28.4, P.pick(r, ['#8fae4e', '#a3b957', '#7fa046', '#c2b45a'])); for (let i = 0; i < 9; i++) { k.add('dome', R(-200, 200), 0, -R(36, 80), 4, 4.6, 4, '#d9b75f'); }
    // ruộng thanh long: trụ, nhánh, đèn
    for (let x = -196; x < 26; x += 3.6) for (let z = 15; z < 116; z += 3.6) {
      const px = path(z); if (Math.abs(x - px) < 3 || (x > -66 && x < -16 && z > 74)) continue; const near = x > -90 && x < 10 && z < 80;
      k.box(x, 0, z, .16, 1.55, .16, '#a39a8a'); k.add('ring', x, 1.58, z, .75, .75, .8, '#8b8378', { rx: Math.PI / 2 }); const n = near ? 8 : 5; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * .5; k.at(x, 0, z, a, () => { k.add('box', .34, 1.72, 0, .72, .11, .11, '#5c9a48', { rz: .15 }); k.add('box', .82, 1.3, 0, .12, 1 + r() * .3, .12, i % 2 ? '#4c8a40' : '#66a550', { rz: .2 }); if (near && r() > .55) { k.add('ball', .95, .78, 0, .24, .32, .24, '#e0366a'); k.add('cone', .95, 1, 0, .16, .2, .16, '#8dbb4a'); } }); }
      if ((Math.round(x / 3.6) + Math.round(z / 3.6)) % 2 === 0) { const lx = x + 1.8; k.cyl(lx, 0, z, .025, 2.25, '#6b5a45'); k.add('ball', lx, 2.3, z, .17, .22, .17, '#fff0b8', { lit: 1 }); k.halo(lx, 2.3, z, 3.4, '#ffc24a', near); if (r() > .35) k.pool(lx, z, 3.6, '#ff9e2e', -.17); }
    }
    for (let z = 15; z < 116; z += 7.2) k.wire([-196, 2.35, z], [26, 2.35, z], .12, 1, 0, r);
    for (let z = 8; z < 84; z += .8) k.at(path(z), 0, z, 0, () => k.box(0, -.2, 0, 3.6, .23, .84, '#b58c5c')); k.at(-40, 0, 11, 0, () => { for (const s of [-2.4, 2.4]) { k.cyl(s, 0, 0, .12, 3.6, '#7a4a33'); } k.sign('VƯỜN THANH LONG BÀ SÁU', 0, 3.4, -.1, 5.4, .8, { ry: Math.PI, bg: '#e0366a', fg: '#fff' }); k.sign('ĐI ĐƯỜNG BÌNH AN', 0, 3.4, .1, 5.4, .8, { bg: '#e0366a', fg: '#fff' }); });
    // sân và nhà bà Sáu
    k.box(-41, -.2, 96, 48, .23, 42, '#bd9a6c'); B.countryHouse(k, r, -41, 101, Math.PI, 12, { text: 'XUÂN ĐINH MÙI' }); for (let i = 0; i < 9; i++) B.crate(k, -52 + (i % 3) * .85, 89 + (i / 3 | 0) * .7, '#e0366a', i % 3 === 1 ? .42 : 0); for (let i = 0; i < 6; i++) B.crate(k, -52 + (i % 3) * .85, 89 + (i / 3 | 0) * .7, '#e0366a');
    for (let i = 0; i < 4; i++) { k.add('ball', -30 + i * 1.25, .55, 98.6, 1.1, 1.25, 1.1, '#8a4b32'); k.add('tube', -30 + i * 1.25, 1.18, 98.6, .75, .1, .75, '#6b3826'); } P.table(k, r, -34, 90); P.palm(k, r, -22, 94, 10); P.palm(k, r, -61, 92, 9); P.palm(k, r, -60, 104, 11); P.banana(k, r, -25, 104, 3.4); P.banana(k, r, -57, 86, 3); P.banana(k, r, -23, 100, 3.8); P.parked(k, r, -53, 95, 1.2, 2); for (const s of [-1, 1]) { k.cyl(-33 + s * 1.6, 0, 95.5, .1, 2.2, '#6e5743'); } k.add('box', -33, .85, 95.5, 2.8, .06, .8, '#3f8a7a'); for (const s of [-1, 1]) k.add('box', -33 + s * 1.4, 1.3, 95.5, .9, .04, .7, '#3f8a7a', { rz: s * .9 }); k.halo(-41, 4.5, 90, 9, '#ffbf70', true); k.pool(-41, 88, 10, '#ffa856', .05);
    for (let i = 0; i < 60; i++) { const a = r() * 6.28, q = R(150, 420), x = Math.cos(a) * q * 1.3, z = Math.sin(a) * q; if (z > 122 || z < -110) r() > .4 ? P.palm(k, r, x, z, R(8, 12), false) : P.block(k, r, x, z, R(7, 11), R(7, 11), R(4, 8)); }
  },
};
