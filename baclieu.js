// Bạc Liêu: ruộng muối chú Tám, hàng quạt gió, xe tải lún bùn, chiếc xe đạp.
import * as P from './props.js';
import * as B from './parts.js';
import { still, extra } from './people.js';
import { rng } from './kit.js';
export default {
  id: 'baclieu', flies: 1, name: 'Bạc Liêu', when: 'Trưa 29 Tết', time: 'day', bounds: [-205, 205, -46, 122], range: [-240, 240], aerial: [-10, 0, 70, 190, 2.7],
  rides: [{ t: 'bike', at: [9.4, 27, -2.4] }],
  places: [{ id: 'ruongmuoi', name: 'Ruộng muối', at: [-22, 30, .5], pitch: .16, dist: 7 }, { id: 'xetai', name: 'Xe tải lún bùn', at: [9, 19, .45], pitch: .12 }, { id: 'quatgio', name: 'Hàng quạt gió', at: [-60, 104, -.35], pitch: -.04, dist: 7 }, { id: 'nhaco', name: 'Nhà cổ Bạc Liêu', at: [110, -6, Math.PI + .1], pitch: .08, dist: 8 }],
  zones: [[-240, 240, -50, 12, 'Quốc lộ 1, Bạc Liêu'], [-240, 240, 96, 125, 'Bờ biển quạt gió'], [-240, 240, 12, 96, 'Ruộng muối chú Tám']],
  npc: [{ who: 'Tam', at: [5.6, 24.5, .5], name: 'Chú Tám Muối', say: 'Bây đi đi, còn kịp. Giao thừa có một cái thôi.' }],
  lanes: [{ z: -2, dir: -1, bikes: 8, cars: 0, v: 9 }, { z: -4.6, dir: -1, bikes: 0, cars: 6, v: 9 }, { z: 2, dir: 1, bikes: 6, cars: 0, v: 9 }, { z: 4.6, dir: 1, bikes: 0, cars: 4, v: 10 }],
  ground: () => 0, waters: [[0, 330, 1300, 400]],
  turbines: [], 
  build(k) {
    const r = rng(29), R = (a, b) => a + r() * (b - a); this.turbines = [];
    k.box(0, -1.2, -215, 1100, 1, 670, '#a9a262'); k.box(0, -4, 330, 1300, 1, 410, '#6b6350'); B.highway(k, -450, 450);
    k.box(0, -.35, 66, 1100, .3, 120, '#a08c6c');
    // ô ruộng muối
    for (let i = 0; i < 22; i++) for (let j = 0; j < 4; j++) { const x = -220 + i * 20, z = 27 + j * 18.5; if (x > -8 && x < 24 && j === 0) continue; const t = r(), c = t > .55 ? '#eeece4' : t > .25 ? '#dfe6e6' : '#b4cad0'; k.box(x, -.05, z, 18.6, .07, 17, c); for (const s of [-1, 1]) { k.box(x, -.05, z + s * 8.9, 20, .17, .8, '#8f7a5a'); k.box(x + s * 9.7, -.05, z, .7, .17, 18, '#8f7a5a'); } const n = t > .55 ? 9 : t > .25 ? 4 : 0; for (let q = 0; q < n; q++) { const px = x - 6 + (q % 3) * 6 + R(-.5, .5), pz = z - 5.4 + (q / 3 | 0) * 5.4, s = R(1.4, 2.2); k.add('cone', px, s * .3, pz, s * 1.5, s * .75, s * 1.5, '#ffffff'); if (Math.abs(x) < 110) k.wall(px, pz, s * .9, s * .9, .9); } }
    for (const [x, z] of [[-33, 41], [-28, 43.5], [-44, 38], [-14, 46], [36, 44], [42, 30], [-62, 47], [-72, 30], [58, 52], [-20, 60], [14, 66]]) { const e = extra(r); e.hat = 'nonla'; e.shortSleeve = 0; const a = R(0, 6); still(k, x, z, a, e); k.at(x, 0, z, a, () => { k.add('tube', .28, .75, .75, .04, 2.1, .04, '#b98f5a', { rx: 1.05 }); k.box(.28, .02, 1.65, 1.1, .16, .06, '#9a7448'); }); }
    for (const [x, z] of [[-26, 38], [-38, 44]]) { k.at(x, 0, z, .4, () => { k.box(0, .35, 0, .8, .4, 1.1, '#5d6d75'); k.add('cone', 0, .95, 0, .9, .5, 1.1, '#fff'); k.add('ring', 0, .28, .7, .5, .5, .8, '#1b1b1e', { ry: 1.57 }); for (const s of [-.3, .3]) k.box(s, .45, -.95, .05, .05, 1, '#8a5f3e'); }); }
    // sân muối: nhà kho, xe tải, chòi
    k.box(8, -.1, 24, 30, .13, 24, '#b89c70'); k.at(8, 0, 31, Math.PI, () => { k.wall(0, -3.5, 12, 7, 5); for (let i = 0; i <= 5; i++) for (const s of [0, -7]) k.cyl(-6 + i * 2.4, 0, s, .12, 3.6, '#7a5f45'); k.box(0, 0, -3.5, 12, 1.1, 6.8, '#f4f2ea'); k.add('prism', 0, 1.1, -3.5, 12, 1.5, 6.6, '#ffffff'); k.add('prism', 0, 3.6, -3.5, 13.4, 2, 9, '#b99a5e'); k.sign('MUỐI CHÚ TÁM', 0, 3.7, 1.05, 5, .9, { bg: '#1f5fa8', fg: '#fff' }); });
    k.at(17, -.14, 17.6, -1.2, () => B.saltTruck(k)); k.wall(17, 17.6, 7, 4.4, 2.6); for (let i = 0; i < 12; i++) k.add('ball', 17 + R(-4, 4), -.05, 17.6 + R(-3, 3), R(.8, 2), .22, R(.6, 1.5), '#6e5638'); P.table(k, r, -2, 20.5); for (let i = 0; i < 10; i++) k.add('ball', -4 + (i % 4) * .8, .25 + (i / 5 | 0) * .4, 30 + (i % 2) * .5, .85, .5, .55, '#eae4d2'); P.umbrella(k, -2, 21.2); P.palm(k, r, -7, 17, 8); P.palm(k, r, 26, 16, 9);
    // quạt gió ven biển
    k.box(0, -.3, 112, 1100, .32, 32, '#b7a27a'); k.box(0, -.02, 104, 460, .05, 5, '#9d968a'); for (let i = 0; i < 9; i++) { const x = -196 + i * 49, z = 150 + (i % 2) * 46; k.box(x, -4, z, 5, 5, 5, '#c9c5ba'); k.add('taper', x, 24, z, 3, 48, 3, '#f4f5f3'); k.add('ball', x, 48.4, z - .6, 2.6, 2.4, 4.6, '#f4f5f3'); k.halo(x, 50.4, z, 6, '#ff4030'); this.turbines.push([x, 48.4, z - 3.2, r() * 6]); } for (let x = -210; x < 210; x += 5) k.add('ico', x, -.1, 127 + r() * 2, R(1.4, 2.8), 1.2, 1.8, '#8d897f');
    for (let i = 0; i < 26; i++) B.mangrove(k, r, R(-215, 215), 121 + r() * 4, R(3.5, 5));
    // nhà cổ kiểu Pháp và phố ven đường
    k.at(110, 0, -17, 0, () => { const c = '#efd486', t = '#fffaf0'; k.box(0, -.1, 3, 30, .16, 16, '#c9b798'); for (let f = 0; f < 2; f++) { k.box(0, .6 + f * 4.6, -6, 20, 4.4, 11, c); k.box(0, 5 + f * 4.6, -5.2, 21.4, .4, 13.4, t); for (let i = 0; i < 7; i++) { const x = -9 + i * 3; k.cyl(x, .6 + f * 4.6, 1, .22, 4, t); if (i < 6) { k.box(x + 1.5, .6 + f * 4.6, -.48, 1.3, 3, .06, '#3f7a6a'); k.add('tube', x + 1.5, 3.6 + f * 4.6, -.48, 1.3, .06, 1.3, '#3f7a6a', { rx: Math.PI / 2 }); if (f) for (let q = 0; q < 5; q++) k.cyl(x + .5 + q * .5, 5.4, 1, .08, .8, t); } } if (f) k.box(0, 6.2, 1, 18.4, .14, .3, t); } k.wall(0, -5.5, 20.4, 12.4, 10); k.box(0, 0, -5, 22, .6, 14, '#b9ab97'); for (let i = 0; i < 4; i++) k.box(0, 0, 2.2 + i * .45, 5, .55 - i * .14, .5, '#d8cfbd'); k.box(0, 10, .4, 7, 1.6, .5, t); k.add('prism', 0, 9.9, -6, 20.5, 2.6, 11.5, '#a8452f'); k.sign('NHÀ CỔ BẠC LIÊU', 0, 10.8, .7, 6.2, .9, { bg: '#fffaf0', fg: '#8a5a1c' }); for (const s of [-12, 12]) { P.palm(k, r, s, 5, 9, false); P.pot(k, s * .4, 5.4, 'mai', 1.8); } k.halo(0, 4.4, 1.4, 9, '#ffc070', true); k.pool(0, 4, 11, '#ffa856'); });
    for (let x = -195; x < 200; x += R(7, 15)) if (Math.abs(x - 110) > 19) P.house(k, r, x, -13.5, 0, R(5, 7), 1 + (r() * 2 | 0), { d: 10, shop: r() > .5 ? 1 : 0 }); P.poles(k, r, -200, 200, -10.2, 25); for (let x = -185; x < 200; x += 34) P.lamp(k, x, 9.2, Math.PI, 8); B.gate(k, -120, 'BẠC LIÊU MỪNG XUÂN ĐINH MÙI', 7.6, '#1f5fa8'); for (let i = 0; i < 60; i++) { const x = R(-240, 240), z = -R(30, 170); r() > .3 ? P.palm(k, r, x, z, R(7, 11)) : P.block(k, r, x, z, R(7, 10), R(7, 10), R(4, 8)); }
  },
};
