// 'taxi' là taxi Mai Linh: khung Hyundai sơn xanh lá, hộp đèn TAXI, chữ hai bên cửa.
// Hai mẫu sedan trắng: 'merc' dáng Mercedes C-Class, 'hyundai' dáng Hyundai Sonata. Đầu xe quay về +z, dài khoảng 4,6 m.
const TAU = Math.PI * 2, GL = '#26323c', BK = '#101216', B2 = '#23262a', SV = '#d9dee2';
export function sedan(k, kind) {
  const M = kind === 'merc', X = kind === 'taxi', WH = X ? '#12a24a' : '#f1f3f5', PL = X ? '#f6c21c' : '#f7f7f4';
  k.soft(() => k.at(0, 0, 0, -Math.PI / 2, () => { // từ đây: x là chiều dài xe (mũi về +x), z dương là bên phải
    const both = fn => { for (const s of [-1, 1]) fn(s); }, WR = .335, WX = 1.4;
    // các lát cắt thân dưới: x, đáy, nửa bề rộng, cao gờ hông, cao mặt trên
    const S = [[-2.28, .34, .68, .62, .9], [-2.2, .25, .8, .66, .99], [-1.9, .21, .865, .68, 1.03], [-1, .19, .895, .69, 1.01], [0, .19, .9, .68, .98], [.95, .19, .89, .67, .97], [1.5, .2, .87, .64, .91], [1.95, .21, .81, .58, .82], [2.17, .22, .72, .53, .74], [2.28, .25, .6, .49, .66]];
    const W = x => { for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const a = S[i - 1], b = S[i], t = (x - a[0]) / (b[0] - a[0]); return a[2] + (b[2] - a[2]) * t; } return .6; };
    const sec = ([x, y0, w, ym, yt]) => { const h = [[w * .93, y0], [w, y0 + .1], [w, ym], [w * .965, yt - .07], [w * .82, yt - .005], [w * .4, yt + .022]]; return [...h.map(([z, y]) => [x, y, -z]), ...h.reverse().map(([z, y]) => [x, y, z])]; };
    const cap = r => { const y = (r[0][1] + r[5][1]) / 2; return r.map(p => [p[0], y, 0]); }, hull = (rs, c) => k.loft(rs.length - 1, j => rs[j], c);
    const F = S.slice(4).map(sec), B = S.slice(0, 5).reverse().map(s => sec(s).reverse()); hull([...F, cap(F.at(-1))], (j, i) => i === 11 ? BK : WH); hull([...B, cap(B.at(-1))], (j, i) => i === 11 ? BK : WH);
    // khoang kính: x, nửa bề rộng chân, cao nóc, nửa bề rộng nóc
    const G = M ? [[1, .74, .985, .66], [.28, .775, 1.35, .56], [-.1, .78, 1.42, .57], [-.62, .78, 1.43, .57], [-1.12, .77, 1.36, .56], [-1.86, .72, 1.06, .62]] : [[1.1, .74, .965, .66], [.3, .775, 1.36, .56], [-.1, .78, 1.44, .57], [-.62, .78, 1.45, .57], [-1.2, .77, 1.36, .55], [-2, .7, 1.05, .6]];
    const cab = ([x, wb, y, w]) => { const yb = Math.min(.95, y - .01), h = [[wb, yb], [w + .035, y - .035], [w - .05, y]]; return [...h.map(([z, v]) => [x, v, -z]), ...h.reverse().map(([z, v]) => [x, v, z])]; };
    hull(G.map(cab).reverse().map(r => r.slice()), (j, i) => i === 2 ? (j === 1 || j === 5 ? GL : !M && !X && (j === 4 || j === 3) ? BK : WH) : (i === 0 || i === 4) && j > 1 ? GL : WH);
    // viền kính mạ bạc, trụ giữa, khe cửa, tay nắm, gương
    both(s => { const at = (n, q) => { const g = G[n], yb = Math.min(.95, g[2] - .01), t = q; return [g[0], yb + (g[2] - .035 - yb) * t, s * (g[1] + (g[3] + .035 - g[1]) * t + .008)]; };
      for (let n = 0; n < 4; n++) k.beam(at(n, .99), at(n + 1, .99), .022, .018, M ? SV : WH); k.beam([.98, .985, s * .78], [-1.2, 1.0, s * .785], .022, .02, SV); k.beam(at(4, .99), [-1.55, 1.02, s * .765], .02, .018, SV);
      const mid = (x, t) => [x, .95 + .46 * t, s * (.79 - .175 * t)]; k.beam(mid(-.3, .02), mid(-.35, .88), .07, .025, BK); k.beam([-1.16, .98, s * .785], [-1.22, 1.18, s * .705], .035, .02, BK);
      for (const x of [.74, -.36, -1.2]) k.box(x, .3, s * (W(x) - .002), .01, .58, .012, '#6d7378'); k.beam([1.2, .72, s * (W(1.2) + .001)], [-1.7, .76, s * (W(-1.7) + .001)], .012, .012, '#c9cfd4'); k.beam([1, .25, s * .895], [-1, .25, s * .9], .03, .02, M ? SV : B2);
      for (const x of [-.16, -1.02]) k.box(x, .8, s * (W(x) - .005), .19, .035, .04, SV); k.beam([.74, .99, s * .77], [.72, 1.02, s * .92], .05, .04, BK); k.add('ball', .72, 1.06, s * .97, .16, .15, .24, WH); k.box(.645, 1.0, s * .97, .01, .11, .17, '#9fb4c0'); });
    // hốc bánh, lốp, mâm nhiều chấu
    both(s => { for (const x of [-WX, WX]) { const w = W(x), disc = (r, half, z, c, n) => k.poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i * TAU / n) * r, WR + Math.sin(i * TAU / n) * r]), half, c, { z: s * z });
      k.poly(Array.from({ length: 15 }, (_, i) => { const a = -.32 + (Math.PI + .64) * i / 14; return [x + Math.cos(a) * .395, WR + Math.sin(a) * .395]; }), .02, BK, { z: s * (w - .012) }); disc(WR, .1, w - .07, '#17181b', 22); disc(.245, .008, w + .03, SV, 18); disc(.225, .008, w + .034, M ? '#2a2d32' : X ? '#8f969c' : '#4a4f55', 18);
      for (let i = 0; i < 10; i++) { const a = M ? (i >> 1) * TAU / 5 + (i % 2 ? .17 : -.17) : i * TAU / 10, p = (r, e) => [x + Math.cos(a + e) * r, WR + Math.sin(a + e) * r, s * (w + .044)]; k.beam(p(.04, 0), p(.23, M ? (i % 2 ? .1 : -.1) : 0), .026, .012, M ? '#b9bfc5' : X ? '#dfe3e6' : '#c4c9ce'); } disc(.045, .012, w + .046, B2, 10); disc(.02, .006, w + .06, SV, 8); } });
    // tấm phẳng dán trên mặt trước, mặt sau và góc xe: trục ngang của tấm hướng sang phải khi nhìn từ ngoài vào
    const face = (x, z, nx, nz, fn) => k.at(x, 0, z, Math.atan2(nx, nz), fn), P = (pts, c, z = 0, o) => k.poly(pts, .008, c, { z, ...o }), bar = (a, b, w, z, c = SV) => k.beam([a[0], a[1], z], [b[0], b[1], z], w, .012, c);
    const oval = (y, a, b, c, z) => P(Array.from({ length: 20 }, (_, i) => [Math.cos(i * TAU / 20) * a, y + Math.sin(i * TAU / 20) * b]), c, z);
    const star = (y, r, z) => { oval(y, r * 1.12, r * 1.12, SV, z); oval(y, r * .95, r * .95, BK, z + .006); for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + i * TAU / 3, u = Math.cos(a), v = Math.sin(a), n = r * .15; P([[u * r, y + v * r], [v * n, y - u * n], [-v * n, y + u * n]], SV, z + .014); } };
    const aitch = (y, r, z) => { oval(y, r * 1.7, r * 1.1, SV, z); oval(y, r * 1.52, r * .92, BK, z + .006); z += .018; bar([-r * .55, y - r * .58], [-r * .22, y + r * .62], r * .28, z); bar([r * .22, y - r * .62], [r * .55, y + r * .58], r * .28, z); bar([-r * .36, y - r * .1], [r * .36, y + r * .12], r * .24, z); };
    face(2.284, 0, 1, 0, () => {
      if (M) { P([[-.42, .42], [.42, .42], [.46, .53], [.4, .65], [-.4, .65], [-.46, .53]], BK); bar([-.44, .575], [.44, .575], .03, .016); bar([-.45, .5], [.45, .5], .03, .016); star(.535, .1, .03); bar([-.41, .655], [.41, .655], .016, .012); P([[-.5, .255], [.5, .255], [.42, .35], [-.42, .35]], BK); bar([-.56, .245], [.56, .245], .02, .012, B2); }
      else { P([[-.27, .3], [.27, .3], [.5, .52], [.45, .655], [-.45, .655], [-.5, .52]], SV); P([[-.25, .325], [.25, .325], [.465, .525], [.425, .635], [-.425, .635], [-.465, .525]], BK, .012); for (let i = 0; i < 5; i++) { const y = .375 + i * .052, w = y < .52 ? .29 + (y - .325) * .9 : .44; bar([-w, y], [w, y], .014, .024); } aitch(.565, .075, .036); P([[-.5, .225], [.5, .225], [.44, .275], [-.44, .275]], BK); }
      k.box(0, M ? .335 : .3, .02, .4, .1, .012, PL); });
    both(s => { // góc trước: từ (2.28, .6) tới (1.95, .81)
      face(2.108, s * .7, .54, s * .84, () => { const d = s, q = pts => pts.map(([a, y]) => [-a * d * .86, y]); // a dương: về phía đuôi xe
        P(q([[-.17, .5], [-.17, .615], [.2, .735], [.25, .69], [.2, .6]]), BK, .042); if (M) { k.beam([.13 * d, .615, .058], [-.18 * d, .705, .058], .022, .016, '#fff6e0', { lit: 1 }); for (const a of [-.1, .0, .1]) k.box(-a * d, .555 + (a + .1) * .26, .05, .06, .05, .012, '#e9eef2', { lit: 1 }); P(q([[-.16, .27], [.18, .27], [.14, .4], [-.1, .37]]), BK, .008); }
        else { k.add('ball', .07 * d, .588, .05, .1, .1, .04, '#f4f6f8', { lit: 1 }); k.beam([-.02 * d, .575, .056], [-.07 * d, .665, .056], .035, .014, '#e9eef2', { lit: 1 }); P(q([[.13, .63], [.2, .715], [.235, .685], [.19, .615]]), '#ff9a2e', .052, { lit: 1 }); P(q([[-.12, .3], [.2, .4], [.2, .3]]), B2, .008); k.beam([.1 * d, .325, .04], [-.17 * d, .41, .04], .016, .012, SV); } }); });
    // mặt sau: đèn đỏ ôm góc, nẹp, biển số, chữ
    face(-2.284, 0, -1, 0, () => { bar([-.4, M ? .79 : .8], [.4, M ? .79 : .8], .025, .01); P([[-.55, .36], [.55, .36], [.5, .46], [-.5, .46]], B2); both(s => k.box(s * .42, .33, .01, .2, .05, .02, SV)); k.box(0, .57, .004, .46, .13, .012, PL); if (M) star(.86, .05, .02); else aitch(.875, .045, .02); both(s => P([[s * .4, .7], [s * .66, .68], [s * .67, .85], [s * .42, .82]], '#e0201a', .006, { lit: 1 })); });
    both(s => { face(-2.245, s * .75, -.83, s * .55, () => P([[-.075, .69], [.075, .69], [.075, .87], [-.075, .85]], '#e0201a', .02, { lit: 1 })); k.box(-2.02, .72, s * (W(-2.02) + .002), .26, .13, .012, '#e0201a', { lit: 1 }); });
    const T = { bg: 'none', fg: '#1a1c1f', res: 200 }; k.sign(X ? '50E-2027' : '51K-2027', 2.314, M ? .386 : .351, 0, .36, .085, { ...T, ry: Math.PI / 2 }); k.sign(X ? '50E-2027' : '51K-2027', -2.297, .635, 0, .4, .1, { ...T, ry: -Math.PI / 2 }); k.sign(M ? 'C 200' : X ? 'GRAND i10' : 'SONATA', -2.293, .745, M ? -.27 : -.25, .26, .07, { ...T, fg: '#6f767c', ry: -Math.PI / 2 });
    if (X) { // hộp đèn trên nóc, chữ trên cửa trước, mảng quảng cáo hồng ở cửa sau
      k.box(-.2, 1.435, 0, .2, .03, .56, '#0c7a36'); k.poly([[-.1, 1.465], [-.12, 1.6], [-.28, 1.6], [-.3, 1.465]], .27, '#f7dc3a', { lit: 1 }); k.box(-.2, 1.6, 0, .17, .025, .55, '#12a24a');
      for (const d of [-1, 1]) k.sign('TAXI', -.2 + d * .104, 1.533, 0, .44, .13, { ry: d * Math.PI / 2, bg: '#f7dc3a', fg: '#0c7a36', res: 220 });
      both(s => { const ry = s > 0 ? 0 : Math.PI, z = s * .912, at = (dx, x = .2) => x + s * dx, o = { ry, bg: 'none', res: 300 };
        k.box(at(-.36), .555, z - s * .006, .15, .15, .012, '#f7dc3a'); k.add('tube', at(-.36), .635, z, .1, .014, .1, '#d8202a', { rx: Math.PI / 2 }); k.sign('ML', at(-.36), .632, z + s * .009, .1, .07, { ...o, fg: '#ffffff' }); k.sign('MAI LINH', at(.07), .645, z, .66, .15, { ...o, fg: '#ffe94a', stroke: '#0a5c2a' }); k.sign('CORPORATION', at(.07), .55, z, .5, .07, { ...o, fg: '#ffffff' }); k.sign('(028) 38 38 38 38', at(0), .42, z, .82, .12, { ...o, fg: '#ffffff' });
        k.poly([[-.4, .3], [-.4, .69], [-1.0, .69], [-1.0, .5], [-.94, .3]], .004, '#e2317a', { z: s * .906 }); k.sign('VỀ NHÀ\nĂN TẾT', at(0, -.69), .5, z, .56, .33, { ...o, fg: '#ffffff', stroke: '#8f1246' }); });
    }
  }));
}
