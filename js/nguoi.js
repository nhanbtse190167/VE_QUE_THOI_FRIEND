// Người theo tỉ lệ thật (cao 1,7 m, bằng 7 đầu rưỡi): thân, đầu, tay chân là các mặt cong liền, khuỷu tay và gối gập được.
// Mọi thứ quay mặt về +z; tay trái của người ở +x.
import * as THREE from 'three';
import { Kit } from './kit.js';

export const HIP = .9;
const V = (x, y, z) => new THREE.Vector3(x, y, z), C = new THREE.Color(), C2 = new THREE.Color(), NM = new THREE.Matrix3(), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, bump = (x, y, a, b) => Math.exp(-(x * x) / (a * a) - (y * y) / (b * b));
const mixc = (a, b, t) => '#' + C.set(a).lerp(C2.set(b), t).getHexString();
// bảng số [t, a, b, ...] nối bằng đường cong mượt
const curve = src => { const w = Math.max(...src.map(p => p.length)), pts = src.map(p => [...p, 0, 0, 0, 0].slice(0, w)); return t => { const n = pts.length; let i = 1; while (i < n - 1 && t > pts[i][0]) i++; const a = pts[i - 1], b = pts[i], p = pts[Math.max(0, i - 2)], q = pts[Math.min(n - 1, i + 1)], h = b[0] - a[0], u = clamp((t - a[0]) / h), u2 = u * u, u3 = u2 * u; return a.slice(1).map((v, k) => { k++; const m0 = (b[k] - p[k]) / ((b[0] - p[0]) || 1) * h, m1 = (q[k] - a[k]) / ((q[0] - a[0]) || 1) * h; return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * m1; }); }; };
const level = k => k.low ? 0 : k.hi ? 2 : 1;
// lưới cong: f(j, a) trả điểm, a là góc quanh trục y (0 là phía trước), c(j, a) là màu; pháp tuyến tính theo lưới nên mặt trơn
function skin(k, rows, cols, f, c, a0 = 0, a1 = Math.PI * 2) {
  const G = [], W = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6, key = k.fine ? 'fine' : 'solid', b = k.b[key + k.cell(k.m.elements[12], k.m.elements[14])] ||= { p: [], n: [], c: [] }; NM.getNormalMatrix(k.m);
  for (let j = 0; j <= rows; j++) { const r = []; for (let i = 0; i <= cols; i++) { const a = a0 + (a1 - a0) * i / cols; r.push({ p: V(...f(j, a)), c: c(j, a) }); } G.push(r); }
  const mid = V(0, 0, 0); for (const r of G) for (const q of r) mid.add(q.p); mid.multiplyScalar(1 / (rows + 1) / (cols + 1)); let flip = 0; const d1 = V(), d2 = V();
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) { const l = G[j][i ? i - 1 : W ? cols - 1 : 0].p, r = G[j][i < cols ? i + 1 : W ? 1 : cols].p, u = G[Math.min(rows, j + 1)][i].p, d = G[Math.max(0, j - 1)][i].p; const n = d1.subVectors(r, l).cross(d2.subVectors(u, d)).clone(); if (n.lengthSq() < 1e-16) n.set(0, j > rows / 2 ? 1e-3 : -1e-3, 0).multiplyScalar(G[rows][0].p.y > G[0][0].p.y ? 1 : -1), G[j][i].e = 1; n.normalize(); G[j][i].n = n; if (!G[j][i].e) flip += n.dot(d2.subVectors(G[j][i].p, mid)); }
  const s = flip < 0 ? -1 : 1, put = q => { const p = q.p.clone().applyMatrix4(k.m), n = q.n.clone().multiplyScalar(q.e ? 1 : s).applyMatrix3(NM).normalize(); C.set(q.c); b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z); b.c.push(C.r, C.g, C.b); };
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const A = G[j][i], B = G[j][i + 1], D = G[j + 1][i], E = G[j + 1][i + 1]; for (const q of s > 0 ? [A, B, E, A, E, D] : [A, E, B, A, D, E]) put(q); }
}
// ống cong theo bảng [y, rx, rz, cx, cz]; đầu ống khép lại
function limb(k, pts, color, o = {}) {
  const l = level(k), n = o.n || [4, 7, 10][l], cols = o.cols || [8, 12, 18][l], F = curve(pts), y0 = pts[0][0], y1 = pts.at(-1)[0], sq = o.sq || 1, e = 2 / (o.pow || 2);
  skin(k, n + 2, cols, (j, a) => { const cap = j === 0 || j === n + 2, t = y0 + (y1 - y0) * clamp((j - 1) / n), [rx, rz, cx = 0, cz = 0] = F(t), q = cap ? .02 : 1, S = Math.sin(a), K = Math.cos(a), w = 1 + (o.fold ? o.fold * (Math.sin(t * 61 + a * 2) * .6 + Math.sin(t * 27 - a * 3 + 1)) : 0); return [cx + Math.sign(S) * Math.abs(S) ** e * rx * q * w, t, cz + Math.sign(K) * Math.abs(K) ** e * rz * q * w]; }, typeof color === 'function' ? (j, a) => color(y0 + (y1 - y0) * clamp((j - 1) / n), a) : () => color);
}
// ---- đầu: bảng theo độ cao từ cằm [y, nửa bề ngang, phía trước, phía sau]
const HEAD = curve([[0, .010, .062, .02], [.012, .032, .079, -.012], [.034, .050, .086, -.040], [.062, .0605, .084, -.066], [.092, .0685, .083, -.084], [.122, .0725, .084, -.096], [.155, .0745, .088, -.1], [.188, .069, .080, -.093], [.213, .052, .058, -.072], [.229, .028, .03, -.043], [.2345, .002, .002, -.01]]);
function face(y, a, o) { const [w, f, b] = HEAD(clamp(y, 0, .2345)), S = Math.sin(a), K = Math.cos(a), fem = o.fem ? 1 : 0; let x = Math.sign(S) * Math.abs(S) ** .92 * w * (1 - fem * .05 * sst(.09, .02, y)), z = K > 0 ? K ** .86 * f : ((-K) ** .9) * b;
  if (K > .1) { const ax = Math.abs(x); z += .0175 * bump(x, y - .08, .0135, .0105) * (1 - fem * .15) + .008 * bump(x, y - .098, .0095, .018) + .004 * bump(ax - .012, y - .076, .006, .006) - .0095 * bump(ax - .031, y - .121, .016, .011) + .004 * bump(ax - .03, y - .141, .02, .007) * (1 - fem * .5) + .0055 * bump(x, y - .0535, .019, .0042) + .0065 * bump(x, y - .0425, .016, .005) - .0045 * bump(x, y - .0485, .024, .0022) - .003 * bump(x, y - .031, .02, .006) + .004 * bump(ax - .045, y - .092, .014, .016) + .004 * bump(x, y - .013, .016, .011); }
  return [x, z]; }
