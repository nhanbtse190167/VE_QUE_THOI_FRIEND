// Nhân vật và xe. Mọi thứ quay mặt về +z.
import * as THREE from 'three';
import { vf3 } from './vf3.js';
import { futa } from './futa.js';
import { sedan } from './sedan.js';
import { buyt } from './buyt.js';
import { tuanHung } from './tuanhung.js';
import { hao } from './hao.js';
import { vespa, vision, cub } from './tayga.js';
export { cub };
import { Kit } from './kit.js';

import { person, pose, still, HIP } from './nguoi.js';
export { person, pose, still, HIP };

export const CAST = {
  N: { shirt: '#2d5f94', shirt2: '#1c3f68', pants: '#39404d', style: 'part', jacket: true, backpack: '#3c5049', ridehat: '#d9452e', shoes: '#f3f0e8' },
  H: { fem: true, shirt: '#e6b437', shirt2: '#c9952a', pants: '#4a6b96', style: 'pony', hoodie: true, duffel: true, ridehat: '#d9452e', hair: '#2a1a14', skin: '#f0c09c', scale: .955 },
  Tan: { old: 1, shirt: '#8c2f36', collar: '#f1e6d2', pants: '#6b6350', shorts: true, shortSleeve: true, style: 'thin', skin: '#c98f66', shoes: '#c98f66', sole: '#2a5ea8' },
  Loan: { fem: true, shirt: '#6fa3c8', collar: '#ffffff', pants: '#2c2f3a', style: 'bun', hat: 'nonla', skin: '#dca47c', shortSleeve: true, scale: .95 },
};
Object.assign(CAST, {
  Khoa: { shirt: '#5d6d75', pants: '#2b2e35', style: 'short', skin: '#c98f66', shortSleeve: true, collar: '#46545b' },
  Sau: { old: 1, fem: true, shirt: '#7a4a8a', pants: '#1f1f24', style: 'bun', hair: '#d9d6d0', skin: '#d79d72', scale: .9 },
  Tham: { fem: true, shirt: '#d8453b', pants: '#2d3440', style: 'bun', skin: '#e0a880', shortSleeve: true, scale: .95 },
  Nam: { old: 1, shirt: '#8a6a3c', pants: '#3a3228', style: 'thin', hair: '#8d8a84', hat: 'nonla', skin: '#b87f58', scale: .97 },
  Phuc: { shirt: '#2c5f9e', pants: '#2b2e35', style: 'short', skin: '#dca47c', shortSleeve: true, collar: '#ffd23f' },
  Chin: { fem: true, shirt: '#3c8d7a', pants: '#1f1f24', style: 'bun', hat: 'nonla', skin: '#c98f66', scale: .95 },
  Tam: { old: 1, shirt: '#c9b48a', pants: '#4a4238', style: 'thin', hair: '#4a4540', hat: 'nonla', skin: '#a8714c' },
  Tu: { old: 1, shirt: '#b59a78', shortSleeve: 1, sleeve: '#1f1d22', vest: '#ff6a1f', hat: 'cap', shorts: 1, pants: '#2f9fa8', shoes: '#4a3a30', style: 'thin', hair: '#e6e3dc', skin: '#b87f58', scale: .95 },
  Ba: { old: 1, shirt: '#f0ead8', pants: '#3a4654', style: 'short', hair: '#6d6862', skin: '#c98f66', collar: '#d8cdb4' },
  Ma: { fem: true, shirt: '#c23a5a', pants: '#f3ead8', style: 'bun', hair: '#2f2621', skin: '#dca47c', scale: .95 },
  Noi: { old: 1, fem: true, shirt: '#6b3a6e', pants: '#1f1f24', style: 'bun', hair: '#f0eee8', skin: '#d79d72', scale: .87 },
  ChiGai: { fem: true, shirt: '#e87a9a', pants: '#ffffff', style: 'long', skin: '#eab88f', scale: .96 },
  EmTrai: { shirt: '#2fa58a', pants: '#3d4654', shorts: true, style: 'short', skin: '#dca47c', shortSleeve: true, scale: .88 },
});
const SHM = ['#1c1d21', '#e4e2dc', '#2b3a55', '#7a2b2f', '#5a6a4a', '#8d8f94', '#3f5f7d', '#b9a27c', '#40454d', '#a8452f'], SHF = ['#e9e4da', '#c26a7c', '#1f2024', '#7f9bb5', '#b23a3f', '#d9b98a', '#5e7f74', '#8a5a7a', '#e0c9c4', '#33415c'], PA = ['#23262d', '#4d4a45', '#34455e', '#1a1a1d', '#6a5f50', '#2c3a4d'];
export function extra(r) { const fem = r() > .5, S = fem ? SHF : SHM, old = r() > .86; return { fem, shirt: S[r() * S.length | 0], pants: PA[r() * PA.length | 0], style: fem ? (r() > .45 ? 'long' : 'bun') : old ? 'thin' : 'short', hair: old ? '#7d7972' : ['#17120f', '#221813', '#2d1f18'][r() * 3 | 0], old, shortSleeve: r() > .4, shorts: !fem && r() > .78, collar: r() > .7 ? '#e8e4da' : 0, bag: r() > .75, skin: ['#dda57e', '#cf9670', '#bf845e'][r() * 3 | 0], shoes: ['#e6e3da', '#26262a', '#6a4a36'][r() * 3 | 0], hat: r() > .88 ? 'nonla' : 0, scale: .94 + r() * .09 }; }
const wheel = (k, z, r = .29, x = 0) => { k.add('ring', x, r, z, r * 1.62, r * 1.62, r * 1.7, '#1b1b1d', { ry: Math.PI / 2 }); k.add('tube', x, r, z, r * 1.35, .025, r * 1.35, '#a9adb3', { rz: Math.PI / 2 }); };
// xe trắng là Vespa, xe đen là Vision, các màu khác là tay ga thường
export function scooter(k, c = '#b7262b', dusty) {
  if (c === '#e9e6de') return vespa(k); if (c === '#2a2d33') return vision(k);
  wheel(k, .62, .26); wheel(k, -.55, .26); const d = '#24262b';
  k.add('ball', 0, .52, -.38, .36, .42, .92, c); k.add('ball', 0, .82, -.32, .32, .17, .86, d); k.add('box', 0, .3, .1, .32, .1, .5, d); k.add('ball', 0, .66, .42, .46, .74, .2, c, { rx: -.3 }); k.add('ball', 0, .44, .62, .2, .16, .42, c);
  k.add('ball', 0, 1.03, .42, .4, .22, .24, c); k.add('ball', 0, .82, .55, .24, .13, .1, '#eaf4ff', { lit: 1 }); k.add('ball', 0, .68, -.82, .24, .1, .1, '#ff3a2a', { lit: 1 }); k.add('tube', 0, 1.09, .38, .04, .64, .04, d, { rz: Math.PI / 2 });
  for (const s of [-1, 1]) { k.add('tube', s * .25, 1.2, .4, .015, .22, .015, d); k.add('ball', s * .28, 1.31, .4, .13, .1, .03, d); } k.add('tube', -.17, .3, -.45, .1, .5, .1, '#8f949b', { rx: Math.PI / 2 });
  if (dusty) for (let i = 0; i < 7; i++) k.add('ball', Math.sin(i * 2.3) * .12, .7 + Math.cos(i * 1.7) * .1, -.6 + i * .1, .12, .05, .16, '#a79a86');
}
export function rider(k, r, load) { const o = extra(r); o.hat = 'helmet'; o.hatc = ['#c8302b', '#f0f0ea', '#2b2f36', '#3b6ea5', '#e5a32c'][r() * 5 | 0]; o.bars = 1; still(k, 0, -.22, 0, o, .42, .5);
  if (load === 1) { k.box(0, .945, -.78, .6, .42, .42, '#c9a36a'); k.box(0, 1.365, -.78, .5, .32, .36, '#4d6f94'); } if (load === 2) { k.add('ball', 0, 1.15, -.78, .7, .6, .6, '#f0b8c8'); k.cyl(0, .82, -.78, .16, .22, '#9a5a3c'); } if (load === 3) { const p = extra(r); p.hat = 'helmet'; p.hatc = '#e2d6be'; still(k, 0, -.66, 0, p, .42, .54); } }
