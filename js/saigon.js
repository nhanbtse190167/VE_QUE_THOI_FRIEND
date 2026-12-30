// Sài Gòn: hẻm trọ Bình Tân, đường Kinh Dương Vương, bến xe Miền Tây, hướng ra Quốc lộ 1.
import * as P from './props.js';
import * as B from './parts.js';
import { nhaPho, cay, bui, dayGiang } from './pho.js';
import { airblade } from './airblade.js';
import { gateOne, gateTwo, ticketHall } from './benxe.js';
import { still, extra, scooter, coach } from './people.js';
import { rng } from './kit.js';
import { xeNuocMia, xeCom } from './xehang.js';
import { trungTam, groundTT, zonesTT, placesTT, walkersTT, lanesTT, stopsOf, lightAt, makeLights, LM, BT } from './trungtam.js';

// cầu thang lên lầu dãy trọ, toạ độ tính từ giữa mặt tiền (60, -92): bậc chạy dọc theo x, lên tới chiếu nghỉ rồi rẽ vào hành lang
const TOP = 3.52, S0 = 8.2, S1 = 13.3, Z0 = 1.6, Z1 = 3.1, BAL = '#3a6b78';
function stairs(k) {
  const n = 18, g = (S1 - S0) / n, h = TOP / n, zm = (Z0 + Z1) / 2, w = Z1 - Z0, p = [[S0, 0]];
  for (let i = 0; i < n; i++) p.push([S0 + i * g, (i + 1) * h], [S0 + (i + 1) * g, (i + 1) * h]); p.push([S1, TOP - .34], [S0 + .62, 0]); k.poly(p, w / 2, '#d9cfba', { z: zm });
  for (let i = 0; i < n; i++) { k.box(S0 + (i + .5) * g - .015, (i + 1) * h, zm, g + .03, .022, w + .06, '#a9583f'); k.box(S0 + i * g - .006, (i + 1) * h - .035, zm, .012, .03, w, '#efe6d2'); }
  k.box((S1 + 15.1) / 2, TOP - .22, (1.55 + Z1) / 2, 15.1 - S1, .22, Z1 - 1.55, '#efe6d2'); k.box((S1 + 15.1) / 2, TOP, (1.5 + Z1) / 2, 15.1 - S1, .015, Z1 - 1.5, '#a9583f'); for (const x of [S1 + .1, 15]) k.box(x, 0, Z1 - .1, .16, TOP - .2, .16, '#efe6d2');
  // tay vịn hai bên bậc và quanh chiếu nghỉ
  for (const z of [Z0 + .03, Z1 - .03]) { k.beam([S0, h + .92, z], [S1, TOP + .85, z], .07, .07, BAL); for (let i = 0; i < n; i++) { const x = S0 + (i + .5) * g; k.box(x, (i + 1) * h, z, .035, .86 - h * .5 + .06, .035, BAL); } k.box(S0, 0, z, .1, 1.18, .1, '#efe6d2'); k.add('ball', S0, 1.22, z, .15, .15, .15, BAL); }
  k.box((S1 + 15.1) / 2, TOP + .83, Z1 - .03, 15.1 - S1, .08, .08, BAL); k.box(15.05, TOP + .83, (1.5 + Z1) / 2, .08, .08, Z1 - 1.5, BAL); for (let i = 0; i <= 6; i++) k.box(S1 + i * .29, TOP, Z1 - .03, .04, .85, .04, BAL); for (let i = 1; i < 6; i++) k.box(15.05, TOP, 1.5 + i * .27, .04, .85, .04, BAL);
  for (const x of [-15, 15]) { k.box(x, TOP + .83, .8, .08, .08, 1.4, BAL); for (let i = 0; i < 4; i++) k.box(x, TOP, .25 + i * .33, .04, .85, .04, BAL); }
  k.box(S0, 1.3, Z1 - .03, .04, .42, .04, '#efe6d2'); k.box(S0, 1.72, Z1 - .03, .95, .32, .03, '#ffffff'); k.sign('LỐI LÊN LẦU', S0, 1.88, Z1 - .01, .92, .3, { bg: '#1f5fa8', fg: '#ffffff', res: 200 }); k.sign('LỐI LÊN LẦU', S0, 1.88, Z1 - .05, .92, .3, { ry: Math.PI, bg: '#1f5fa8', fg: '#ffffff', res: 200 });
  k.box(14.2, 6.6, .8, .5, .07, .14, '#fff3d8', { lit: 1 }); k.halo(14.2, 6.4, 1.2, 3, '#ffd9a0', true);
  // vật cản: man = không cản máy quay, up = chỉ tính khi đang ở trên lầu, ride = chỉ chặn xe
  const wall = (x, z, a, b, H, y, o) => { k.wall(x, z, a, b, H, y); Object.assign(k.walls.at(-1), o); };
  for (const z of [Z0, Z1]) wall((S0 + S1) / 2, z, S1 - S0, .06, 4.5, 0, { man: 1 }); wall(S1, zm, .06, w, 3, 0, { man: 1 }); wall(S0 + .3, zm, .1, w, 1, 0, { man: 1, ride: 1 });
  wall(0, 0, 30.2, .3, 3.2, TOP, { up: 1 }); wall((S1 - 15.1) / 2, 1.55, S1 + 15.1, .06, 1, TOP, { up: 1, man: 1 }); wall((S1 + 15.1) / 2, Z1, 15.1 - S1, .06, 1, TOP, { up: 1, man: 1 }); for (const x of [-15.05, 15.1]) wall(x, 1.5, .06, 3.4, 1, TOP, { up: 1, man: 1 });
}
export default {
  // y là độ cao đang đứng, để cùng một chỗ phân biệt được dưới đất và trên lầu
  ground(x, z, y = 0) {
    if (x > 205) return groundTT(x, z); if (z < -100 || z > 92) return null; const u = x - 60, v = z + 92;
    if (u > S0 && u < S1 && v > Z0 && v < Z1) { const h = Math.min(TOP, (u - S0) / (S1 - S0) * TOP + .1); if (y > h - .7) return h; }
    if (y > 2.9 && Math.abs(u) < 15.2 && v > -.2 && v < (u > S1 - .05 ? Z1 + .1 : Z0 + .02)) return TOP;
    return Math.abs(z) > 11 && Math.abs(z) < 15 ? .16 : 0;
  },
  id: 'saigon', petals: .8, name: 'Sài Gòn', when: 'Tối 27 Tết', time: 'dusk', spawn: [60, -72, 0], cub: [63.6, -80, .5], bounds: [-212, 494, -169, 122],
  // nơi có thể nhảy tới: [x, z, hướng nhìn]
  places: [
    { id: 'tro', name: 'Phòng trọ', at: [59.6, -83.6, Math.PI - .2], dist: 5.6 }, { id: 'xehu', name: 'Xe Air Blade hư', at: [51, -85.9, Math.PI + .2], pitch: .3, dist: 2.2, tall: 4.6 }, { id: 'hem', name: 'Hẻm nhỏ', at: [60.2, -11.6, Math.PI] }, { id: 'duong', name: 'Đường lớn', at: [34, -12.9, Math.PI / 2 - .12] },
    { id: 'benxe', name: 'Bến xe', at: [-5, .1, 0], pitch: .03, dist: 6.5 }, { id: 'cong1', name: 'Cổng số 1', at: [28.6, 5.4, .06], pitch: 0, dist: 4.6 }, { id: 'nhaga', name: 'Phòng vé', at: [-4, 41, 1.15], pitch: .1, dist: 5 }, { id: 'quoclo', name: 'Ra Quốc lộ 1', at: [-104, -8.6, -Math.PI / 2], pitch: .08 }, ...placesTT,
  ],
  // vùng: x0, x1, z0, z1, tên
  zones: [[-36, 28, 37, 51, 'Phòng vé Bến xe Miền Tây'], [-45, 37, 15, 92, 'Bến xe Miền Tây'], [44, 76, -100, -76, 'Dãy trọ chú Tân'], [56, 65, -76, -15, 'Hẻm nhỏ Bình Tân'], [-120, -46, 11, 15.5, 'Chợ hoa Xuân'], [-260, -110, -100, 92, 'Hướng ra Quốc lộ 1'], [-110, 205, -100, 92, 'Đường Kinh Dương Vương'], ...zonesTT],
  aerial: [10, 0, 5, 118], indoor: [-36, 28, 35, 51], room: [55, 60, -98.2, -91.9],
  npc: [{ who: 'Tan', at: [62.2, -79.2, -.9], name: 'Chú Tân', say: 'Lấy chiếc Cub của chú đi. Về nhà thôi, friend!' }, { who: 'Loan', at: [-20.6, 25.4, .25], name: 'Chị Loan', say: 'Uống nước mía không em? Về quê hả, chị gửi cái này cho má chị với.' }],
  walkers: [[-90, 40, -13, 5], [70, 190, -13, 3], [-100, -50, 13, 3], [40, 180, 13, 3], [-40, 30, 24, 4], ...walkersTT],
  lanes: [{ z: -2.6, dir: -1, bikes: 24, cars: 0, v: 7 }, { z: -4.4, dir: -1, bikes: 24, cars: 0, v: 6.2 }, { z: -7.6, dir: -1, bikes: 0, cars: 14, v: 5.2 }, { z: 2.8, dir: 1, bikes: 16, cars: 0, v: 8 }, { z: 4.6, dir: 1, bikes: 15, cars: 0, v: 7 }, { z: 7.8, dir: 1, bikes: 0, cars: 11, v: 7.5 }, ...lanesTT], far1: [LM, BT], stopsOf, lightAt, makeLights,
  range: [-235, 610],
  build(k) {
    const r = rng(2027), R = (a, b) => a + r() * (b - a);
    // ---- nền, đường, vỉa hè
    k.box(0, -1.2, 0, 1100, 1, 1100, '#8d8674'); k.box(-27, -.2, 0, 846, .2, 22, '#4b4a4e'); k.box(-142, -.2, 0, 16, .21, 300, '#4b4a4e');
    for (const s of [-1, 1]) for (const [a, b] of [[-450, -150], [-134, 206]]) { const w = b - a, c = (a + b) / 2; k.box(c, -.2, s * 13, w, .36, 4, '#b9ab97'); k.box(c, -.2, s * 11.1, w, .4, .25, '#e4dcc8'); }
    for (let x = -440; x < 440; x += 1.6) if (x > -132 && x < 200) for (const s of [-1, 1]) k.box(x, .161, s * 13, .05, .002, 3.7, '#a3957f');
    for (let x = -230; x < 208; x += 7) if (x < -152 || x > -132) for (const z of [-6, 6]) k.box(x, .005, z, 3, .012, .14, '#e8e4d8');
    for (const [a, b] of [[-230, -152], [-132, -14], [-2, 52], [68, 218]]) { k.box((a + b) / 2, 0, 0, b - a, .28, .7, '#cfc8b8'); for (let x = a + 1; x < b; x += 2.4) bui(k, r, x, .52, 0, 1.25, r() > .7); k.wall((a + b) / 2, 0, b - a, .7, .8); }
    for (const x0 of [-130, -10, 57]) for (let i = 0; i < 11; i++) k.box(x0 + 2, .006, -10 + i * 2, 3.4, .012, 1.05, '#efece2');
    // ---- dãy nhà mặt tiền phía bắc, chừa miệng hẻm
    const row = (a, b, z, ry) => { let x = a; while (x < b - 3) { const w = Math.min(R(4, 6.2), b - x); nhaPho(k, r, x + w / 2, z, ry, w, 2 + (r() * 2.5 | 0), { side: (x === a ? -1 : x + w > b - 3 ? 1 : 0) * (ry ? -1 : 1) }); x += w; } };
    row(-132, 57.6, -15, 0); row(63, 205, -15, 0); row(-230, -152, -15, 0); row(-132, -44, 15, Math.PI); row(36, 205, 15, Math.PI); row(-230, -152, 15, Math.PI);
    for (let x = -126; x < 200; x += 13) if (Math.abs(x - 60) > 5 && x > -108) { cay(k, r, x, -11.9, R(7.5, 9.5)); if (x < -46 || x > 38) cay(k, r, x + 5, 12.4, R(7.5, 9.5)); }
    for (const [a, b] of [[-128, -48], [40, 196]]) for (let x = a, i = 0; x < b; x += 7, i++) if (Math.abs(x - 96) > 3 && Math.abs(x + 62) > 3) dayGiang(k, r, x, -15, 15, 8.6 + (i % 3) * .3, i % 2);
    for (let x = -122; x < 200; x += 27) { if (Math.abs(x - 60) > 4) P.lamp(k, x, -11.6, 0); if (Math.abs(x + 9) > 14) P.lamp(k, x + 13 === 26 ? 21.5 : x + 13, 11.6, Math.PI); }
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
    let z = -29; while (z > -68) { const w = R(4, 5.4); nhaPho(k, r, 57.7, z - w / 2, Math.PI / 2, w, 2 + (r() * 2.4 | 0), { d: 9.5, shop: r() > .72 ? 1 : 0 }); z -= w; } z = -29; while (z > -68) { const w = R(4, 5.4); nhaPho(k, r, 62.9, z - w / 2, -Math.PI / 2, w, 2 + (r() * 2.4 | 0), { d: 9.5, shop: r() > .72 ? 1 : 0 }); z -= w; }
    k.at(60.25, 0, -15.2, 0, () => { for (const s of [-1, 1]) k.box(s * 2.55, 0, 0, .3, 4.6, .3, '#c8a25a'); k.sign('HẺM 38 · NHÀ TRỌ CHÚ TÂN', 0, 4.2, .1, 5.2, .9, { bg: '#1f5fa8', fg: '#ffffff' }); k.sign('CHÚC MỪNG NĂM MỚI', 0, 4.2, -.1, 5.2, .9, { bg: '#1f5fa8', fg: '#ffffff', ry: Math.PI }); });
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
      k.box(-.8, 4.35, 1.5, 28.4, .08, .08, '#3a6b78'); for (let i = 0; i <= 56; i++) k.box(-15 + i * .5, 3.5, 1.5, .04, .9, .04, '#3a6b78'); for (let i = 0; i <= 6; i++) k.box(-15 + i * bay, 0, 1.45, .16, 6.8, .16, '#efe6d2');
      for (let i = 0; i < 9; i++) k.box(-13.5 + i * 1.1 + (i > 4 ? 12 : 0), 4.5, 1.58, .6, .85, .04, P.pick(r, ['#d8453b', '#f0f0ea', '#3c8d7a', '#e5b23c', '#5b6fb5'])); 
      k.box(-1, 5.34, 1.58, 27.6, .015, .015, '#d9d9d9'); stairs(k);
      k.sign('NHÀ TRỌ CHÚ TÂN · CÒN PHÒNG', 0, 3.42, 1.7, 9, .9, { bg: '#c8201e', fg: '#ffe27a' });
      for (let i = 0; i < 7; i++) P.lantern(k, -12 + i * 4, 2.75, i === 6 ? .9 : 1.5, .8, i % 2 ? '#ffc52e' : '#e02a20');
      // phòng của nhân vật chính (mở mặt trước)
      k.at(-2.5, 0, 0, 0, () => { k.box(0, .06, -3, 4.7, .02, 6, '#cbb08a'); k.box(0, .05, -5.98, 4.7, 3.2, .05, '#8fc0b8'); for (const s of [-1, 1]) k.box(s * 2.36, .05, -3, .03, 3.2, 6, '#9ac9c0');
        k.box(-1.45, .06, -4.6, 1.6, .38, 2.4, '#8a5f3e'); k.box(-1.45, .44, -4.6, 1.55, .2, 2.35, '#e8e2d2'); k.box(-1.45, .6, -4.1, 1.58, .08, 1.4, '#4a78a8'); k.box(-1.45, .64, -5.45, 1, .16, .5, '#f7f3ea'); k.wall(-1.45, -4.6, 1.6, 2.4, .7);
        k.box(1.4, .75, -5.3, 1.7, .06, 1, '#a87447'); for (const s of [-.75, .75]) k.box(1.4 + s, .06, -5.3, .07, .7, .9, '#7a5433'); k.wall(1.4, -5.3, 1.7, 1, 1); k.box(1.1, .95, -5.55, .85, .52, .05, '#1b1d22'); k.box(1.1, .98, -5.52, .78, .44, .03, '#7cd0ff', { lit: 1 }); k.box(1.95, .95, -5.6, .55, .38, .04, '#7cf0b0', { lit: 1 }); k.box(1.1, .82, -5.15, .7, .03, .24, '#2b2e35'); k.box(1.1, .06, -4.3, .5, .5, .5, '#2f3540'); k.box(1.1, .55, -4.08, .5, .6, .08, '#2f3540'); k.halo(1.1, 1.2, -5.3, 1.6, '#7cd0ff');
        k.sign('27\nTHÁNG CHẠP', -.1, 1.95, -5.93, .7, .8, { bg: '#ffffff', fg: '#c8161d', res: 130 }); k.box(1.9, .06, -2.6, .7, 1.9, 1, '#c9a26a'); k.wall(1.9, -2.6, .8, 1, 2); P.pot(k, -1.9, -1, 'mai', .8, .06); k.box(.3, .06, -2.6, .55, .7, .4, '#3f5a52'); k.box(.3, .7, -2.6, .5, .12, .36, '#7a8b5c'); k.box(0, 3.1, -3, 1.4, .06, .14, '#fff5d8', { lit: 1 }); k.halo(0, 2.9, -3, 4, '#ffe0a0', true); k.pool(0, -3, 4, '#ffcf80', .1); });
    });
    k.at(52.5, 0, -88.3, .95, () => k.soft(airblade)); k.wall(52.5, -88.3, 1.9, 1.4, 1.2);
    // vệt nhớt, bảng báo hư, hộp đồ nghề
    k.add('tube', 52.2, .012, -87.9, .6, .004, .4, '#4a423c'); k.cyl(52, 0, -89.35, .03, 1.5, '#7a5a3c'); k.sign('XE HƯ', 52, 1.62, -89.31, .8, .34, { bg: '#ffffff', fg: '#c8161d', res: 110 }); k.box(51.3, 0, -87.7, .36, .18, .2, '#b7262b'); k.box(51.3, .18, -87.7, .2, .03, .03, '#3a3d42');
    P.table(k, r, 67, -82); still(k, 67.7, -82, -1.57, extra(r), .34); k.add('tube', 74.7, 3, -79.2, .2, 6, .2, '#777'); cay(k, r, 71.4, -80, 7.5); P.pot(k, 64.2, -89.6, 'mai', 1.7); P.pot(k, 53.7, -89.6, 'mai', 1.7); P.pot(k, 49, -78, 'quat', 1.3); for (let i = 0; i < 6; i++) P.pot(k, 46, -80 - i * 1.4, i % 2 ? 'cuc' : 'cucdo'); k.halo(60, 4.6, -90.2, 6, '#ffbf70', true); k.pool(60, -87, 7, '#ffa856');
    k.wire([58.1, 7, -62], [55, 6.4, -90], .9, 8, .6, r);

    // ---- bến xe Miền Tây
    k.box(-4, -.2, 52, 82, .24, 82, '#9b958b'); for (let i = 0; i < 10; i++) k.box(-44 + i * 9, .045, 24, .06, .003, 18, '#837d73');
    for (const [a, b] of [[-45, -13], [5, 24], [34, 37]]) { k.box((a + b) / 2, 0, 15.4, b - a, .9, .4, '#d8c39a'); for (let x = a + .3; x < b; x += .6) k.box(x, .9, 15.4, .06, 1.1, .06, '#2f6fa0'); k.box((a + b) / 2, 1.95, 15.4, b - a, .08, .1, '#2f6fa0'); k.wall((a + b) / 2, 15.4, b - a, .5, 2); }
    k.at(-4, 0, 15.4, 0, () => gateTwo(k, r)); k.at(29, 0, 15.4, 0, () => gateOne(k));
    // nhà ga
    k.at(-4, 0, 37, 0, () => ticketHall(k, r));
    // sân trước
    P.crowd(k, r, -32, 26, 20, 28, 20); P.parked(k, r, 12, 18.6, 0, 9); P.parked(k, r, -42, 18.6, 0, 8);
    xeNuocMia(k, r, -20, 24, .25); P.umbrella(k, -23.2, 26, '#2f8f5a'); for (const s of [[-23.2, 26], [-18, 27]]) P.table(k, r, s[0], s[1]); xeCom(k, r, 16, 29, -.3);
    for (const x of [-34, 24]) P.lamp(k, x, 17, 0, 8);
    // sân đậu xe khách
    const RT = ['CÀ MAU', 'BẠC LIÊU', 'CẦN THƠ', 'MỸ THO', 'CÀ MAU', 'LONG AN'];
    for (let i = 0; i < 7; i++) { const x = -38 + i * 11; k.at(x, 0, 71, Math.PI, () => { if (i === 3) return; coach(k, i % 6 === 1 ? 'futa' : RT[i % 6] === 'LONG AN' ? 'hao' : 'tuanhung', 0, RT[i % 6]); k.wall(0, 0, 2.6, 11.4, 3.6); }); k.box(x + 5.5, 0, 61, .3, 4.4, .3, '#8a949b'); k.box(x + 5.5, .001, 71, .14, .05, 13, '#efece2'); P.crowd(k, r, x + 2, x + 8, 58, 63, 4); }
    k.add('box', -4, 4.6, 61, 82, .16, 6.5, '#3b8cc2', { rx: -.07 }); for (let i = 0; i < 6; i++) { k.halo(-38 + i * 14, 4.2, 61, 6, '#ffe0b0', true); k.pool(-38 + i * 14, 62, 7, '#ffbf78'); }
    k.box(-45, 0, 54, .3, 3, 78, '#d8c39a'); k.wall(-45, 54, .5, 78, 3); k.box(37, 0, 54, .3, 3, 78, '#d8c39a'); k.wall(37, 54, .5, 78, 3); k.box(-4, 0, 92, 82, 3, .3, '#d8c39a');

    // ---- ngã tư và cổng chỉ đường ra Quốc lộ 1
    k.at(-124, 0, 0, 0, () => { for (const s of [-10.8, 10.8]) k.cyl(0, 0, s, .22, 8.8, '#8f979d'); k.box(0, 8.2, 0, .4, .5, 22, '#8f979d'); k.box(-.05, 5.4, -5.2, .16, 2.8, 9.4, '#0f6b45'); k.sign('↑ QUỐC LỘ 1\nLONG AN · TIỀN GIANG · CẦN THƠ', .06, 6.8, -5.2, 9.2, 2.6, { ry: Math.PI / 2, bg: '#0f6b45', fg: '#ffffff', weight: 700 }); k.sign('↑ TRUNG TÂM\nBẾN XE MIỀN TÂY', -.16, 6.8, 5.2, 9.2, 2.6, { ry: -Math.PI / 2, bg: '#1f5fa8', fg: '#ffffff', weight: 700 }); k.box(-.05, 5.4, 5.2, .16, 2.8, 9.4, '#1f5fa8'); k.sign('THƯỢNG LỘ BÌNH AN\nCHÚC MỪNG NĂM MỚI', .06, 6.8, 5.2, 9.2, 2.6, { ry: Math.PI / 2, bg: '#1f5fa8', fg: '#ffffff', weight: 700 }); });
    for (const [x, zz, a] of [[-132.6, -10.6, Math.PI / 2], [-151.4, 10.6, -Math.PI / 2]]) { k.cyl(x, 0, zz, .09, 5.2, '#4a5258'); k.box(x, 3.9, zz, .4, 1.2, .4, '#222'); ['#ff3b2a', '#ffc52e', '#39d06a'].forEach((c, i) => k.add('ball', x + (a > 0 ? .2 : -.2), 4.9 - i * .36, zz, .12, .26, .26, c, { lit: 1 })); }
    k.at(-168, .16, -11.75, Math.PI / 2 - .3, () => P.milestone(k, 'Km 1947', 'TP.CÀ MAU', '300 Km'));
    for (let x = -225; x < -152; x += 14) { cay(k, r, x, -12.4, 8); cay(k, r, x + 6, 12.4, 8); P.lamp(k, x + 3, -11.6, 0); }
    P.poles(k, r, -228, -152, -14.1, 19);

    // ---- nhà phía sau và phố xa
    const free = (x, zz) => !(x > 38 && x < 84 && zz < 0 && zz > -104) && !(x > -52 && x < 44 && zz > 0 && zz < 99) && Math.abs(x + 142) > 15;
    for (let x = -235; x < 235; x += 13) for (let q = 37; q < 150; q += 14) for (const s of [-1, 1]) if (x < 204 && free(x, s * q) && r() > .12) P.block(k, r, x + R(-1, 1), s * q, R(8, 12), R(9, 12), R(5, 14) + q * .05 + (r() > .93 ? 16 : 0));
    for (let i = 0; i < 90; i++) { const a = r() * 6.28, q = R(260, 460), x = Math.cos(a) * q, zz = Math.sin(a) * q; if (Math.abs(zz) > 24 && !(x > 195 && Math.abs(zz) < 250)) P.block(k, r, x, zz, R(14, 26), R(14, 26), R(12, 46), P.pick(r, ['#b7b3b0', '#a9adb5', '#c4b7a6', '#9fa9b5'])); }
    trungTam(k, r);
  },
  far(k) { // Landmark 81 và Bitexco: chạy xe tới được, nhìn thấy từ đường lớn
    k.at(LM[0], 0, LM[1], LM[2], () => B.landmark81(k, { bare: 1 })); k.at(BT[0], 0, BT[1], BT[2], () => B.bitexco(k, { bare: 1 }));
  },
};
