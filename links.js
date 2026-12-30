// Đường nối giữa các tỉnh. Mỗi cổng: đứng ở [x, z], hướng đi ra ngoài [ox, oz], nửa bề rộng đường hw.
// Đi hết đường qua cổng thì sang tỉnh `to`, xuất hiện ở cổng nối ngược lại bên đó.
import * as P from './props.js';
export const LINKS = {
  saigon: [{ to: 'longan', text: 'Xuống Long An', at: [-203, 0], out: [-1, 0], hw: 10, on: 1 }],
  longan: [{ to: 'tiengiang', text: 'Xuống Tiền Giang', at: [-197, 0], out: [-1, 0], hw: 7, on: 1 }, { to: 'saigon', text: 'Về Sài Gòn', at: [197, 0], out: [1, 0], hw: 7 }],
  tiengiang: [{ to: 'cantho', text: 'Xuống Cần Thơ', at: [-497, 0], out: [-1, 0], hw: 7, on: 1 }, { to: 'longan', text: 'Về Long An', at: [197, 0], out: [1, 0], hw: 7 }],
  cantho: [{ to: 'baclieu', text: 'Xuống Bạc Liêu', at: [-197, 0], out: [-1, 0], hw: 7, on: 1 }, { to: 'tiengiang', text: 'Về Tiền Giang', at: [497, 0], out: [1, 0], hw: 7 }],
  baclieu: [{ to: 'camau', text: 'Xuống Cà Mau', at: [-197, 0], out: [-1, 0], hw: 7, on: 1 }, { to: 'cantho', text: 'Về Cần Thơ', at: [197, 0], out: [1, 0], hw: 7 }],
  camau: [{ to: 'baclieu', text: 'Về Bạc Liêu', at: [164, -61], out: [0, -1], hw: 3.6 }],
};
// khoảng cách còn lại tới cổng (âm là đã qua) và độ lệch ngang
export const gap = (l, x, z) => { const a = x - l.at[0], b = z - l.at[1]; return [-(a * l.out[0] + b * l.out[1]), Math.abs(a * l.out[1] - b * l.out[0])]; };
// chỗ xuất hiện khi vừa qua cổng: lùi vào trong, nằm bên phải đường
export function arrive(l) { const fx = -l.out[0], fz = -l.out[1], s = Math.min(5.2, l.hw * .5); return [l.at[0] + fx * 15 - fz * s, l.at[1] + fz * 15 + fx * s, Math.atan2(fx, fz)]; }
export function buildLinks(k, id) {
  for (const l of LINKS[id] || []) k.at(l.at[0], 0, l.at[1], Math.atan2(-l.out[0], -l.out[1]), () => {
    const p = l.hw + 1.5, w = Math.min(13, p * 2 - 1); for (const s of [-1, 1]) { k.box(s * p, 0, 0, .55, 7.9, .55, '#8f979d'); k.box(s * p, 0, 0, 1.1, .7, 1.1, '#d6d3ca'); k.wall(s * p, 0, 1.1, 1.1, 7); if (l.hw > 5) P.lantern(k, s * (p - .9), 6.6, .3, 1.5); }
    k.box(0, 7.4, 0, p * 2 + .6, .5, .6, '#8f979d'); k.box(0, 4.75, 0, w, 2.7, .3, '#0f6b45'); k.box(0, 4.75, -.02, w + .24, 2.7, .2, '#ffffff');
    k.sign('↑ ' + l.text.toUpperCase(), 0, 6.1, .17, w - .3, 2.4, { bg: '#0f6b45', fg: '#ffffff', sub: id === 'camau' ? 'ĐƯỜNG LÊN QUỐC LỘ 1' : 'QUỐC LỘ 1', res: 72 }); k.box(0, 4.68, .25, w, .1, .2, '#fff2c0', { lit: 1 }); k.halo(-w * .3, 4.7, .8, 5, '#fff0c0', true); k.halo(w * .3, 4.7, .8, 5, '#fff0c0', true); k.pool(0, 3, l.hw + 1, '#ffe0a0', .05);
  });
}