export function car(k, c) { return c === 'vf3' ? vf3(k) : sedan(k, c); } // 'vf3', 'merc', 'hyundai' hoặc 'taxi'
export function coach(k, c, stripe, route) { // xe khách giường nằm; c là 'futa' thì dựng xe Phương Trang
  if (c === 'futa') return futa(k, route); if (c === 'buyt') return buyt(k); if (c === 'hao') return hao(k, route); if (c === 'tuanhung') return tuanHung(k, route);
  k.box(0, .45, 0, 2.5, 3, 11.2, c); k.box(0, 3.45, 0, 2.3, .18, 10.6, '#e8e8e4'); k.box(0, 1.0, 0, 2.54, .35, 11.22, stripe); k.box(0, .45, 0, 2.53, .3, 11.21, '#30343b');
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { k.box(s * 1.255, 1.55, -4.2 + i * 1.62, .03, .62, 1.42, '#26323e'); k.box(s * 1.255, 2.42, -4.2 + i * 1.62, .03, .62, 1.42, i % 3 ? '#26323e' : '#5a6b78'); }
  k.box(0, 1.35, 5.6, 2.2, 1.45, .06, '#24303b'); k.box(0, 2.95, 5.6, 1.9, .32, .07, '#111'); for (const s of [-.9, .9]) { k.box(s, .72, 5.6, .42, .2, .07, '#fff2cc', { lit: 1 }); k.box(s, .8, -5.6, .3, .4, .06, '#ff2d20', { lit: 1 }); k.box(s * 1.55, 2.1, 5.55, .1, .6, .18, '#222'); }
  for (const x of [-1.12, 1.12]) for (const z of [-3.3, 3.5]) k.add('tube', x, .5, z, 1, .32, 1, '#17181b', { rz: Math.PI / 2 });
}