const ROWS = [[0, .02, .05, .08, .11, .14, .17, .2, .225, .2345], [0, .012, .026, .04, .048, .056, .066, .076, .088, .1, .112, .122, .135, .15, .17, .192, .213, .229, .2345], [0, .006, .013, .022, .031, .037, .042, .0455, .0485, .0515, .055, .06, .066, .071, .076, .081, .086, .092, .099, .106, .112, .117, .122, .127, .133, .14, .148, .158, .17, .183, .196, .209, .22, .229, .2345]];
function head(k, o) { // gốc toạ độ ở cằm
  const l = level(k), R = ROWS[l], cols = [12, 26, 48][l], sk = o.skin || '#e0ab84', lip = o.fem ? '#b8493f' : '#b06a56', hair = o.hair || '#1b1512', warp = a => l ? a - Math.sin(a) * .42 : a; // dồn cột về phía mặt
  skin(k, R.length - 1, cols, (j, a) => { a = warp(a - Math.PI) ; const [x, z] = face(R[j], a, o); return [x, R[j], z]; }, (j, a) => { a = warp(a - Math.PI); const y = R[j], [x] = face(y, a, o); let c = sk; if (Math.cos(a) > .3 && l) { const m = clamp(1.25 * bump(x, y - .0485, .021, .0085) - .15); if (m > .04) c = mixc(c, lip, clamp(m * (o.fem ? 1 : .75))); const q = bump(Math.abs(x) - .042, y - .083, .016, .016) * (o.fem ? .28 : .14); if (q > .03) c = mixc(c, '#c4604c', q); const e = bump(Math.abs(x) - .031, y - .121, .02, .01) * .22; if (e > .03) c = mixc(c, '#6b3a2a', e); if (o.old) c = mixc(c, '#8a5a44', .12 * (1 + Math.sin(y * 420)) * bump(Math.abs(x) - .045, y - .1, .03, .06)); } return c; });
  for (const s of [-1, 1]) {
    k.add('ball', s * .0745, .1, -.008, .014, .056, .034, mixc(sk, '#b0604a', .12), { ry: s * .35 }); if (l === 0) { k.add('ball', s * .031, .12, .078, .022, .01, .012, '#1a1210'); k.add('box', s * .032, .14, .086, .034, .006, .01, hair); continue; }
    const z = .0722; k.add('ball', s * .031, .1205, z, .0285, .0195, .0225, '#e6e0d8'); k.add('ball', s * .0303, .1203, z + .0072, .0138, .0142, .009, '#2a1710'); if (l > 1) { k.add('ball', s * .0303, .1203, z + .0098, .0062, .0064, .006, '#070504'); k.add('ball', s * .0303 + .003, .1232, z + .0123, .0024, .0024, .002, '#ffffff'); }
    k.add('ball', s * .0312, .1268, z - .0012, .0325, .0165, .0245, mixc(sk, '#8a4a34', .1));
    for (const [x0, y0, x1, y1] of [[.017, .1205, .024, .1258], [.024, .1258, .036, .1262], [.036, .1262, .0465, .1212]]) k.beam([s * x0, y0, z + .0118 - Math.abs(x0 - .03) * .28], [s * x1, y1, z + .0118 - Math.abs(x1 - .03) * .28], o.fem ? .0036 : .0028, .006, '#1c110d'); // mi trên
    for (const [x0, y0, x1, y1, h] of [[.014, .1395, .03, .1435, .0062], [.03, .1435, .048, .139, .0046]]) k.beam([s * x0, y0, .0885 - x0 * .12], [s * x1, y1, .0885 - x1 * .24], o.fem ? h * .62 : h, .006, o.old ? '#8b857d' : mixc(hair, '#3a2a20', .3)); // lông mày
  }
  // ---- tóc: lớp vỏ ngoài đầu, mỏng dần ở chân tóc
  const st = o.style || 'short', T = { part: [.014, .013], short: [.01, .008], thin: [.006, .003], pony: [.01, .004], bun: [.01, .004], long: [.012, .007] }[st] || [.01, .008];
  const line = a => { const q = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), fr = (o.fem ? .2 : st === 'thin' ? .212 : .199) - (st === 'part' ? .012 * Math.max(0, Math.sin(a + .5)) : 0); return q < .75 ? fr - .012 * (q / .75) ** 2 : q < 1.25 ? fr - .012 - (fr - .012 - (o.fem ? .085 : .098)) * sst(.75, 1.25, q) : q < 1.75 ? (o.fem ? .085 : .098) + .02 * sst(1.25, 1.55, q) : .118 - .083 * sst(1.75, 2.4, q); };
  const n = [6, 9, 15][l], hc = [14, 26, 56][l], dark = mixc(hair, '#000000', .35), lite = mixc(hair, '#8a6a50', .09);
  if (o.hat !== 'helmet' || o.fem || o.hang === false) skin(k, n + 1, hc, (j, a) => { const e = line(a), t = clamp((j - 1) / n), y = e + (.2345 - e) * (1 - (1 - t) ** 1.5), [x, z] = face(y, a, o), up = y / .2345, th = j === 0 ? -.004 : T[0] * sst(-.12, .3, t) + T[1] * up ** 3, st1 = l ? (Math.sin(a * 43 + y * 60) + Math.sin(a * 19 - y * 90)) * .0009 * sst(0, .3, t) : 0, r = Math.hypot(x, z) || 1, side = st === 'part' ? 1 + .55 * Math.sin(a + .9) * sst(.15, .2, y) : 1, q = (th + st1) * side; return [x + x / r * q, y + q * sst(.35, 1, t) * .7, z + z / r * q]; }, (j, a) => l && Math.sin(a * 43 + j * .7) > .6 ? lite : j < 2 ? dark : hair);
  if (st === 'long') skin(k, [5, 8, 14][l], [8, 14, 26][l], (j, a) => { const t = j / [5, 8, 14][l], y = .15 - t * .3, r = .096 - .012 * Math.sin(t * 3) + .012 * t + (l ? Math.sin(a * 23) * .0016 : 0); return [Math.sin(a) * r * (1 - .1 * t), y, Math.cos(a) * r * (1.05 - .25 * t) - .008 - .02 * t]; }, (j, a) => l && Math.sin(a * 23) > .3 ? lite : hair, 1.45, Math.PI * 2 - 1.45);
  if (st === 'long') skin(k, [5, 8, 14][l], [6, 10, 16][l], (j, a) => { const t = j / [5, 8, 14][l]; return [Math.sin(a) * .075, .15 - t * .3, Math.cos(a) * .072 - .012 - .02 * t]; }, () => dark, 1.5, Math.PI * 2 - 1.5);
  if (st === 'bun') { k.add('ball', 0, .165, -.125, .078, .072, .062, hair); k.add('ring', 0, .165, -.106, .062, .058, .05, '#7a2430'); }
  if (st === 'pony') k.add('ring', 0, .192, -.103, .036, .036, .05, '#c8322b', { rx: .5 });
  if (st === 'thin' && !o.fem) for (const s of [-1, 1]) k.beam([s * .003, .058, .099], [s * .02, .054, .092], .004, .004, o.hair || '#4a4540'); // ria
  // ---- nón
  if (o.hat === 'nonla') { k.add('cone', 0, .262, -.006, .43, .165, .43, '#e3cf9d'); k.add('cone', 0, .257, -.006, .405, .15, .405, '#cdb680'); for (const s of [-1, 1]) k.beam([s * .076, .2, .01], [s * .03, .004, .05], .005, .004, '#c43a4a'); }
  if (o.hat === 'helmet') { const hcC = o.hatc || '#c8302b', m = [7, 10, 16][l]; skin(k, m + 1, [14, 24, 40][l], (j, a) => { const t = clamp((j - 1) / m), low = .112 + .042 * sst(-.1, .9, Math.cos(a)) - .02 * sst(.2, .9, -Math.cos(a)), p = t * Math.PI / 2, q = j === 0 ? .93 : 1; return [Math.sin(a) * .107 * Math.cos(p) ** .8 * q, low + (.274 - low) * Math.sin(p), (Math.cos(a) * .127 * Math.cos(p) ** .8 - .006) * q]; }, j => j < 2 ? '#1c1e22' : hcC); k.add('box', 0, .163, .128, .15, .008, .055, '#1d2025', { rx: .28 }); for (const s of [-1, 1]) k.beam([s * .083, .125, .012], [s * .02, -.006, .05], .012, .004, '#17181b'); }
  if (o.hat === 'cap') { const cc = o.hatc || '#f2f3f5'; k.add('dome', 0, .165, -.006, .176, .17, .216, cc); k.add('tube', 0, .17, -.006, .178, .022, .218, '#dfe3e8'); k.add('box', 0, .165, -.142, .13, .01, .085, '#3b57a8', { rx: .16 }); }
}
// ---- thân: gốc toạ độ ở mặt đất, hông ở HIP
export const chest = o => o.fem ? .158 : .186;
const BODY = f => f ? [[.845, .150, .118, 0, -.012], [.9, .163, .122, 0, -.012], [.97, .150, .108, 0, -.006], [1.06, .124, .092], [1.13, .126, .095, 0, .004], [1.21, .142, .116, 0, .012], [1.27, .150, .112, 0, .008], [1.34, .152, .090, 0, -.004], [1.385, .142, .074, 0, -.01], [1.42, .098, .06, 0, -.012], [1.447, .056, .05, 0, -.01]] : [[.845, .158, .118, 0, -.006], [.9, .162, .12, 0, -.006], [.98, .155, .112], [1.07, .150, .106], [1.15, .158, .11, 0, .004], [1.23, .172, .12, 0, .006], [1.3, .180, .115, 0, .002], [1.36, .178, .096, 0, -.006], [1.4, .160, .08, 0, -.01], [1.432, .105, .066, 0, -.012], [1.457, .062, .056, 0, -.01]];
const grow = (p, d) => p.map(([y, a, b, c, e]) => [y, a + d, b + d, c || 0, e || 0]);
export function torso(k, o) {
  const f = !!o.fem, l = level(k), sk = o.skin || '#e0ab84', sh = o.shirt || '#3f7fbf', dk = mixc(sh, '#000000', .28), B = BODY(f), sh2 = o.shirt2 || dk, rows = [8, 14, 24][l], cols = [12, 20, 34][l], neck = f ? 1.447 : 1.457;
  limb(k, [[.80, .11, .085, 0, -.004], [.86, .155, .118, 0, -.008], [.93, .16, .118, 0, -.008], [.99, .148, .106]], o.pants || '#333', { n: 4 });
  limb(k, grow(B, .006 + (o.jacket || o.hoodie ? .012 : 0)), (y, a) => y < .858 ? dk : o.stripes && Math.sin(y * 95) > .55 ? sh2 : sh, { n: rows, cols, fold: l ? .008 : 0, pow: 2.25 });
  limb(k, [[neck - .05, f ? .048 : .058, f ? .048 : .056, 0, -.008], [neck + .02, f ? .042 : .052, f ? .046 : .055, 0, -.004], [neck + .09, f ? .043 : .053, .055, 0, .004]], mixc(sk, '#8a4a34', .1), { n: 3 });
  // cổ áo
  if (o.collar) for (const s of [-1, 1]) { k.add('box', s * .036, neck - .008, .062, .06, .008, .05, o.collar, { rx: 1.0, rz: s * .55, ry: s * .3 }); k.add('box', s * .052, neck + .008, 0, .01, .035, .09, o.collar, { rz: s * -.25 }); if (s > 0) { k.add('box', 0, neck + .008, -.058, .09, .035, .01, o.collar); if (l) for (let i = 0; i < 5; i++) k.add('ball', 0, 1.36 - i * .1, .108 + (i > 0 && i < 4 ? .017 : 0) - (i === 0 ? .02 : 0), .011, .011, .008, '#efece2'); } }
  else limb(k, [[neck - .014, f ? .062 : .067, .062, 0, -.008], [neck + .006, f ? .056 : .062, .058, 0, -.007]], dk, { n: 2 });
  if (o.jacket) { k.beam([0, .87, .139], [0, 1.2, .148], .02, .006, '#d9d4c6', { }); k.beam([0, 1.2, .148], [0, 1.4, .09], .02, .006, '#d9d4c6'); limb(k, [[neck - .03, .078, .072, 0, -.012], [neck + .014, .07, .066, 0, -.01]], sh2, { n: 2 }); for (const s of [-1, 1]) k.add('box', s * .085, 1.0, .122, .075, .008, .012, sh2, { rz: s * .45, ry: s * .3 }); }
  if (o.hoodie) { k.add('ring', 0, neck - .024, -.02, .165, .15, .2, sh2, { rx: 1.25 }); k.add('ball', 0, 1.375, -.1, .24, .19, .1, sh2); k.add('box', 0, 1.0, .118, .2, .13, .03, sh2); for (const s of [-1, 1]) k.beam([s * .028, 1.4, .09], [s * .034, 1.24, .142], .007, .006, '#ffffff'); }
  if (o.vest) { limb(k, [[.91, .176, .134], [1.05, .172, .128], [1.18, .186, .14, 0, .004], [1.3, .19, .128], [1.385, .135, .098, 0, -.008]], o.vest, { n: 8, pow: 2.6 }); for (const y of [.98, 1.12]) { k.add('tube', 0, y, 0, .368, .024, .282, '#23262b'); k.add('box', 0, y, .142, .05, .04, .014, '#0f1113'); } k.add('box', 0, 1.1, .139, .014, .36, .01, '#23262b'); for (const s of [-1, 1]) { k.add('box', s * .09, 1.24, .132, .07, .022, .016, '#e9edf0'); k.beam([s * .11, 1.36, .09], [s * .11, 1.4, -.08], .03, .06, o.vest); } k.add('box', 0, 1.23, -.139, .22, .04, .012, '#e9edf0'); }
  if (o.backpack) { const c = o.backpack; limb(k, [[.93, .13, .06, 0, -.2], [1.0, .165, .088, 0, -.205], [1.2, .165, .092, 0, -.205], [1.36, .15, .08, 0, -.195], [1.42, .1, .05, 0, -.18]], c, { pow: 3.6, n: 9 }); limb(k, [[.96, .11, .03, 0, -.29], [1.0, .125, .036, 0, -.295], [1.14, .125, .036, 0, -.295], [1.17, .11, .024, 0, -.29]], mixc(c, '#000000', .2), { pow: 3.6, n: 5 }); k.add('box', 0, 1.2, -.298, .25, .01, .012, '#c9982f'); k.add('box', 0, 1.145, -.331, .2, .006, .006, '#15181b'); k.add('tube', 0, .905, -.2, .1, .34, .1, '#6b7a50', { rz: Math.PI / 2 }); for (const s of [-1, 1]) { k.beam([s * .115, 1.41, -.1], [s * .115, 1.425, .03], .02, .045, '#26343f'); k.beam([s * .115, 1.425, .03], [s * .12, 1.3, .124], .014, .045, '#26343f'); k.beam([s * .12, 1.3, .124], [s * .15, 1.06, .1], .014, .04, '#26343f'); } if (o.hang !== false) k.mini(.2, 1.02, -.28, 0, .72, () => { k.add('dome', 0, 0, 0, .27, .24, .3, '#d9452e'); k.add('tube', 0, 0, 0, .272, .02, .302, '#1c1e22'); }); }
  if (o.duffel) { k.add('tube', .27, .93, -.03, .24, .46, .24, '#7c3448', { rx: Math.PI / 2 }); for (const z of [-.16, .1]) k.add('tube', .27, .93, z, .247, .03, .247, '#4e1f2f', { rx: Math.PI / 2 }); k.beam([.24, 1.04, .06], [.05, 1.3, .14], .012, .04, '#4e1f2f'); k.beam([.05, 1.3, .14], [-.09, 1.425, .02], .012, .04, '#4e1f2f'); k.beam([-.09, 1.425, .02], [0, 1.28, -.13], .012, .04, '#4e1f2f'); k.beam([0, 1.28, -.13], [.24, 1.04, -.1], .012, .04, '#4e1f2f'); if (o.hang !== false) k.mini(.31, 1.02, -.02, 0, .72, () => { k.add('dome', 0, 0, 0, .27, .24, .3, '#d9452e'); k.add('tube', 0, 0, 0, .272, .02, .302, '#1c1e22'); }); }
  if (o.bag) { k.beam([.12, 1.42, .0], [-.13, 1.0, .125], .01, .025, '#3a2a22'); k.beam([.12, 1.42, .0], [-.13, 1.0, -.12], .01, .025, '#3a2a22'); k.add('box', -.19, .92, 0, .07, .17, .24, '#5a3a2a'); }
  k.at(0, f ? 1.462 : 1.474, .004, 0, () => head(k, o));
}
// tay: gốc ở vai, cánh tay dài .28; cẳng tay gốc ở khuỷu, tới cổ tay .25
export const A1 = .28, A2 = .25, L1 = .43, L2 = .4;
const rad = o => o.fem ? .86 : 1;
export function upperArm(k, o) { const q = rad(o), sk = o.skin || '#e0ab84', c = o.vest ? o.shirt : o.shirt || '#3f7fbf', g = o.jacket || o.hoodie ? .011 : 0; if (o.shortSleeve) { limb(k, [[-.3, .04 * q, .042 * q], [-.2, .045 * q, .047 * q], [-.08, .05 * q, .052 * q]], o.sleeve || sk); limb(k, [[-.185, .062 * q, .066 * q], [-.1, .06 * q, .063 * q], [-.01, .056 * q, .058 * q], [.03, .043 * q, .046 * q], [.052, .016, .018]], c, { fold: level(k) ? .02 : 0 }); } else limb(k, [[-.292, .038 * q + g, .041 * q + g], [-.2, .05 * q + g, .053 * q + g], [-.08, .056 * q + g * .8, .058 * q + g * .8], [-.01, .051 * q + g * .4, .055 * q + g * .4], [.026, .036 * q, .042 * q], [.044, .012, .014]], c, { fold: level(k) ? .025 : 0 }); }
export function foreArm(k, o, s, fist) { const q = rad(o), sk = o.skin || '#e0ab84', long = !o.shortSleeve || o.sleeve, c = o.shortSleeve ? o.sleeve || sk : o.shirt || '#3f7fbf', g = (long ? .008 : 0) + (o.jacket || o.hoodie ? .008 : 0); k.add('ball', 0, 0, 0, .088 * q + g * 1.6, .088 * q + g, .092 * q + g * 1.6, c); limb(k, [[-.255, .025 * q + g * .9, .028 * q + g * .9], [-.17, .032 * q + g, .034 * q + g], [-.06, .043 * q + g, .043 * q + g], [0, .042 * q + g, .044 * q + g]], c, { fold: long && level(k) ? .02 : 0 }); if (long) limb(k, [[-.262, .031 * q + g * .6, .034 * q + g * .6], [-.236, .032 * q + g * .6, .035 * q + g * .6]], mixc(c, '#000000', .22), { n: 2 });
  // bàn tay: lòng bàn tay quay vào thân, ngón cái ở phía trước
  const h = o.fem ? .9 : 1; if (!level(k)) { k.add('ball', 0, -.31, .004, .05, fist ? .08 : .12, .075, sk); return; }
  limb(k, [[-.345, .013 * h, .037 * h], [-.31, .015 * h, .039 * h], [-.27, .016 * h, .031 * h], [-.235, .021 * h, .025 * h]], sk, { n: 5, pow: 2.6 });
  for (let i = 0; i < 4; i++) { const z = (.029 - i * .0193) * h, len = [.066, .074, .069, .054][i] * h, r = .0088 * h; if (fist) { k.beam([0, -.342, z], [-s * .026, -.364, z], r * 2, r * 2, sk); k.add('ball', 0, -.342, z, r * 2.4, r * 2.4, r * 2.2, sk); k.beam([-s * .026, -.364, z], [-s * .046, -.335, z], r * 1.9, r * 1.9, sk); k.add('ball', -s * .026, -.364, z, r * 2.1, r * 2.1, r * 2, sk); k.beam([-s * .046, -.335, z], [-s * .032, -.318, z], r * 1.8, r * 1.8, sk); } else { limb(k, [[-.342 - len, r * .72, r * .72, -s * .017, z * .92], [-.342 - len * .5, r, r, -s * .006, z * .97], [-.335, r * 1.05, r * 1.1, 0, z]], sk, { n: 4, cols: 8 }); } }
  k.at(0, 0, 0, 0, () => { const p = fist ? [[0, -.268, .026], [-s * .024, -.305, .046], [-s * .046, -.33, .03]] : [[0, -.265, .026], [-s * .012, -.3, .046], [-s * .018, -.335, .05]]; for (let i = 0; i < 2; i++) { k.beam(p[i], p[i + 1], .021 * h - i * .003, .021 * h - i * .003, sk); k.add('ball', ...p[i + 1], .022 * h - i * .002, .022 * h - i * .002, .022 * h - i * .002, sk); } });
}
export function thigh(k, o) { const q = o.fem ? .96 : 1, c = o.pants || '#333'; k.add('ball', 0, .0, 0, .17 * q, .17, .19, c); if (o.shorts) { limb(k, [[-.45, .046, .05], [-.3, .056, .06], [-.2, .064, .07]], o.skin || '#e0ab84'); limb(k, [[-.34, .088, .092], [-.2, .088, .094], [0, .086, .098]], c, { fold: level(k) ? .02 : 0 }); } else limb(k, [[-.45, .058 * q, .062 * q], [-.3, .07 * q, .076 * q], [-.14, .082 * q, .09 * q], [0, .086 * q, .096 * q]], c, { fold: level(k) ? .018 : 0 }); }
export function shin(k, o) { const c = o.pants || '#333', sk = o.skin || '#e0ab84', w = o.fem ? .94 : 1; if (o.shorts) { k.add('ball', 0, 0, .004, .1, .1, .106, sk); limb(k, [[-.42, .03, .034], [-.3, .036, .042, 0, -.006], [-.14, .05, .056, 0, -.012], [0, .047, .05]], sk); } else { k.add('ball', 0, 0, 0, .118 * w, .118, .126 * w, c); limb(k, [[-.425, .053 * w, .062 * w, 0, .002], [-.3, .049 * w, .056 * w, 0, -.004], [-.13, .055 * w, .062 * w, 0, -.008], [0, .058 * w, .062 * w]], c, { fold: level(k) ? .03 : 0 }); }
  // bàn chân, đế ở y = -.47
  const sh = o.shoes || '#e9e6de', so = o.sole || '#3a3a3a', l = level(k); const F = curve([[-.075, .024, .035], [-.05, .033, .062], [0, .036, .076], [.05, .039, .058], [.11, .045, .04], [.16, .04, .032], [.185, .016, .02]]), n = [4, 7, 10][l], m = [8, 10, 14][l]; k.add('tube', 0, -.415, -.004, .066, .06, .072, o.shorts ? sk : sh);
  skin(k, n + 2, m, (j, a) => { const t = -.075 + .26 * clamp((j - 1) / n), [w2, h2] = F(t), q = j === 0 || j === n + 2 ? .02 : 1, S = Math.sin(a), K = Math.cos(a); return [S * w2 * q, -.452 + (K > 0 ? K * h2 : K * .004) * q, t]; }, () => sh);
  k.poly([[-.03, .07], [-.036, 0], [-.042, -.08], [-.044, -.13], [-.03, -.178], [.03, -.178], [.044, -.13], [.042, -.08], [.036, 0], [.03, .07]], .01, so, { flat: 1, y: -.448 }); if (l > 1 && !o.shorts) for (let i = 0; i < 3; i++) k.add('box', 0, -.392 - i * .012, .045 + i * .022, .034, .004, .006, '#ffffff', { rx: .55 }); }

