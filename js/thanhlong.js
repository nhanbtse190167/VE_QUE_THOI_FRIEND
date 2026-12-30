// Cây thanh long: trụ gỗ có thân leo quấn quanh, tán cành ba cạnh mép lượn vươn lên rồi rủ xuống, trái hồng có tai xanh.
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z), C = new THREE.Color(), N = V(), A = V(), B = V(), UP = V(0, 1, 0), pick = (r, a) => a[r() * a.length | 0];
function pen(k) { // ghi từng tam giác vào ô cảnh đang dựng
  const key = 'solid' + k.cell(k.m.elements[12], k.m.elements[14]), b = k.b[key] ||= { p: [], n: [], c: [] };
  return (tri, cols, soft) => { const w = tri.map(p => p.clone().applyMatrix4(k.m)); N.subVectors(w[1], w[0]).cross(A.subVectors(w[2], w[0])).normalize(); if (soft) N.addScaledVector(UP, soft).normalize(); w.forEach((p, i) => { b.p.push(p.x, p.y, p.z); b.n.push(N.x, N.y, N.z); C.set(cols[i % cols.length]); b.c.push(C.r, C.g, C.b); }); };
}
// dây ống nhiều cạnh đi theo các điểm; ring(j) trả về mảng [bán kính, màu] quanh trục
function sweep(put, pts, ring, soft) {
  let last = null; const T = V(), S = V(), U = V(); pts.forEach((p, j) => { T.subVectors(pts[Math.min(pts.length - 1, j + 1)], pts[Math.max(0, j - 1)]).normalize(); S.crossVectors(T, Math.abs(T.y) > .97 ? V(1, 0, 0) : UP).normalize(); U.crossVectors(S, T).normalize(); const q = ring(j), now = q.map(([R, c], i) => { const a = i / q.length * 6.283 + Math.PI / 2; return [p.clone().addScaledVector(S, Math.cos(a) * R).addScaledVector(U, Math.sin(a) * R), c]; });
    if (last) now.forEach((e, i) => { const n = (i + 1) % now.length, f = now[n], g = last[i], h = last[n]; put([g[0], h[0], f[0]], [g[1], h[1], f[1]], soft); put([g[0], f[0], e[0]], [g[1], f[1], e[1]], soft); }); last = now; });
}
function fruit(put, r, at, dir, s, fine) { // trái: thân bầu, tai lá cong ra, chùm râu ở đuôi
  const D = dir.clone().normalize(), S = V().crossVectors(D, Math.abs(D.y) > .9 ? V(1, 0, 0) : UP).normalize(), U = V().crossVectors(S, D), P = (t, a, q) => at.clone().addScaledVector(D, t * s).addScaledVector(S, Math.cos(a) * q * s).addScaledVector(U, Math.sin(a) * q * s), m = fine ? 8 : 5, prof = fine ? [[0, .03], [.12, .3], [.42, .46], [.75, .4], [1.02, .18], [1.08, .02]] : [[0, .05], [.35, .45], [.8, .36], [1.06, .03]], col = ['#c2175a', '#dd2468', '#e23a72', '#d41c5e', '#c93a52', '#b7a03a'];
  for (let j = 1; j < prof.length; j++) for (let i = 0; i < m; i++) { const a = i / m * 6.283, b = (i + 1) / m * 6.283, [t0, q0] = prof[j - 1], [t1, q1] = prof[j], c = col[fine ? j : j + 1]; put([P(t0, a, q0), P(t1, b, q1), P(t0, b, q0)], [c], .15); put([P(t0, a, q0), P(t1, a, q1), P(t1, b, q1)], [c], .15); }
  const n = fine ? 13 : 5; for (let i = 0; i < n; i++) { const tail = i > n * .62, a = i * 2.4, t = tail ? .98 : .15 + i / n * 1.1, q = tail ? .13 : .42, e = tail ? P(t + .55 + r() * .15, a, .3 + r() * .1) : P(t + .34, a, q + .26), l = P(t, a - .22 - (tail ? .4 : 0), q), h = P(t, a + .22 + (tail ? .4 : 0), q), c = tail ? ['#d8b53a', '#d8b53a', '#7f9a35'] : ['#dd2f68', '#dd2f68', '#a9b83e']; put([l, h, e], c, .2); put([h, l, e], c, .2); }
}
export function thanhLong(k, r, x, z, fine) {
  const R = (a, b) => a + r() * (b - a);
  k.at(x, 0, z, r() * 6.283, () => {
    const put = pen(k), H = R(1.62, 1.86); k.cyl(0, 0, 0, .075, H, '#8a755c');
    // thân leo bám trụ
    for (let i = 0; i < (fine ? 5 : 2); i++) { const a0 = i * 1.26 + r(), tw = R(-.9, .9), pts = []; for (let j = 0; j <= 5; j++) { const a = a0 + tw * j / 5; pts.push(V(Math.cos(a) * .1, H * j / 5, Math.sin(a) * .1)); } sweep(put, pts, j => [0, 1, 2].map(() => [j % 2 ? .042 : .052, pick(r, ['#6f7a48', '#7d7a55', '#5f7a3e'])]), .1); }
    // tán cành: lớp trên vươn ngang, lớp dưới rủ gần chạm đất
    const n = fine ? 32 : 14, seg = fine ? 9 : 5, ends = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + R(-.25, .25), top = i % 3 === 0, reach = top ? R(.95, 1.5) : R(.5, 1.05), y0 = H - R(0, .18), rise = top ? R(.9, 1.5) : R(.7, 1.3), y1 = top ? R(1.15, 1.75) : R(.22, .95), sway = R(-.35, .35), g = pick(r, ['#3f7236', '#4d8540', '#5b9146', '#36652f', '#6a9c49']), edge = pick(r, ['#8db858', '#7aa94f', '#a3b85a']), pts = [];
      for (let j = 0; j <= seg; j++) { const t = j / seg, q = .06 + reach * (1 - (1 - t) ** 1.8), b = a + sway * t * t, y = y0 + rise * t - (y0 + rise - y1) * t ** 1.9; pts.push(V(Math.cos(b) * q, y, Math.sin(b) * q)); }
      const w = R(.062, .08) * (fine ? 1 : 1.2); sweep(put, pts, j => { const end = j === seg ? .25 : j === 0 ? .7 : 1, o = w * end * (j % 2 ? 1.12 : .86); return fine ? [[o, edge], [o * .34, g], [o, edge], [o * .34, g], [o, edge], [o * .34, g]] : [[o, edge], [o, g], [o, g]]; }, .35);
      ends.push([pts, top]);
    }
    // trái ở đầu cành và dọc cành
    const m = fine ? 17 + (r() * 6 | 0) : 5; for (let i = 0; i < m; i++) { const [pts] = ends[(i * 5 + 1) % ends.length], j = i % 3 === 2 ? Math.max(2, seg - 2 - (r() * 2 | 0)) : seg, p = pts[j], d = V().subVectors(pts[j], pts[j - 1]).normalize(); if (j < seg) d.set(p.x, .1, p.z).normalize(); d.y -= .25; fruit(put, r, p, d, R(.19, .24) * (fine ? 1 : 1.15), fine); }
  });
}
