// Quầy bán hủ tiếu: bàn inox, tủ kính, hai nồi nhôm, thau thịt, rổ nui màu và bà bán hàng. Mặt khách nhìn vào là +z.
import { still } from './people.js';
import { rng } from './kit.js';
const TAU = Math.PI * 2, AL = '#c3c8cb', AL2 = '#dde1e3', IN = '#aeb5ba', T = .82;
// khối tròn xoay: S là các điểm [bán kính, cao, màu], đi từ đáy ngoài lên miệng rồi vòng vào trong
const lathe = (k, x, y, z, S, n = 22) => k.loft(S.length - 1, j => Array.from({ length: n }, (_, i) => { const a = -i * TAU / n; return [x + Math.cos(a) * S[j][0], y + S[j][1], z + Math.sin(a) * S[j][0]]; }), j => S[j][2]);
const bowl = (k, x, y, z, r, h, c, food, fill = .6, inn = c) => lathe(k, x, y, z, [[r * .55, 0], [r * .82, h * .45, c], [r * .97, h * .95, c], [r * 1.04, h, AL2], [r * .95, h * .97, AL2], [r * (.6 + .33 * fill), h * fill, inn], [0, h * fill + .012, food]]);
const spread = (r, R) => { const a = r() * TAU, d = Math.sqrt(r()) * R; return [Math.cos(a) * d, Math.sin(a) * d, d / R]; };

function pot(k, x, z, r, h, lid) {
  lathe(k, x, T, z, [[r * .94, 0], [r, .03, IN], [r, h * .5, AL], [r, h * .94, AL], [r * 1.05, h * .95, AL2], [r * 1.05, h, AL2], [r * .95, h, AL2], [r * .95, h * .84, '#8f969b'], ...(lid ? [] : [[0, h * .84, '#c98f4a']])], 26);
  for (const s of [-1, 1]) { k.add('ring', x + s * (r + .03), T + h * .74, z, .17, .13, .16, AL2, { rx: Math.PI / 2 }); for (const q of [-.06, .06]) k.box(x + s * r, T + h * .69, z + q, .03, .08, .035, IN); }
  if (lid) { lathe(k, x, T + h, z, [[r * 1.07, -.01], [r * 1.07, .02, AL2], [r * .98, .035, AL], [r * .72, .055, AL2], [r * .68, .05, IN], [r * .3, .075, AL], [0, .08, AL]], 26); k.add('ring', x, T + h + .115, z, .11, .11, .16, IN); }
}

function seller(k, x, z) { // bà bán hủ tiếu: áo bộ hoa hồng đỏ, tóc búi, đưa ngón cái, tay kia cầm bịch đồ ăn
  const o = { fem: true, shirt: '#e2d3b0', pants: '#e2d3b0', hem: '#e2d3b0', skin: '#cf9a72', hair: '#3a3634', style: 'bun', shortSleeve: true, thumb: 1 }, r = rng(5);
  still(k, x, z, 0, o);
  k.soft(() => k.at(x, 0, z, 0, () => {
    for (let i = 0; i < 26; i++) { const a = i * 2.4, y = .8 + (i * .4142 % 1) * .4, ry = Math.atan2(Math.cos(a) * .3, Math.sin(a) * .42), f = .5 - (y - .77) / .5 * .13, X = Math.cos(a) * .425 * f, Z = Math.sin(a) * .305 * f; k.add('ball', X, y, Z, .1, .09, .03, i % 4 === 3 ? '#8a7a3c' : '#c3202a', { ry }); k.add('ball', X * 1.03, y, Z * 1.04, .045, .04, .03, i % 4 === 3 ? '#b7a559' : '#e8574f', { ry }); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.add('ball', s * .1 + (i % 2 ? .05 : -.05), .68 - i * .12, .075, .06, .06, .04, '#c3202a');
    for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; k.add('ball', Math.cos(a) * .085, 1.315 - Math.sin(a) * .035, Math.sin(a) * .12, .02, .02, .02, '#f4efe2'); }
    k.add('ball', .235, .6, .03, .15, .2, .11, '#e9eef0'); k.add('cone', .235, .7, .03, .07, .1, .07, '#dfe6e9');
  }));
}

