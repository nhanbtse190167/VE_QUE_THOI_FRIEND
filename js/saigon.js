// Sài Gòn: hẻm trọ Bình Tân, đường Kinh Dương Vương, bến xe Miền Tây, hướng ra Quốc lộ 1.
import * as P from './props.js';
import { still, extra, scooter, coach } from './people.js';
import { rng } from './kit.js';

export default {
  id: 'saigon', name: 'Sài Gòn', when: 'Tối 27 Tết', time: 'dusk', spawn: [60, -72, 0], cub: [63.6, -80, .5], bounds: [-212, 196, -100, 92],
  // nơi có thể nhảy tới: [x, z, hướng nhìn]
  places: [
    { id: 'tro', name: 'Phòng trọ', at: [59.6, -83.6, Math.PI - .2], dist: 5.6 }, { id: 'hem', name: 'Hẻm nhỏ', at: [60.2, -11.6, Math.PI] }, { id: 'duong', name: 'Đường lớn', at: [34, -12.9, Math.PI / 2 - .12] },
    { id: 'benxe', name: 'Bến xe', at: [-4, -6, 0], pitch: .03, dist: 7.5 }, { id: 'nhaga', name: 'Trong nhà ga', at: [-8, 38, .35] }, { id: 'quoclo', name: 'Ra Quốc lộ 1', at: [-104, -8.6, -Math.PI / 2], pitch: .08 },
  ],
  // vùng: x0, x1, z0, z1, tên
  zones: [[-45, 37, 15, 92, 'Bến xe Miền Tây'], [44, 76, -100, -76, 'Dãy trọ chú Tân'], [56, 65, -76, -15, 'Hẻm nhỏ Bình Tân'], [-120, -46, 11, 15.5, 'Chợ hoa Xuân'], [-260, -110, -100, 92, 'Hướng ra Quốc lộ 1'], [-110, 200, -100, 92, 'Đường Kinh Dương Vương']],
  aerial: [10, 0, 5, 118], room: [55, 60, -98.2, -91.9],
  npc: [{ who: 'Tan', at: [62.2, -79.2, -.9], name: 'Chú Tân', say: 'Lấy chiếc Cub của chú đi. Về nhà thôi, friend!' }, { who: 'Loan', at: [-20.6, 25.4, .25], name: 'Chị Loan', say: 'Uống nước mía không em? Về quê hả, chị gửi cái này cho má chị với.' }],
  walkers: [[-90, 40, -13, 5], [70, 190, -13, 3], [-100, -50, 13, 3], [40, 180, 13, 3], [-40, 30, 24, 4]],
  lanes: [{ z: -2.6, dir: -1, bikes: 15, cars: 0, v: 7 }, { z: -4.4, dir: -1, bikes: 15, cars: 0, v: 6.2 }, { z: -7.6, dir: -1, bikes: 0, cars: 9, v: 5.2 }, { z: 2.8, dir: 1, bikes: 8, cars: 0, v: 8 }, { z: 4.6, dir: 1, bikes: 7, cars: 0, v: 7 }, { z: 7.8, dir: 1, bikes: 0, cars: 6, v: 7.5 }],
  range: [-235, 235],
  build(k) {
    const r = rng(2027), R = (a, b) => a + r() * (b - a);
    // ---- nền, đường, vỉa hè
    k.box(0, -1.2, 0, 1100, 1, 1100, '#8d8674'); k.box(0, -.2, 0, 900, .2, 22, '#4b4a4e'); k.box(-142, -.2, 0, 16, .21, 300, '#4b4a4e');
    for (const s of [-1, 1]) for (const [a, b] of [[-450, -150], [-134, 450]]) { const w = b - a, c = (a + b) / 2; k.box(c, -.2, s * 13, w, .36, 4, '#b9ab97'); k.box(c, -.2, s * 11.1, w, .4, .25, '#e4dcc8'); }
    for (let x = -440; x < 440; x += 1.6) if (x > -132 && x < 200) for (const s of [-1, 1]) k.box(x, .161, s * 13, .05, .002, 3.7, '#a3957f');
    for (let x = -230; x < 230; x += 7) if (x < -152 || x > -132) for (const z of [-6, 6]) k.box(x, .005, z, 3, .012, .14, '#e8e4d8');
    for (const [a, b] of [[-230, -152], [-132, -14], [-2, 52], [68, 230]]) { k.box((a + b) / 2, 0, 0, b - a, .28, .7, '#cfc8b8'); for (let x = a + 1; x < b; x += 2.4) k.add('ico', x, .55, 0, 1.3, .7, .7, r() > .3 ? '#4f8a45' : '#e0568a'); k.wall((a + b) / 2, 0, b - a, .7, .8); }
    for (const x0 of [-130, -10, 57]) for (let i = 0; i < 11; i++) k.box(x0 + 2, .006, -10 + i * 2, 3.4, .012, 1.05, '#efece2');
    // ---- dãy nhà mặt tiền phía bắc, chừa miệng hẻm
    const row = (a, b, z, ry) => { let x = a; while (x < b - 3) { const w = Math.min(R(4, 6.2), b - x); P.house(k, r, x + w / 2, z, ry, w, 2 + (r() * 3.6 | 0)); x += w; } };
    row(-132, 57.6, -15, 0); row(63, 205, -15, 0); row(-230, -152, -15, 0); row(-132, -44, 15, Math.PI); row(36, 205, 15, Math.PI); row(-230, -152, 15, Math.PI);
    for (let x = -126; x < 200; x += 13) if (Math.abs(x - 60) > 5 && x > -108) { P.tree(k, r, x, -11.9, R(6.5, 9)); if (x < -46 || x > 38) P.tree(k, r, x + 5, 12.4, R(6.5, 9)); }
    for (let x = -122; x < 200; x += 27) { if (Math.abs(x - 60) > 4) P.lamp(k, x, -11.6, 0); if (Math.abs(x + 9) > 14) P.lamp(k, x + 13, 11.6, Math.PI); }
    P.poles(k, r, -130, 200, -14.1, 22); P.poles(k, r, -130, -44, 14.2, 21.5); P.poles(k, r, 38, 200, 14.2, 22);
    k.at(96, 0, 0, Math.PI / 2, () => P.banner(k, r, -9, 9, 7.4, 0, 'XUÂN ĐINH MÙI 2027')); k.at(-62, 0, 0, Math.PI / 2, () => P.banner(k, r, -9, 9, 7.4, 0, 'CHÚC MỪNG NĂM MỚI'));
    for (const x of [96, -62]) for (const s of [-1, 1]) { k.cyl(x, 0, s * 9.6, .1, 8.3, '#9aa0a5'); for (let i = 0; i < 4; i++) P.lantern(k, x, 6.2, s * (1.5 + i * 2.1), 1.1); }
    for (let i = 0; i < 9; i++) P.parked(k, r, -120 + i * 20 + (i > 5 ? 20 : 0), -14, 0, 3 + (r() * 3 | 0));
    for (let i = 0; i < 6; i++) P.parked(k, r, 46 + i * 24, 14, Math.PI, 3 + (r() * 2 | 0));
    P.cart(k, r, 52, -12.9, 0, 'BÁNH MÌ SÀI GÒN'); P.cart(k, r, 69, -12.9, 0, 'HỦ TIẾU GÕ', { c: '#3d7f6c', roof: '#d9483b' }); P.cart(k, r, -58, -12.9, 0, 'BẮP XÀO', { c: '#2c65a5' }); P.cart(k, r, 44, 13, Math.PI, 'XÔI MẶN', { c: '#e5a32c', roof: '#c8302b' });
    P.umbrella(k, 52, -12.2); for (const x of [66.5, 71.8]) P.table(k, r, x, -13.3); still(k, 66.2, -14, 0, extra(r), .34); still(k, 72.6, -13.3, -1.5, extra(r), .34);
    // ---- chợ hoa vỉa hè
    for (let x = -118; x < -48; x += 1.5) for (const z of [12.4, 13.6]) P.pot(k, x, z, ['mai', 'cuc', 'cuc', 'quat', 'dao', 'cucdo'][((x + 118) / 9 | 0) % 6], R(.85, 1.15), .16);
    P.crowd(k, r, -116, -50, 11.7, 14.6, 10, false); k.sign('CHỢ HOA XUÂN', -83, 3.6, 12, 9, 1.3, { ry: Math.PI, bg: '#ffd640', fg: '#c8161d' }); k.sign('CHỢ HOA XUÂN', -83, 3.6, 12.05, 9, 1.3, { bg: '#ffd640', fg: '#c8161d' }); for (const s of [-4.4, 4.4]) k.cyl(-83 + s, 0, 12.03, .07, 4.3, '#c8161d');

    // ---- hẻm trọ
    k.box(60.25, -.2, -46, 5.3, .24, 66, '#8f8b85'); for (let z = -78; z < -14; z += 3) k.box(60.25, .042, z, 5, .004, .05, '#77736d'); k.box(60.25, .043, -46, .5, .004, 64, '#7d7973');
    let z = -29; while (z > -68) { const w = R(4, 5.4); P.house(k, r, 57.7, z - w / 2, Math.PI / 2, w, 2 + (r() * 2.4 | 0), { d: 9.5, shop: r() > .72 ? 1 : 0 }); z -= w; } z = -29; while (z > -68) { const w = R(4, 5.4); P.house(k, r, 62.9, z - w / 2, -Math.PI / 2, w, 2 + (r() * 2.4 | 0), { d: 9.5, shop: r() > .72 ? 1 : 0 }); z -= w; }
    k.at(60.25, 0, -15.2, 0, () => { for (const s of [-1, 1]) k.box(s * 2.55, 0, 0, .3, 4.6, .3, '#c8a25a'); k.sign('HẺM 27 · NHÀ TRỌ CHÚ TÂN', 0, 4.2, .1, 5.2, .9, { bg: '#1f5fa8', fg: '#ffffff' }); k.sign('VỀ NHÀ THÔI', 0, 4.2, -.1, 5.2, .9, { bg: '#1f5fa8', fg: '#ffffff', ry: Math.PI }); });
    for (let i = 0; i < 8; i++) { const zz = -20 - i * 6.2; k.wire([57.8, 5.6, zz], [62.8, 5.6, zz], .5, 1, 0, r); for (let j = 0; j < 3; j++) P.lantern(k, 58.9 + j * 1.35, 5.05 - (j === 1 ? .2 : 0), zz, .75, j % 2 ? '#ffc52e' : '#e02a20'); k.wire([57.9, 6.6 + r(), zz], [62.7, 6.4 + r(), zz - 5], .5, 5, .8, r); if (i % 2) k.pool(60.2, zz, 3.4, '#ff8a50'); }
    for (let i = 0; i < 3; i++) P.pole(k, r, 58.15, -24 - i * 19, 7.6); k.wire([58.1, 7, -24], [58.1, 7, -62], 1, 12, .8, r);
    for (let i = 0; i < 13; i++) { const s = r() > .5; P.pot(k, s ? 58.2 : 62.4, -19 - i * 3.9, P.pick(r, ['mai', 'cuc', 'quat', 'cucdo']), R(.7, .95)); }
    P.parked(k, r, 62.2, -34, -Math.PI / 2, 3, .75); P.parked(k, r, 58.4, -58, Math.PI / 2, 2, .75);
    k.sign('KHOAN CẮT BÊ TÔNG\nGỌI LÀ CÓ', 57.74, 1.9, -17.8, 1.7, .8, { ry: Math.PI / 2, bg: '#e9e2cf', fg: '#b3151a' }); k.sign('CẤM ĐỔ RÁC', 62.86, 2, -21, 1.6, .6, { ry: -Math.PI / 2, bg: '#f3efe2', fg: '#1b1b1b' }); k.sign('CHO THUÊ PHÒNG', 57.74, 2.2, -23, 1.8, .7, { ry: Math.PI / 2, bg: '#ffd640', fg: '#1b1b1b' });
    // ---- sân và dãy trọ
    k.box(60, -.2, -84, 31, .25, 17, '#a49a8a'); for (let i = 0; i < 10; i++) k.box(46 + i * 3, .051, -84, .05, .003, 17, '#8f8575');
    k.box(44.6, 0, -82, .3, 2.6, 24, '#c9b48c'); k.wall(44.6, -82, .4, 24, 2.6); k.box(75.4, 0, -82, .3, 2.6, 24, '#c9b48c'); k.wall(75.4, -82, .4, 24, 2.6); k.box(51, 0, -76.5, 13, 2.6, .3, '#c9b48c'); k.wall(51, -76.5, 13, .4, 2.6); k.box(69.4, 0, -76.5, 12, 2.6, .3, '#c9b48c'); k.wall(69.4, -76.5, 12, .4, 2.6);
    k.at(60, 0, -92, 0, () => {
      const c = '#e6c98a', bay = 5; k.box(0, 0, -6.2, 30, 6.8, .3, c); k.wall(0, -6.2, 30, .4, 7); k.box(0, 3.3, -2.4, 30.2, .22, 8, '#efe6d2'); k.add('prism', 0, 6.9, -2.6, 31, 1.6, 9, '#a8452f'); k.box(0, 6.75, -2.6, 30.4, .16, 8.4, '#efe6d2');
      for (let i = 0; i <= 6; i++) { const x = -15 + i * bay; k.box(x, 0, -3, .22, 6.8, 6.4, c); k.wall(x, -3, .3, 6.4, 3.3); }
      for (let f = 0; f < 2; f++) for (let i = 0; i < 6; i++) { const x = -12.5 + i * bay, y = f * 3.4; if (!f && i === 2) continue; k.box(x, y, 0, bay, 3.3, .2, c); if (!f) k.wall(x, 0, bay, .3, 3.3); k.box(x - 1, y + .05, .12, 1.05, 2.2, .06, '#2f6f8a'); k.box(x - 1, y + 2.3, .13, .5, .25, .05, '#fff'); P.windowUnit(k, r, x + 1, y + .95, .11, 1.3, 1.15, r() > .5); k.sign('P.' + (f + 1) + '0' + (i + 1), x - 1, y + 2.42, .17, .5, .26, { bg: '#ffffff', fg: '#1f3f7a', res: 100 }); if (r() > .4) P.stool(k, x + .1, .6 + f * 0, '#2b6cb0'); }
      k.box(0, 4.35, 1.5, 30, .08, .08, '#3a6b78'); for (let i = 0; i <= 60; i++) k.box(-15 + i * .5, 3.5, 1.5, .04, .9, .04, '#3a6b78'); for (let i = 0; i <= 6; i++) k.box(-15 + i * bay, 0, 1.45, .16, 6.8, .16, '#efe6d2');
      for (let i = 0; i < 9; i++) k.box(-13.5 + i * 1.1 + (i > 4 ? 12 : 0), 4.5, 1.2, .6, .85, .04, P.pick(r, ['#d8453b', '#f0f0ea', '#3c8d7a', '#e5b23c', '#5b6fb5'])); 
      for (let i = 0; i < 12; i++) { k.box(16.2, i * .29, 1.2 - i * .42, 1.8, .16, .45, '#cbbfa8'); } k.wall(16.2, -1.2, 1.8, 6, 3.2);
      k.sign('NHÀ TRỌ CHÚ TÂN · CÒN PHÒNG', 0, 3.42, 1.7, 9, .9, { bg: '#c8201e', fg: '#ffe27a' });
      for (let i = 0; i < 7; i++) P.lantern(k, -12 + i * 4, 2.75, 1.5, .8, i % 2 ? '#ffc52e' : '#e02a20');
      // phòng của nhân vật chính (mở mặt trước)
      k.at(-2.5, 0, 0, 0, () => { k.box(0, .06, -3, 4.7, .02, 6, '#cbb08a'); k.box(0, .05, -5.98, 4.7, 3.2, .05, '#8fc0b8'); for (const s of [-1, 1]) k.box(s * 2.36, .05, -3, .03, 3.2, 6, '#9ac9c0');
        k.box(-1.45, .06, -4.6, 1.6, .38, 2.4, '#8a5f3e'); k.box(-1.45, .44, -4.6, 1.55, .2, 2.35, '#e8e2d2'); k.box(-1.45, .6, -4.1, 1.58, .08, 1.4, '#4a78a8'); k.box(-1.45, .64, -5.45, 1, .16, .5, '#f7f3ea'); k.wall(-1.45, -4.6, 1.6, 2.4, .7);
        k.box(1.4, .75, -5.3, 1.7, .06, 1, '#a87447'); for (const s of [-.75, .75]) k.box(1.4 + s, .06, -5.3, .07, .7, .9, '#7a5433'); k.wall(1.4, -5.3, 1.7, 1, 1); k.box(1.1, .95, -5.55, .85, .52, .05, '#1b1d22'); k.box(1.1, .98, -5.52, .78, .44, .03, '#7cd0ff', { lit: 1 }); k.box(1.95, .95, -5.6, .55, .38, .04, '#7cf0b0', { lit: 1 }); k.box(1.1, .82, -5.15, .7, .03, .24, '#2b2e35'); k.box(1.1, .06, -4.3, .5, .5, .5, '#2f3540'); k.box(1.1, .55, -4.08, .5, .6, .08, '#2f3540'); k.halo(1.1, 1.2, -5.3, 1.6, '#7cd0ff');
        k.sign('27\nTHÁNG CHẠP', -.1, 1.95, -5.93, .7, .8, { bg: '#ffffff', fg: '#c8161d', res: 130 }); k.box(1.9, .06, -2.6, .7, 1.9, 1, '#c9a26a'); k.wall(1.9, -2.6, .8, 1, 2); P.pot(k, -1.9, -1, 'mai', .8, .06); k.box(.3, .06, -2.6, .55, .7, .4, '#3f5a52'); k.box(.3, .7, -2.6, .5, .12, .36, '#7a8b5c'); k.box(0, 3.1, -3, 1.4, .06, .14, '#fff5d8', { lit: 1 }); k.halo(0, 2.9, -3, 4, '#ffe0a0', true); k.pool(0, -3, 4, '#ffcf80', .1); });
    });
    k.at(52.5, 0, -88.6, -.5, () => { scooter(k, '#3a3f48', true); k.wall(0, 0, .8, 1.6, 1.1); }); k.sign('XE HƯ', 52.5, 1.55, -88.1, .8, .32, { bg: '#ffffff', fg: '#c8161d', res: 110 });
    P.table(k, r, 67, -82); still(k, 67.7, -82, -1.57, extra(r), .34); k.add('tube', 70.6, 3, -88.4, .2, 6, .2, '#777'); P.tree(k, r, 71.4, -80, 7.5); P.pot(k, 64.2, -89.6, 'mai', 1.7); P.pot(k, 53.7, -89.6, 'mai', 1.7); P.pot(k, 49, -78, 'quat', 1.3); for (let i = 0; i < 6; i++) P.pot(k, 46, -80 - i * 1.4, i % 2 ? 'cuc' : 'cucdo'); k.halo(60, 4.6, -90.2, 6, '#ffbf70', true); k.pool(60, -87, 7, '#ffa856');
    k.wire([58.1, 7, -62], [55, 6.4, -90], .9, 8, .6, r);

    // ---- bến xe Miền Tây
    k.box(-4, -.2, 52, 82, .24, 82, '#9b958b'); for (let i = 0; i < 10; i++) k.box(-44 + i * 9, .045, 24, .06, .003, 18, '#837d73');
    for (const [a, b] of [[-45, -13], [5, 24], [34, 37]]) { k.box((a + b) / 2, 0, 15.4, b - a, .9, .4, '#d8c39a'); for (let x = a + .3; x < b; x += .6) k.box(x, .9, 15.4, .06, 1.1, .06, '#2f6fa0'); k.box((a + b) / 2, 1.95, 15.4, b - a, .08, .1, '#2f6fa0'); k.wall((a + b) / 2, 15.4, b - a, .5, 2); }
    for (const s of [-13.4, 5.4]) { k.box(s, 0, 15.4, 1.5, 7, 1.5, '#e9dcc0'); k.wall(s, 15.4, 1.5, 1.5, 7); P.pot(k, s, 13.7, 'mai', 1.5, .16); } k.box(-4, 6, 15.4, 21, 1.9, 1.3, '#c8201e'); k.box(-4, 7.9, 15.4, 22, .3, 1.7, '#f2c63c');
    k.sign('BẾN XE MIỀN TÂY', -4, 6.95, 14.72, 17, 1.6, { ry: Math.PI, bg: '#c8201e', fg: '#ffe27a', res: 60 }); k.sign('THƯỢNG LỘ BÌNH AN', -4, 6.95, 16.08, 17, 1.6, { bg: '#c8201e', fg: '#ffe27a', res: 60 }); for (let i = 0; i < 6; i++) P.lantern(k, -11.5 + i * 3, 5.4, 15.4, 1.3); k.halo(-4, 5.6, 15, 10, '#ffb060', true); k.pool(-4, 14, 11, '#ff9a48');
    // nhà ga
    k.at(-4, 0, 36, 0, () => {
      const W = 64; k.box(0, .02, 8, W, .16, 17, '#d8cfbd'); for (let i = 0; i < 16; i++) k.box(-30 + i * 4, .181, 8, .05, .003, 17, '#bcb29d');
      for (let i = 0; i <= 8; i++) { const x = -W / 2 + .6 + i * (W - 1.2) / 8; for (const z of [0, 16]) { k.cyl(x, 0, z, .38, 7.4, '#efe7d6'); k.box(x, 0, z, 1, .8, 1, '#2f6fa0'); k.wall(x, z, .9, .9, 7); } k.add('box', x, 7.35, 8, .3, .5, 17, '#c9d2d6'); }
      for (let i = 0; i < 16; i++) { const x = -W / 2 + 2 + i * 4, y = 7.9 + Math.sin(i / 15 * Math.PI) * 2.4, y2 = 7.9 + Math.sin((i + 1) / 15 * Math.PI) * 2.4, sl = i < 15 ? Math.atan2(y2 - y, 4) : -.45; k.add('box', x, y, 8, 4.25, .26, 21, i % 2 ? '#2f7fb5' : '#3b8cc2', { rz: sl * .8 }); }
      k.box(0, 7.2, -1.6, W + .6, .7, .5, '#f2efe6'); k.sign('BẾN XE MIỀN TÂY', 0, 11.9, -2.2, 26, 2.8, { ry: Math.PI, bg: '#f7f3e8', fg: '#d01c1f', res: 48, border: '#2f6fa0' }); k.box(0, 10.4, -1.9, 26.6, 3.1, .4, '#2f6fa0'); for (const s of [-10, 0, 10]) k.box(s, 7.8, -1.7, .4, 3, .3, '#8a949b');
      const T = ['CÀ MAU', 'BẠC LIÊU', 'CẦN THƠ', 'TIỀN GIANG', 'LONG AN']; for (let i = 0; i < 5; i++) { const x = 26 - i * 5; k.box(x, .18, 14.2, 4.6, 1.05, .8, i % 2 ? '#2f6fa0' : '#c8302b'); k.box(x, 1.23, 14.2, 4.7, .08, 1, '#f1ece0'); k.box(x, 1.3, 14.6, 4.4, 1.5, .06, '#ffe6b0', { lit: 1 }); k.box(x + 2.35, 0, 14.5, .16, 4.4, 1.4, '#efe7d6'); k.box(x, 2.85, 14.4, 4.7, 1.5, .5, '#22303a'); k.sign(T[i], x, 3.92, 14.1, 4.4, .7, { ry: Math.PI, bg: '#143a5a', fg: '#ffffff' }); k.sign('HẾT VÉ', x, 3.2, 14.1, 4.4, .66, { ry: Math.PI, bg: '#160b0b', fg: '#ff4433' }); still(k, x - .6, 15, Math.PI, extra(r)); k.halo(x, 3.2, 13.8, 2.6, '#ff4a30'); } k.wall(16, 14.4, 25, 1.2, 4.4);
      for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { const x = -26 + a * 7.5, z = 4.5 + b * 5; for (let i = 0; i < 6; i++) { k.box(x + i * .72, .5, z, .62, .07, .55, '#2f8fb5'); k.box(x + i * .72, .57, z + .26, .62, .6, .06, '#2f8fb5'); if (r() > .4) still(k, x + i * .72, z - .1, Math.PI, extra(r), .5, .14); } k.box(x + 1.8, .1, z, 4.3, .38, .1, '#7d868c'); k.wall(x + 1.8, z, 4.4, .7, 1.1); P.bag(k, r, x - .7, z, .18); P.bag(k, r, x + 4.6, z, .18); }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) if (r() > .25) { still(k, 26 - i * 5 + R(-.4, .4), 12.8 - j * 1.1, R(-.3, .3), extra(r), 0, .18); if (r() > .5) P.bag(k, r, 26.7 - i * 5, 12.6 - j * 1.1, .18); }
      for (let i = 0; i < 7; i++) { k.box(-27 + i * 9, 7, 8, 3, .12, .3, '#eef6ff', { lit: 1 }); k.halo(-27 + i * 9, 6.8, 8, 6, '#dcecff', true); k.pool(-27 + i * 9, 8, 6, '#b8d0f0', .21); }
      for (const s of [-30.4, -10, 30.4]) P.pot(k, s, 1.6, 'mai', 1.8, .18); for (let i = 0; i < 9; i++) P.lantern(k, -28 + i * 7, 6.4, -1.4, 1.2);
    });
    // sân trước
    P.crowd(k, r, -32, 26, 19, 33, 26); P.parked(k, r, 12, 18.6, 0, 9); P.parked(k, r, -42, 18.6, 0, 8);
    P.cart(k, r, -20, 24, .25, 'NƯỚC MÍA 10K', { c: '#3d8f5a', roof: '#f2c63c', food: '#a8c43a' }); P.umbrella(k, -22.2, 23.6, '#2f8f5a'); for (const s of [[-23.2, 26], [-18, 27]]) P.table(k, r, s[0], s[1]); P.cart(k, r, 16, 29, -.3, 'CƠM HỘP 25K', { c: '#e5a32c', roof: '#c8302b' });
    for (const x of [-34, 24]) P.lamp(k, x, 17, 0, 8);
    // sân đậu xe khách
    const CO = [['#f3f0e6', '#d8352b'], ['#e8542f', '#f7d64a'], ['#f3f0e6', '#2b7a4b'], ['#2f74b5', '#f3f0e6'], ['#f3f0e6', '#e5a32c'], ['#c8302b', '#f3f0e6']], RT = ['CÀ MAU', 'BẠC LIÊU', 'CẦN THƠ', 'MỸ THO', 'CÀ MAU', 'LONG AN'];
    for (let i = 0; i < 7; i++) { const x = -38 + i * 11; k.at(x, 0, 71, Math.PI, () => { const c = CO[i % 6]; if (i === 3) return; coach(k, c[0], c[1]); k.sign('SÀI GÒN - ' + RT[i % 6], 0, 3.1, 5.68, 1.8, .3, { bg: '#111', fg: '#ffb52e', res: 120 }); k.sign('SÀI GÒN - ' + RT[i % 6], 1.29, 1.18, 0, 6, .32, { ry: Math.PI / 2, bg: c[1], fg: '#ffffff' }); k.wall(0, 0, 2.6, 11.4, 3.6); }); k.box(x + 5.5, 0, 61, .3, 4.4, .3, '#8a949b'); k.box(x + 5.5, .001, 71, .14, .05, 13, '#efece2'); P.crowd(k, r, x + 2, x + 8, 58, 63, 4); }
    k.add('box', -4, 4.6, 61, 82, .16, 6.5, '#3b8cc2', { rx: -.07 }); for (let i = 0; i < 6; i++) { k.halo(-38 + i * 14, 4.2, 61, 6, '#ffe0b0', true); k.pool(-38 + i * 14, 62, 7, '#ffbf78'); }
    k.box(-45, 0, 54, .3, 3, 78, '#d8c39a'); k.wall(-45, 54, .5, 78, 3); k.box(37, 0, 54, .3, 3, 78, '#d8c39a'); k.wall(37, 54, .5, 78, 3); k.box(-4, 0, 92, 82, 3, .3, '#d8c39a');

    // ---- ngã tư và cổng chỉ đường ra Quốc lộ 1
    k.at(-124, 0, 0, 0, () => { for (const s of [-10.8, 10.8]) k.cyl(0, 0, s, .22, 8.8, '#8f979d'); k.box(0, 8.2, 0, .4, .5, 22, '#8f979d'); k.box(-.05, 5.4, -5.2, .16, 2.8, 9.4, '#0f6b45'); k.sign('↑ QUỐC LỘ 1\nLONG AN · TIỀN GIANG · CẦN THƠ', .06, 6.8, -5.2, 9.2, 2.6, { ry: Math.PI / 2, bg: '#0f6b45', fg: '#ffffff', weight: 700 }); k.sign('↑ TRUNG TÂM\nBẾN XE MIỀN TÂY', -.16, 6.8, 5.2, 9.2, 2.6, { ry: -Math.PI / 2, bg: '#1f5fa8', fg: '#ffffff', weight: 700 }); k.box(-.05, 5.4, 5.2, .16, 2.8, 9.4, '#1f5fa8'); k.sign('THƯỢNG LỘ BÌNH AN\nCHÚC MỪNG NĂM MỚI', .06, 6.8, 5.2, 9.2, 2.6, { ry: Math.PI / 2, bg: '#1f5fa8', fg: '#ffffff', weight: 700 }); });
    for (const [x, zz, a] of [[-132.6, -10.6, Math.PI / 2], [-151.4, 10.6, -Math.PI / 2]]) { k.cyl(x, 0, zz, .09, 5.2, '#4a5258'); k.box(x, 3.9, zz, .4, 1.2, .4, '#222'); ['#ff3b2a', '#ffc52e', '#39d06a'].forEach((c, i) => k.add('ball', x + (a > 0 ? .2 : -.2), 4.9 - i * .36, zz, .12, .26, .26, c, { lit: 1 })); }
    k.sign('CÀ MAU 300 KM', -168, 3.4, -11.4, 3.6, 1.1, { ry: Math.PI / 2, bg: '#0f6b45', fg: '#ffffff' }); k.cyl(-168, 0, -11.4, .07, 3, '#999');
    for (let x = -225; x < -152; x += 14) { P.tree(k, r, x, -12.4, 8); P.tree(k, r, x + 6, 12.4, 8); P.lamp(k, x + 3, -11.6, 0); }
    P.poles(k, r, -228, -152, -14.1, 19);

    // ---- nhà phía sau và phố xa
    const free = (x, zz) => !(x > 38 && x < 84 && zz < 0 && zz > -104) && !(x > -52 && x < 44 && zz > 0 && zz < 99) && Math.abs(x + 142) > 15;
    for (let x = -235; x < 235; x += 13) for (let q = 37; q < 150; q += 14) for (const s of [-1, 1]) if (free(x, s * q) && r() > .12) P.block(k, r, x + R(-1, 1), s * q, R(8, 12), R(9, 12), R(5, 14) + q * .05 + (r() > .93 ? 16 : 0));
    for (let i = 0; i < 90; i++) { const a = r() * 6.28, q = R(260, 460), x = Math.cos(a) * q, zz = Math.sin(a) * q; if (Math.abs(zz) > 24) P.block(k, r, x, zz, R(14, 26), R(14, 26), R(12, 46), P.pick(r, ['#b7b3b0', '#a9adb5', '#c4b7a6', '#9fa9b5'])); }
  },
  far(k) { // Landmark 81 và Bitexco: đặt gần hơn thật để luôn thấy từ đường lớn
    k.at(430, 0, -118, .2, () => { const c = ['#6f93b5', '#7fa3c2', '#5f84a8'], H = [205, 178, 178, 160, 160, 138, 138, 112, 112], o = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]; o.forEach(([x, z], i) => { k.box(x * 11, 0, z * 11, 10.4, H[i], 10.4, c[i % 3]); for (const s of [-1, 1]) for (const t of [-3, 0, 3]) { k.box(x * 11 + s * 5.25, 4, z * 11 + t, .2, H[i] - 6, .5, '#ffe3a8', { lit: 1 }); k.box(x * 11 + t, 4, z * 11 + s * 5.25, .5, H[i] - 6, .2, '#ffe3a8', { lit: 1 }); } k.box(x * 11, H[i], z * 11, 7, 5, 7, '#9fbdd4'); }); k.cyl(0, 210, 0, 1.2, 34, '#dfe9f2'); });
    k.at(420, 0, 62, .5, () => { let y = 0; for (let i = 0; i < 22; i++) { const t = i / 21, w = 24 * (1 - t * t * .72) * (.86 + Math.sin(t * 2.6) * .16); k.add('tube', 0, y + 3.2, 0, w, 6.5, w * .62, i % 2 ? '#7d9db8' : '#6b8dac'); k.add('tube', 0, y + 6.3, 0, w * 1.02, .35, w * .64, '#cfe4f5', { lit: 1 }); y += 6.5; } k.add('tube', 11, 101, 0, 17, 1.4, 17, '#dfe5ea'); k.add('ring', 11, 102, 0, 16, 16, 6, '#ffd98a', { rx: Math.PI / 2, lit: 1 }); k.cyl(0, y, 0, .8, 16, '#dfe9f2'); });
  },
};
