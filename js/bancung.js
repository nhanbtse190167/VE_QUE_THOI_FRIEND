// Bàn cúng giao thừa: bàn xếp xanh, gà luộc, mâm ngũ quả, bánh ú, dĩa cam, lư hương, đèn cầy, xấp giấy vàng. Mặt trước quay về +z
const TAU = Math.PI * 2;
export function altar(k, r) {
  const R = (a, b) => a + r() * (b - a), T = .8, BL = '#1f6fc4', dish = (x, z, w, d, c = '#f1f3f5', h = .035) => { k.add('tube', x, T + .012, z, w * .7, .024, d * .7, c); k.add('taper', x, T + .012 + h / 2, z, w, h, d, c, { rx: Math.PI }); };
  // bàn xếp mặt xanh, viền nhôm, chân chéo
  k.box(0, T - .05, 0, 2.5, .05, 1.2, BL); for (const s of [-1, 1]) { k.box(0, T - .07, s * .6, 2.54, .075, .03, '#174f92'); k.box(s * 1.26, T - .07, 0, .03, .075, 1.23, '#174f92'); for (const z of [-.48, .48]) k.beam([s * 1.05, 0, z], [s * .25, T - .06, z], .045, .045, '#2a63a8'); k.box(s * .85, .2, 0, .035, .035, .96, '#2a63a8'); }
  // mâm gà luộc
  const tray = (x, z, w, d, c) => { k.box(x, T, z, w, .015, d, c); for (const s of [-1, 1]) { k.box(x + s * w / 2, T, z, .02, .05, d + .02, c); k.box(x, T, z + s * d / 2, w, .05, .02, c); } };
  tray(-.72, .24, .82, .58, '#c3c8ce');
  const hen = (x, z, ry, c, c2) => k.at(x, T + .015, z, ry, () => { k.add('ball', 0, .12, 0, .4, .24, .27, c); k.add('ball', .1, .155, 0, .25, .2, .23, c2); for (const s of [-1, 1]) { k.add('ball', -.09, .1, s * .12, .2, .15, .12, c2); k.add('tube', -.2, .1, s * .115, .045, .17, .045, c, { rz: 1.35 }); k.add('ball', -.285, .115, s * .115, .06, .05, .05, '#cf9a3e'); k.add('ball', .07, .16, s * .135, .22, .08, .06, c, { rz: .25 }); }
    k.add('tube', .215, .21, 0, .075, .17, .075, c2, { rz: -.55 }); k.add('ball', .265, .3, 0, .1, .095, .085, c2); k.add('cone', .335, .295, 0, .035, .07, .035, '#d98a1f', { rz: -1.57 }); for (let i = 0; i < 3; i++) k.add('ball', .235 + i * .03, .352 - i * .004, 0, .035, .045, .02, '#d0241c'); for (const s of [-1, 1]) k.add('ball', .285, .31, s * .04, .014, .016, .01, '#1a1210'); });
  hen(-.86, .3, .25, '#dda54a', '#edbf68'); hen(-.6, .16, .6, '#d29a44', '#e6b45c');
  // dĩa cam, quýt phía trước
  const fruit = (x, y, z, s, c, leaf) => { k.add('ball', x, y, z, s, s * .93, s, c); if (leaf) k.add('ball', x + .02, y + s * .48, z, .06, .012, .03, '#3f7f35', { rz: .3 }); };
  dish(-.02, .36, .44, .44); const OC = ['#b9c832', '#a7bf2e', '#d5cf35']; for (let i = 0; i < 5; i++) fruit(-.02 + Math.cos(i * TAU / 5) * .105, T + .1, .36 + Math.sin(i * TAU / 5) * .105, .145, OC[i % 3]); fruit(-.02, T + .2, .36, .15, '#c9d136', 1);
  // dĩa bánh ú gói lá, buộc dây
  dish(-.95, -.3, .42, .42); for (let i = 0; i < 7; i++) { const a = i * TAU / 6, q = i === 6 ? 0 : .11, x = -.95 + Math.cos(a) * q, z = -.3 + Math.sin(a) * q, y = T + (i === 6 ? .17 : .09); k.add('cone', x, y, z, .16, .16, .16, i % 3 ? '#4d5f2a' : '#5b3a26', { ry: a, rx: R(-.2, .2) }); k.add('tube', x, y - .015, z, .108, .012, .108, '#d9c48a'); }
  // mâm ngũ quả: khóm, thanh long, xoài, cam xanh, mãng cầu, chuối
  dish(-.22, -.24, .86, .6, '#c3c8ce', .05); const y = T + .06;
  const khom = (x, y, z, ry, tilt) => { const c = Math.cos(tilt), s = Math.sin(tilt); k.at(x, y, z, ry, () => { k.add('ball', 0, 0, 0, .36, .22, .22, '#c2852b', { rz: tilt }); for (let i = 0; i < 40; i++) { const u = (i % 8 - 3.5) / 4.2, a = (i / 8 | 0) * TAU / 5 + (i % 2) * .6, q = .108 * Math.sqrt(1 - u * u * .85), px = u * .17, py = Math.cos(a) * q; k.add('ico', px * c - py * s, px * s + py * c, Math.sin(a) * q, .036, .036, .036, i % 3 ? '#a8702a' : '#7f8a35'); }
    for (let i = 0; i < 14; i++) { const a = i * 2.4, w = .15 + (i % 5) * .11, h = .3 - (i % 5) * .025, dx = -Math.cos(w), dy = Math.sin(w) * Math.cos(a), dz = Math.sin(w) * Math.sin(a), X = -.17 + dx * h * .5, Y = dy * h * .5; k.beam([-.16 * c, -.16 * s, 0], [(-.17 + dx * h) * c - dy * h * s, (-.17 + dx * h) * s + dy * h * c, dz * h], .012, .035, i % 2 ? '#5f8f4a' : '#86ab6a'); } }); };
  khom(-.2, y + .1, -.1, 0, -.12); khom(-.32, y + .13, -.36, -.25, -.25);
  const long = (x, Y, z, s, rz) => { k.add('ball', x, Y, z, s, s * .84, s * .84, '#d81e5b', { rz }); for (let i = 0; i < 11; i++) { const a = i * 2.4, u = (i / 10 - .5) * 1.5, q = Math.sqrt(1 - u * u) * s * .42, c = Math.cos(rz), n = Math.sin(rz), px = u * s * .5, py = Math.cos(a) * q; k.add('cone', x + px * c - py * n, Y + px * n + py * c, z + Math.sin(a) * q, .035, .1, .02, i % 2 ? '#8fb23c' : '#e0476f', { rz: rz - .7, rx: a * .3 }); } for (let i = 0; i < 4; i++) k.add('cone', x + Math.cos(rz) * s * .55, Y + Math.sin(rz) * s * .55, z + (i - 1.5) * .02, .03, .13, .02, '#7fae3a', { rz: rz - 1.57 + (i - 1.5) * .3 }); };
  long(-.02, y + .24, -.16, .2, .35); long(-.14, y + .29, -.33, .19, .7); long(.04, y + .27, -.36, .18, .1);
  [[.1, .07, -.08, .15, '#5f9a35'], [.13, .07, -.24, .15, '#79a93a'], [.1, .07, -.4, .15, '#4f8f35'], [.03, .17, -.06, .12, '#f0902a'], [.14, .18, -.3, .13, '#6fa23a'], [-.03, .06, .0, .12, '#ef8a22'], [-.48, .07, -.2, .14, '#e8b52e'], [-.5, .07, -.36, .13, '#6fa23a'], [.17, .16, -.15, .12, '#c0262c']].forEach(([x, h, z, s, c], i) => fruit(x, y + h, z, s, c, i % 2));
  for (let i = 0; i < 6; i++) k.add('ball', .02 + i * .035, y + .1 + (i % 2) * .015, -.5, .05, .06, .24, i % 2 ? '#f0cf3a' : '#e6bf2c', { rx: -.3 }); for (let i = 0; i < 6; i++) k.add('ico', -.36 + Math.cos(i * 2.4) * .09, y + .29 + (i % 3) * .03, -.24 + Math.sin(i * 2.4) * .08, .085, .06, .085, i % 3 ? '#ffd42e' : i ? '#f7f4ea' : '#e8322a');
  // khay chung trà đỏ
  tray(.36, .2, .22, .46, '#c81e22'); for (let i = 0; i < 6; i++) { const x = .31 + (i % 2) * .1, z = .06 + (i / 2 | 0) * .14; k.add('taper', x, T + .045, z, .075, .06, .075, '#e02a26', { rx: Math.PI }); k.add('tube', x, T + .077, z, .062, .006, .062, '#b98a3a'); }
  // chai rượu
  k.cyl(.5, T, -.4, .05, .24, '#3a2418'); k.add('dome', .5, T + .24, -.4, .1, .07, .1, '#3a2418'); k.cyl(.5, T + .26, -.4, .019, .12, '#3a2418'); k.cyl(.5, T + .37, -.4, .022, .03, '#d9b24a'); k.cyl(.5, T + .07, -.4, .0515, .1, '#f0e2b8');
  // lư hương: chân đỏ, bụng vàng, giấy hồng, nhang cháy đỏ đầu
  const IX = .64, IZ = -.02; k.cyl(IX, T, IZ, .09, .03, '#a51a1c'); k.add('ball', IX, T + .08, IZ, .24, .13, .24, '#b71d1f'); k.add('tube', IX, T + .14, IZ, .235, .04, .235, '#c99a35'); k.add('taper', IX, T + .19, IZ, .25, .09, .25, '#b71d1f', { rx: Math.PI }); k.add('tube', IX, T + .238, IZ, .23, .01, .23, '#d8c7a0');
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9; k.box(IX + Math.sin(a) * .1, T + .2, IZ + Math.cos(a) * .1, .07, .16 + (i % 3) * .035, .008, i % 2 ? '#e58fc6' : '#d973b4', { ry: a, rx: .12 }); }
  for (let i = 0; i < 15; i++) { const a = i * 2.4, q = .02 + (i % 5) * .012, h = R(.3, .42), x = IX + Math.cos(a) * q, z = IZ + Math.sin(a) * q, x1 = IX + Math.cos(a) * q * 2.6, z1 = IZ + Math.sin(a) * q * 2.6; k.beam([x, T + .22, z], [x1, T + .22 + h, z1], .008, .008, i % 3 ? '#b5653a' : '#c8202a'); k.add('ball', x1, T + .222 + h, z1, .016, .02, .016, '#ff6a24', { lit: 1 }); }
  k.emit('nhang', IX, T + .58, IZ);
  // hai cây đèn cầy đỏ trên chân đế
  for (const z of [.3, -.36]) { const x = .74; k.box(x, T, z, .17, .03, .17, '#8f1719'); k.box(x, T + .03, z, .11, .03, .11, '#a51a1c'); k.cyl(x, T + .06, z, .018, .1, '#7d1416'); k.add('ball', x, T + .12, z, .06, .05, .06, '#a51a1c'); k.add('taper', x, T + .175, z, .15, .035, .15, '#a51a1c', { rx: Math.PI }); k.cyl(x, T + .19, z, .009, .14, '#e6cf96'); k.cyl(x, T + .3, z, .036, .32, '#d81f1c'); k.cyl(x, T + .34, z, .0375, .012, '#e8b53a'); k.cyl(x, T + .56, z, .0375, .012, '#e8b53a'); k.add('ball', x + .02, T + .6, z + .02, .03, .07, .03, '#e8332c'); k.cyl(x, T + .62, z, .005, .03, '#2a1a12');
    k.add('ball', x, T + .69, z, .062, .13, .062, '#ff9a2a', { lit: 1 }); k.add('cone', x, T + .78, z, .05, .16, .05, '#ffb63a', { lit: 1 }); k.add('ball', x, T + .68, z, .066, .08, .066, '#fff0b0', { lit: 1 }); k.halo(x, T + .72, z, .8, '#ff9a3a'); }
  // khay giấy vàng xếp lớp và tờ báo lót
  k.box(1.02, T, -.1, .38, .008, .8, '#ddd8ca', { ry: .06 }); k.box(1.02, T + .008, -.1, .3, .02, .62, '#f3f1ea'); for (const s of [-1, 1]) { k.add('box', 1.02 + s * .16, T + .05, -.1, .015, .1, .62, '#f3f1ea', { rz: -s * .3 }); k.add('box', 1.02, T + .05, -.1 + s * .31, .3, .1, .015, s > 0 ? '#e0452a' : '#f3f1ea', { rx: s * .3 }); }
  for (let i = 0; i < 13; i++) { const z = -.36 + i * .043; k.add('box', 1.02, T + .085, z, .27, .085, .016, i % 3 ? '#b8622c' : '#8d8a3c', { rx: -.45 }); k.add('box', 1.02, T + .118, z - .017, .17, .02, .018, '#e9b93c', { rx: -.45 }); }
  k.pool(.4, .3, 2.6, '#8a4a18', .07);
}