// ---- khớp: từ gốc S với tay (hoặc chân) tới điểm T, trả hai phép xoay; bend là phía khuỷu hoặc gối chỉa ra
const basis = (d, ref) => { const y = d.clone().negate().normalize(), z = ref.clone().addScaledVector(y, -ref.dot(y)).normalize(), x = y.clone().cross(z); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
export function reachTo(S, T, a, b, bend, ref, ref2 = ref) { const d = T.clone().sub(S), D = clamp(d.length(), .12, a + b - .004), n = d.normalize(), c = (a * a + D * D - b * b) / (2 * D), h = Math.sqrt(Math.max(0, a * a - c * c)), p = bend.clone().addScaledVector(n, -bend.dot(n)).normalize(), E = n.clone().multiplyScalar(c).addScaledVector(p, h), W = n.clone().multiplyScalar(D).sub(E), u = basis(E, ref), w = basis(W, ref2); return [u, u.clone().invert().multiply(w)]; }
const SH = o => V(chest(o) - .016, (o.fem ? 1.36 : 1.37) - HIP, -.008); // khớp vai, tính từ hông
// các tư thế ngồi: toạ độ tính từ hông. grip: cầm tay lái; bars: xe chạy trên đường; sit: ghế cao bao nhiêu
export function posture(o, kind, sit = .42) {
  const S = SH(o), lean = { grip: .2, bars: .17, boat: .05, sit: .03 }[kind], out = { lean }, R = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), lean);
  for (const s of [1, -1]) {
    const sh = V(S.x * s, S.y, S.z).applyQuaternion(R), hip = V(.088 * s, 0, 0), hold = kind === 'grip' || kind === 'bars', T = hold ? V((kind === 'grip' ? .375 : .34) * s, kind === 'grip' ? .275 : .2, kind === 'grip' ? .56 : .55) : kind === 'boat' ? V(.15 * s, .1, .33) : V(.13 * s, .1, .3);
    if (hold) T.add(sh.clone().sub(T).setLength(.075)); // cổ tay nằm sau tay nắm
    const arm = reachTo(sh, T, A1, A2, V(s * .55, -.8, -.2), V(0, 0, 1), V(-s, .25, .1)), foot = hold ? V(.17 * s, -.47, .34) : kind === 'boat' ? V(.11 * s, -.3, .46) : V(.11 * s, .07 - sit, .4), leg = reachTo(hip, foot, L1, L2, V(s * .18, .6, .8), V(0, 0, 1), V(0, .35, 1));
    out[s > 0 ? 'l' : 'r'] = { sh, hip, arm, leg };
  } return out;
}
// ---- người cử động được
export function person(o, low = false) {
  const g = new THREE.Group(), P = { o }, S = SH(o), part = fn => { const k = new Kit(0, low); k.hi = !low; fn(k); return k.group(); };
  P.body = part(k => k.at(0, -HIP, 0, 0, () => torso(k, o))); g.add(P.body);
  if (o.ridehat) { const bare = P.body; P.bare = bare; P.capped = part(k => k.at(0, -HIP, 0, 0, () => torso(k, { ...o, hat: 'helmet', hatc: o.ridehat, hang: false, style: o.fem ? o.style : 'short' }))); P.capped.visible = false; P.body = new THREE.Group(); g.remove(bare); P.body.add(bare, P.capped); g.add(P.body); } // lên xe máy thì đội nón, xuống xe thì treo lại
  for (const [a, f, l, n, s] of [['la', 'lf', 'll', 'ls', 1], ['ra', 'rf', 'rl', 'rs', -1]]) {
    P[a] = part(k => upperArm(k, o)); P[f] = new THREE.Group(); P[f + 'o'] = part(k => foreArm(k, o, s, false)); P[f + 'c'] = low ? P[f + 'o'] : part(k => foreArm(k, o, s, true)); P[f].add(P[f + 'o'], P[f + 'c']); P[f].position.y = -A1; P[a].add(P[f]); g.add(P[a]);
    P[l] = part(k => thigh(k, o)); P[n] = part(k => shin(k, o)); P[n].position.y = -L1; P[l].add(P[n]); g.add(P[l]);
  }
  if (o.style === 'pony') { P.tail = part(k => { limb(k, [[-.36, .008, .008, 0, -.03], [-.26, .026, .024, 0, -.045], [-.12, .036, .032, 0, -.045], [-.02, .026, .026, 0, -.02], [.01, .014, .014]], (y, a) => Math.sin(a * 7) > .3 ? mixc(o.hair || '#1b1512', '#8a6a50', .16) : o.hair || '#1b1512', { n: 10, cols: 22 }); }); P.tail.position.set(0, 1.655 - HIP, -.108); P.body.add(P.tail); }
  P.S = S; g.userData = P; g.scale.setScalar(o.scale || 1); pose(g, 'walk', 0, 0); return g;
}
const seats = new WeakMap();
export function pose(g, mode, t, speed = 0, kind = 'boat') {
  const p = g.userData, S = p.S, hold = mode === 'ride' && kind === 'grip'; for (const f of ['lf', 'rf']) if (p[f + 'c'] !== p[f + 'o']) { p[f + 'c'].visible = hold; p[f + 'o'].visible = !hold; } if (p.capped) { p.capped.visible = hold; p.bare.visible = !hold; }
  if (mode === 'ride') { let q = seats.get(g); if (!q || q.kind !== kind) { q = posture(p.o, kind); q.kind = kind; seats.set(g, q); } p.body.position.set(0, HIP, 0); p.body.rotation.set(q.lean, 0, 0);
    for (const [a, f, l, n, k] of [['la', 'lf', 'll', 'ls', 'l'], ['ra', 'rf', 'rl', 'rs', 'r']]) { const w = q[k]; p[a].position.copy(w.sh).y += HIP; p[a].quaternion.copy(w.arm[0]); p[f].quaternion.copy(w.arm[1]); p[l].position.copy(w.hip).y += HIP; p[l].quaternion.copy(w.leg[0]); p[n].quaternion.copy(w.leg[1]); }
    if (p.tail) p.tail.rotation.set(-.25 - Math.abs(Math.sin(t * 5)) * .08, 0, Math.sin(t * 3.1) * .08); return; }
  const run = speed > 3, w = t * (run ? 10.5 : 6.6), a = Math.min(1, speed / 2.6) * (run ? .85 : .5), s = Math.sin(w), c = Math.cos(w), lean = run ? .13 : .02 * a, y = HIP - Math.abs(c) * 0 - (1 - Math.abs(c)) * a * .045 + Math.sin(t * 2) * .003;
  p.body.position.set(0, y, 0); p.body.rotation.set(lean, -s * a * .12, 0);
  for (const [arm, f, l, n, k] of [['la', 'lf', 'll', 'ls', 1], ['ra', 'rf', 'rl', 'rs', -1]]) {
    const q = s * k; p[l].position.set(k * .088, y, 0); p[l].rotation.set(-q * a * .95 - (run ? .12 : 0), 0, k * .015); p[n].rotation.set(.06 + a * (Math.max(0, c * k) * (run ? 1.5 : 1.05) + .12), 0, 0);
    p[arm].position.set(k * S.x, y + S.y, S.z + S.y * lean); p[arm].rotation.set(q * a * .85 + .03, 0, k * (.085 + (p.o.fem ? .05 : 0))); p[f].rotation.set(-.2 - a * (run ? 1.35 : .3), 0, -k * .04);
  }
  if (mode === 'wave') { p.ra.rotation.set(-.35, 0, -1.55); p.rf.rotation.set(0, 0, -1.3 + Math.sin(t * 6) * .3); }
  if (p.tail) p.tail.rotation.set(-.08 - a * .4 - Math.abs(s) * a * .2, 0, s * a * .22);
}
// ---- người đứng yên, nướng thẳng vào cảnh
const M = new THREE.Matrix4(), ONE = V(1, 1, 1);
export function still(k, x, z, ry, o, sit = 0, y = 0) {
  if (!sit && y < 1) { k.wall(x, z, .42, .42, 1.7, y); k.walls.at(-1).man = 1; } // người đứng: không cho đi xuyên qua, nhưng không cản máy quay
  const inside = (p, q, fn) => { const old = k.m; k.m = old.clone().multiply(M.compose(p, q, ONE)); fn(); k.m = old; }, I = new THREE.Quaternion(), e = (a, b, c) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a, b, c)), size = o.scale && !sit ? o.scale : 1;
  k.soft(() => k.mini(x, y, z, ry, size, () => {
    const S = SH(o), q = sit ? posture(o, o.bars ? 'bars' : 'sit', sit) : null, H = sit || HIP, tw = Math.sin(x * 7.3 + z * 3.1); // mỗi người đứng hơi khác nhau
    inside(V(0, H, 0), e(q ? q.lean : 0, 0, 0), () => k.at(0, -HIP, 0, 0, () => torso(k, o)));
    for (const s of [1, -1]) {
      let w = q?.[s > 0 ? 'l' : 'r'], fist = !!o.bars, sh = w ? w.sh : V(S.x * s, S.y, S.z), hip = V(.088 * s, 0, 0), arm = w ? w.arm : [e(.06 - tw * .12 * s, 0, s * (.1 + (o.fem ? .04 : 0))), e(-.28 - (tw * s > .3 ? .5 : 0), 0, -s * .05)], leg = w ? w.leg : [e(-.03 * s * tw, 0, s * .035), e(.05, 0, -s * .02)];
      if (s < 0 && o.grip) { const d = V(...o.grip).setLength(.49); arm = reachTo(sh, V(-.25, .4, 0).add(d), A1, A2, V(-.4, -.8, -.3), V(0, 0, 1), V(1, .2, 0)); fist = true; }
      if (s < 0 && o.thumb) { arm = reachTo(sh, V(-.33, .34, .24), A1, A2, V(-.7, -.7, -.1), V(0, 0, 1), V(0, 1, .2)); fist = true; }
      inside(V(sh.x, H + sh.y, sh.z), arm[0], () => { upperArm(k, o); inside(V(0, -A1, 0), arm[1], () => { foreArm(k, o, s, fist); if (s < 0 && o.thumb) { k.beam([0, -.3, .03], [0, -.302, .098], .021, .021, o.skin); k.add('ball', 0, -.302, .098, .022, .022, .022, o.skin); } }); });
      inside(V(hip.x, H, 0), leg[0], () => { thigh(k, o); inside(V(0, -L1, 0), leg[1], () => shin(k, o)); });
    }
  }));
}