export function quayHuTieu(k) {
  k.box(0, 3.3, 1.1, .9, .06, .14, '#fff3d8', { lit: 1 }); for (const s of [-.4, .4]) k.box(s, 3.3, 1.1, .015, 1.35, .015, '#444'); k.halo(0, 3.2, 1.3, 3, '#ffd9a0', true); k.pool(0, 1.2, 3, '#ffc070'); // đèn treo trước quầy
  const r = rng(21), R = (a, b) => a + r() * (b - a);
  k.wall(0, 0, 3.9, 1.35, 1.2);
  k.soft(() => {
    // bàn inox, chân, kệ dưới
    k.box(0, T - .05, 0, 3.9, .05, 1.35, AL); k.box(0, T - .11, .65, 3.86, .08, .03, IN); for (const x of [-1.86, 0, 1.86]) for (const z of [-.6, .6]) k.box(x, 0, z, .06, T - .05, .06, IN); k.box(0, .22, 0, 3.8, .03, 1.2, IN);
    k.cyl(-1.2, .25, .1, .24, .42, '#c8302b'); k.cyl(-.55, .25, .15, .26, .34, '#2f6fb0'); k.cyl(.9, .25, .1, .2, .5, '#6f767c'); k.box(1.45, .25, .1, .5, .3, .5, '#c9a36a');
    // tủ kính bên trái: khung inox, ba tầng để đồ ăn, bảng tên dưới chân
    k.at(-1.36, T, -.3, 0, () => {
      for (const x of [-.52, .52]) for (const z of [-.3, .3]) k.box(x, 0, z, .04, 1.32, .04, AL2);
      for (const y of [0, .3, .64, .98]) { k.box(0, y, 0, 1.04, .02, .6, '#d5dfe2'); k.box(0, y - .01, .3, 1.08, .04, .03, AL2); } k.box(0, 1.3, 0, 1.12, .05, .68, AL2); k.box(0, .32, -.29, 1.02, .98, .015, '#bfdbe2'); k.box(0, 1.27, .1, .9, .02, .06, '#fff3d8', { lit: 1 });
      for (let i = 0; i < 9; i++) k.add('ring', -.4 + i % 5 * .2, 1.03 + (i > 4) * .07, i % 2 * .1, .19, .17, .24, i % 3 ? '#f0d684' : '#e6c25e', { rx: Math.PI / 2, rz: i });
      bowl(k, -.3, .66, .06, .19, .13, '#5f9a57', '#f3ecd6', .9); bowl(k, .13, .66, .06, .19, .13, '#5f9a57', '#e8b84a', .9); for (let i = 0; i < 5; i++) k.cyl(.41, .66 + i * .025, .05, .1, .018, '#f5f3ec');
      for (let i = 0; i < 14; i++) k.add('ico', -.4 + i % 7 * .13, .36 + (i > 6) * .06, i % 2 * .12, .15, .1, .15, ['#a8775a', '#c99a7c', '#8d5b44'][i % 3]);
      k.box(-.3, 1.35, 0, .34, .16, .26, '#d8344a'); k.box(-.28, 1.51, 0, .26, .13, .22, '#e86f8a'); k.box(.2, 1.35, 0, .4, .1, .3, '#f3efe6');
      k.box(0, .02, .3, 1.02, .26, .02, '#ffd640'); k.box(0, 1.33, .32, 1.12, .26, .02, '#ffd640'); k.sign('HỦ TIẾU MỸ THO', 0, 1.46, .335, 1.1, .24, { bg: '#ffd640', fg: '#c2161c', res: 220, weight: 800 });
    });
    // hai nồi nhôm: nồi nước lèo mở nắp có vá, nồi đậy vung
    pot(k, -.02, -.22, .36, .42); for (let i = 0; i < 16; i++) { const [a, b] = spread(r, .29); k.add('ico', -.02 + a, T + .355, -.22 + b, R(.05, .1), .03, R(.05, .09), ['#efe0bf', '#6fa04a', '#d9b487', '#f3ead2'][i % 4]); }
    k.beam([-.1, T + .34, -.2], [-.3, T + .76, -.36], .025, .025, AL2); k.beam([-.27, T + .7, -.337], [-.35, T + .86, -.4], .04, .04, '#8a4a26'); k.emit('hoi', -.12, T + .5, -.22);
    pot(k, 1.1, -.2, .36, .32, 1);
    // chồng tô, chén
    for (const [x, z, n, q] of [[-.63, -.42, 6, .15], [-.62, -.06, 5, .12]]) for (let i = 0; i < n; i++) bowl(k, x, T + i * .045, z, q, .09, '#f4f2ec', '#e6e3da', .55);
    // thau thịt
    bowl(k, -1.42, T, .33, .33, .17, AL, '#b98a6c', .7, IN); for (let i = 0; i < 30; i++) { const d = Math.sqrt((i + .5) / 30), a = Math.cos(i * 2.4) * d * .26, b = Math.sin(i * 2.4) * d * .26; k.add('ico', -1.42 + a, T + .15 + (1 - d) * .15, .33 + b, R(.11, .19), R(.07, .12), R(.1, .16), ['#c99a80', '#b27d62', '#dcb79c', '#a56c52'][i % 4], { ry: r() * 6, rz: R(-.5, .5) }); } for (let i = 0; i < 4; i++) k.beam([-1.55 + i * .1, T + .27, .28 + i % 2 * .12], [-1.48 + i * .1, T + .33, .36 + i % 2 * .1], .03, .03, '#f0e4cf');
    // thau hủ tiếu trắng, kẹp gắp, vợt trụng cán gỗ
    bowl(k, -.62, T, .38, .3, .14, AL, '#efece2', .75, IN); for (let i = 0; i < 16; i++) { const [a, b, d] = spread(r, .19); k.add('ring', -.62 + a, T + .115 + (1 - d) * .06, .38 + b, R(.1, .19), R(.1, .17), .1, i % 3 ? '#f8f6ee' : '#e9e5d8', { rx: Math.PI / 2 + R(-.3, .3), rz: r() * 6 }); }
    k.beam([-.5, T + .27, .34], [.2, T + .62, .06], .04, .04, '#9a5a2c'); k.beam([-.5, T + .27, .34], [-.4, T + .32, .3], .05, .05, '#d8b04a'); lathe(k, -.59, T + .1, .37, [[.02, 0], [.07, .05, '#c9a13c'], [.115, .19, '#e0bb55'], [.125, .2, '#b98a2c'], [.105, .19, '#b98a2c'], [.05, .08, '#a67c28'], [0, .06, '#a67c28']], 14);
    for (const s of [-1, 1]) k.beam([-.93, T + .17, .52 + s * .02], [-.45, T + .19, .6 + s * .035], .012, .025, AL2);
    // rổ nui nhiều màu, lỗ rổ quanh thành
    bowl(k, .22, T, .36, .35, .19, AL, '#efd98a', .82, IN); for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) { const a = (i + j / 2) * TAU / 24, q = .35 * (.89 + j * .06); k.box(.22 + Math.cos(a) * q, T + .1 + j * .04, .36 + Math.sin(a) * q, .014, .014, .014, '#5d6468'); }
    for (let i = 0; i < 170; i++) { const [a, b, d] = spread(r, .3); k.add('box', .22 + a, T + .165 + (1 - d * d) * .075, .36 + b, .062, .022, .034, ['#f5ecd2', '#f3cf4e', '#d95c9c', '#a9cf5a', '#f7e08a', '#f5ecd2'][i % 6], { ry: r() * 6, rz: R(-.5, .5), rx: R(-.4, .4) }); }
    // kéo, khăn, hũ tăm, hộp khăn giấy
    for (const s of [-1, 1]) { k.add('ring', -.24 + s * .045, T + .02, .6, .09, .075, .09, '#6b3a2a', { rx: Math.PI / 2 }); k.beam([-.24 + s * .03, T + .02, .57], [-.24 - s * .012, T + .025, .38], .012, .022, IN); } for (let i = 0; i < 5; i++) k.add('ico', -1.0 + i % 3 * .06, T + .02, .57 + (i > 2) * .04, .14, .06, .1, '#4a4f55', { ry: i });
    k.cyl(.68, T, .57, .04, .1, '#e8d2a4'); k.cyl(.68, T + .1, .57, .043, .035, '#3f86c8');
    lathe(k, .92, T, .5, [[.12, 0], [.125, .02, '#5aa7d8'], [.125, .22, '#6db6e3'], [.105, .25, '#8ac8ee'], [.03, .25, '#8ac8ee'], [0, .24, '#fff']], 18); k.add('cone', .92, T + .29, .5, .08, .1, .06, '#ffffff', { rz: .3 });
    // ống đũa, muỗng, tương và nước mắm
    k.box(1.26, T, .44, .34, .13, .22, '#4a2c1e'); for (let i = 0; i < 18; i++) { const x = 1.17 + (i % 6 - 2.5) * .022, z = .44 + ((i / 6 | 0) - 1) * .045; k.beam([x, T + .05, z], [x + R(-.05, .05), T + R(.38, .44), z + R(-.04, .04)], .013, .013, i % 5 ? '#1f1d1e' : '#7a3a22'); } for (let i = 0; i < 6; i++) { const x = 1.33 + i % 3 * .03, z = .4 + (i > 2) * .07; k.beam([x, T + .08, z], [x + .02, T + .25, z], .01, .015, AL2); k.add('ball', x + .02, T + .27, z, .05, .07, .02, AL2); }
    for (const [x, z, c, l, h, cap] of [[1.56, .42, '#2a1512', '#f3c531', .25, '#c8202a'], [1.7, .5, '#a32018', '#f4f2ec', .23, '#3f8a45'], [1.72, .3, '#7a3d18', '#e8dcc0', .27, '#d8344a']]) { k.cyl(x, T, z, .055, h * .68, c); k.cyl(x, T + .04, z, .057, h * .4, l); k.add('taper', x, T + h * .78, z, .1, h * .22, .1, c); k.cyl(x, T + h * .88, z, .026, .05, cap); }
    lathe(k, 1.5, T, .22, [[.06, 0], [.075, .09, '#e7eef0'], [.065, .09, '#e7eef0'], [.06, .07, '#b3261a'], [0, .075, '#b3261a']], 14); lathe(k, 1.62, T, .05, [[.06, 0], [.075, .09, '#e7eef0'], [.065, .09, '#e7eef0'], [.06, .07, '#7fae4a'], [0, .075, '#7fae4a']], 14);
    // cây tre chống dù phía trước, rổ đỏ trên ghế xanh, thau rau sống bên hông
    k.add('tube', -.78, 1.5, -.7, .055, 3, .055, '#8a4f2c'); for (const y of [.9, 1.5, 2.1, 2.7]) k.add('tube', -.78, y, -.7, .065, .03, .065, '#6d3b1f');
    k.at(1.25, 0, -1.05, 0, () => { for (const a of [-.14, .14]) for (const b of [-.14, .14]) k.box(a, 0, b, .05, .46, .05, '#2f6fc4'); k.box(0, .44, 0, .38, .05, .38, '#3b80d8'); lathe(k, 0, .49, 0, [[.17, 0], [.25, .42, '#d8232c'], [.28, .46, '#ef3b42'], [.24, .46, '#ef3b42'], [.2, .2, '#a5161d'], [0, .2, '#a5161d']], 18); for (let i = 0; i < 18; i++) { const a = i * TAU / 18; k.beam([Math.cos(a) * .205, .55, Math.sin(a) * .205], [Math.cos(a) * .25, .87, Math.sin(a) * .25], .012, .02, '#8f1219'); } });
    k.at(-2.25, 0, .2, 0, () => { lathe(k, 0, 0, 0, [[.2, 0], [.25, .5, '#d2222b'], [.22, .5, '#d2222b'], [0, .4, '#8f1219']], 18); bowl(k, 0, .5, 0, .32, .16, AL, '#7db04a', .8, IN); for (let i = 0; i < 26; i++) { const [a, b, d] = spread(r, .26); k.add('ico', a, .65 + (1 - d) * .08, b, R(.1, .17), .035, R(.08, .13), ['#8fc75a', '#5f9e3a', '#c5e08a', '#eef3d8'][i % 4], { ry: r() * 6, rz: R(-.6, .6) }); } }); k.wall(-2.25, .2, .6, .6, .8);
  });
  k.box(.54, 0, -.98, .8, .16, .5, '#8a5a35'); k.at(0, .16, 0, 0, () => seller(k, .54, -.92)); // đứng trên bục gỗ
}
