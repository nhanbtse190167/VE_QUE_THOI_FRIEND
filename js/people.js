// Nhân vật và xe. Mọi thứ quay mặt về +z.
import * as THREE from 'three';
import { vf3 } from './vf3.js';
import { futa } from './futa.js';
import { sedan } from './sedan.js';
import { buyt } from './buyt.js';
import { vespa, vision } from './tayga.js';
import { Kit } from './kit.js';

let LOWP = false; const part = fn => { const k = new Kit(0, LOWP); fn(k); return k.group(); };

// phần thân đứng yên: thân, đầu, tóc, phụ kiện
function torso(k, o) {
  const { skin = '#e9b48c', shirt = '#3f7fbf', shirt2, hair = '#1f1712', style = 'short', fem = false } = o;
  const w = fem ? .37 : .43;
  k.add('taper', 0, 1.02, 0, w * 1.12, .5, .3, shirt); k.add('ball', 0, 1.24, 0, w * .98, .2, .27, shirt); k.add('ball', 0, .8, 0, w * 1.02, .2, .3, o.hem || shirt);
  k.add('tube', 0, 1.33, 0, .13, .12, .13, skin);
  k.add('ball', 0, 1.53, 0, .45, .47, .43, skin);
  for (const s of [-1, 1]) {
    k.add('ball', s * .225, 1.51, -.01, .06, .1, .08, skin);
    k.add('ball', s * .088, 1.525, .196, .052, .075, .03, '#1a1210'); k.add('ball', s * .088 + .012, 1.545, .211, .016, .018, .01, '#ffffff');
    k.add('box', s * .09, 1.6, .2, .075, .014, .02, hair, { rz: s * .06 });
    k.add('ball', s * .14, 1.465, .17, .06, .032, .02, fem ? '#f09a86' : '#e09c78');
  }
  k.add('ball', 0, 1.485, .218, .036, .034, .03, skin); k.add('box', 0, 1.42, .2, .05, .014, .015, '#a34a3c'); for (const s of [-1, 1]) k.add('box', s * .034, 1.427, .197, .03, .014, .015, '#a34a3c', { rz: s * .6 });
  if (style === 'part') { // side part 7/3: đường ngôi lệch trái, phần lớn chải sang phải
    k.add('ball', 0, 1.585, -.045, .475, .42, .42, hair); 
    k.add('ball', -.075, 1.735, .07, .35, .15, .31, hair, { rz: .2 }); k.add('ball', -.17, 1.68, .1, .16, .15, .24, hair, { rz: .6 });
    k.add('ball', -.05, 1.705, .165, .29, .085, .11, hair, { rz: .24 });
    k.add('ball', .155, 1.695, .075, .15, .11, .29, hair, { rz: -.55 }); k.add('box', .085, 1.775, .06, .012, .02, .25, '#5a4334', { rz: -.1, rx: .12 });
  } else if (style === 'pony') {
    k.add('ball', 0, 1.585, -.04, .49, .43, .43, hair); k.add('ball', .09, 1.71, .11, .3, .13, .22, hair, { rz: -.35 }); k.add('ball', -.11, 1.7, .11, .24, .13, .21, hair, { rz: .45 });
    for (const s of [-1, 1]) k.add('ball', s * .215, 1.52, .1, .055, .27, .08, hair, { rz: s * .06 });
    k.add('ball', 0, 1.74, -.2, .13, .13, .12, '#d8342b');
  } else if (style === 'bun') { k.add('ball', 0, 1.585, -.04, .48, .42, .42, hair); k.add('ball', 0, 1.7, .08, .38, .13, .24, hair); k.add('ball', 0, 1.62, -.25, .18, .18, .16, hair); }
  else if (style === 'thin') { k.add('ball', 0, 1.56, -.07, .475, .36, .38, hair); k.add('box', 0, 1.445, .215, .12, .025, .02, hair); }
  else if (style === 'long') { k.add('ball', 0, 1.585, -.045, .49, .43, .43, hair); k.add('ball', 0, 1.7, .09, .39, .13, .22, hair); k.add('ball', 0, 1.36, -.14, .42, .5, .2, hair); }
  else { k.add('ball', 0, 1.59, -.045, .475, .41, .42, hair); k.add('ball', 0, 1.71, .08, .36, .12, .24, hair); }
  if (o.hat === 'nonla') { k.add('cone', 0, 1.8, 0, .78, .3, .78, '#e8d3a0'); }
  if (o.hat === 'helmet') { k.add('ball', 0, 1.62, -.02, .54, .46, .54, o.hatc || '#c8302b'); k.add('box', 0, 1.62, .24, .34, .03, .14, '#22262c'); }
  if (o.hat === 'cap') { k.add('dome', 0, 1.6, -.015, .5, .34, .48, o.hatc || '#f2f3f5'); k.add('tube', 0, 1.61, -.015, .5, .05, .48, '#dfe3e8'); k.add('box', 0, 1.6, -.29, .3, .03, .2, '#3b57a8', { rx: .16 }); k.add('ball', 0, 1.775, -.015, .05, .03, .05, '#dfe3e8'); }
  if (o.vest) { const v = o.vest; k.add('taper', 0, 1.0, 0, w * 1.24, .46, .39, v); k.add('ball', 0, 1.2, 0, w * 1.08, .2, .36, v); for (const s of [-1, 1]) { k.add('box', s * .105, 1.24, .13, .13, .2, .12, v, { rx: -.25, rz: s * .12 }); k.add('box', s * .12, 1.33, -.02, .1, .07, .26, v); k.add('box', s * .11, 1.14, .198, .1, .03, .02, '#e9edf0'); }
    k.add('box', 0, 1.02, .19, .022, .46, .03, '#23262b'); for (const y of [.88, 1.02]) { k.add('tube', 0, y, 0, w * 1.25, .035, .4, '#23262b'); k.add('box', 0, y, .208, .07, .05, .02, '#0f1113'); } k.add('box', 0, 1.13, -.196, .28, .05, .02, '#e9edf0'); }
  if (o.collar) { k.add('box', -.06, 1.29, .1, .1, .05, .06, o.collar, { rz: -.5 }); k.add('box', .06, 1.29, .1, .1, .05, .06, o.collar, { rz: .5 }); }
  if (o.jacket) { k.add('box', 0, 1.03, .145, .018, .44, .02, '#f4f1e6'); k.add('tube', 0, 1.29, 0, .22, .08, .2, shirt2); k.add('box', 0, 1.16, .125, .4, .045, .06, shirt2); for (const s of [-1, 1]) k.add('box', s * .12, .92, .15, .09, .014, .02, shirt2); }
  if (o.hoodie) { k.add('ring', 0, 1.29, -.03, .25, .22, .3, shirt, { rx: 1.25 }); k.add('ball', 0, 1.24, -.16, .3, .22, .16, shirt2); k.add('box', 0, .92, .15, .22, .13, .03, shirt2); for (const s of [-1, 1]) k.add('box', s * .045, 1.17, .145, .012, .14, .012, '#ffffff'); }
  if (o.backpack) {
    k.add('box', 0, 1.06, -.27, .42, .52, .24, o.backpack); k.add('dome', 0, 1.32, -.27, .42, .16, .24, o.backpack); k.add('box', 0, .96, -.41, .32, .24, .06, '#26343f'); k.add('box', 0, 1.2, -.395, .32, .02, .02, '#e8b53a');
    k.add('box', 0, .74, -.27, .46, .13, .15, '#7a8b5c'); for (const s of [-1, 1]) { k.add('box', s * .14, 1.13, .13, .05, .3, .03, '#26343f'); k.add('box', s * .14, 1.29, -.03, .05, .03, .3, '#26343f'); }
    k.add('dome', .29, .96, -.3, .27, .24, .27, '#d9452e'); k.add('box', .33, 1.02, -.21, .06, .015, .07, '#c9c2b8');
  }
  if (o.duffel) { k.add('tube', .3, .82, -.06, .27, .56, .27, '#8c3b52', { rx: Math.PI / 2 }); for (const z of [-.2, .08]) k.add('tube', .3, .82, z, .28, .04, .28, '#5e2438', { rx: Math.PI / 2 }); k.add('box', .02, 1.1, .135, .045, .56, .02, '#5e2438', { rz: -.72 }); k.add('box', .02, 1.1, -.15, .045, .56, .02, '#5e2438', { rz: -.72 }); }
}
function arm(k, o, s) { const sl = o.shortSleeve; k.add('ball', 0, 0, 0, .14, .14, .14, o.shirt); k.add('tube', 0, -.13, 0, .115, .26, .12, o.shirt); k.add('tube', 0, -.35, 0, .095, .22, .1, o.sleeve ? o.sleeve : sl ? o.skin || '#e9b48c' : o.shirt); k.add('ball', 0, -.25, 0, .11, .11, .11, o.sleeve ? o.sleeve : sl ? o.skin || '#e9b48c' : o.shirt); k.add('ball', 0, -.49, .01, .1, .12, .1, o.skin || '#e9b48c'); }
function leg(k, o) { const sh = o.shorts; k.add('tube', 0, -.17, 0, .165, .36, .18, o.pants); k.add('tube', 0, -.5, 0, sh ? .1 : .135, .38, sh ? .11 : .145, sh ? o.skin || '#e9b48c' : o.pants); k.add('ball', 0, -.72, .05, .13, .12, .27, o.shoes || '#f1efe8'); k.add('box', 0, -.78, .05, .13, .035, .27, o.sole || '#3a3a3a'); }

export function person(o, low = false) {
  LOWP = low;
  const g = new THREE.Group(), w = o.fem ? .215 : .25, P = {};
  const piv = (x, y, z, fn) => { const p = part(fn); p.position.set(x, y, z); g.add(p); return p; };
  P.body = part(k => torso(k, o)); g.add(P.body);
  P.la = piv(w, 1.2, 0, k => arm(k, o, 1)); P.ra = piv(-w, 1.2, 0, k => arm(k, o, -1)); P.ll = piv(.1, .8, 0, k => leg(k, o)); P.rl = piv(-.1, .8, 0, k => leg(k, o));
  if (o.style === 'pony') P.tail = piv(0, 1.74, -.24, k => { k.add('ball', 0, -.03, -.05, .15, .17, .15, o.hair || '#1f1712'); k.add('ball', 0, -.27, -.08, .15, .5, .13, o.hair || '#1f1712'); k.add('cone', 0, -.55, -.07, .1, .22, .09, o.hair || '#1f1712', { rx: Math.PI }); });
  g.userData = P; g.scale.setScalar(o.scale || 1); return g;
}
export function pose(g, mode, t, speed = 0) {
  const p = g.userData, s = Math.sin(t * (speed > 3 ? 11 : 7.5)), a = Math.min(1, speed / 3.2) * (speed > 3 ? .85 : .6);
  if (mode === 'ride') { p.ll.rotation.set(-1.15, 0, .12); p.rl.rotation.set(-1.15, 0, -.12); p.la.rotation.set(-1.05, 0, .12); p.ra.rotation.set(-1.05, 0, -.12); p.body.rotation.x = .06; }
  else { p.ll.rotation.set(s * a, 0, 0); p.rl.rotation.set(-s * a, 0, 0); p.la.rotation.set(-s * a * .9, 0, .09); p.ra.rotation.set(s * a * .9, 0, -.09); p.body.rotation.x = speed > 3 ? .08 : 0; p.body.position.y = Math.abs(s) * a * .05 + Math.sin(t * 2) * .006;
    if (mode === 'wave') p.ra.rotation.set(0, 0, -2.6 + Math.sin(t * 6) * .25); }
  if (p.tail) p.tail.rotation.set(-.1 - a * .35 - Math.abs(s) * a * .2, 0, s * a * .2);
}
export const CAST = {
  N: { shirt: '#2f73b8', shirt2: '#1d4a80', pants: '#39404d', style: 'part', jacket: true, backpack: '#3f5a52', shoes: '#f3f0e8' },
  H: { fem: true, shirt: '#f5bf2f', shirt2: '#dd9f18', pants: '#4a6b96', style: 'pony', hoodie: true, duffel: true, hair: '#2a1a14', skin: '#f0c09c', scale: .955 },
  Tan: { shirt: '#8c2f36', collar: '#f1e6d2', pants: '#6b6350', shorts: true, shortSleeve: true, style: 'thin', skin: '#c98f66', shoes: '#c98f66', sole: '#2a5ea8' },
  Loan: { fem: true, shirt: '#6fa3c8', collar: '#ffffff', pants: '#2c2f3a', style: 'bun', hat: 'nonla', skin: '#dca47c', shortSleeve: true, scale: .95 },
};
Object.assign(CAST, {
  Khoa: { shirt: '#5d6d75', pants: '#2b2e35', style: 'short', skin: '#c98f66', shortSleeve: true, collar: '#46545b' },
  Sau: { fem: true, shirt: '#7a4a8a', pants: '#1f1f24', style: 'bun', hair: '#d9d6d0', skin: '#d79d72', scale: .9 },
  Tham: { fem: true, shirt: '#d8453b', pants: '#2d3440', style: 'bun', skin: '#e0a880', shortSleeve: true, scale: .95 },
  Nam: { shirt: '#8a6a3c', pants: '#3a3228', style: 'thin', hair: '#8d8a84', hat: 'nonla', skin: '#b87f58', scale: .97 },
  Phuc: { shirt: '#2c5f9e', pants: '#2b2e35', style: 'short', skin: '#dca47c', shortSleeve: true, collar: '#ffd23f' },
  Chin: { fem: true, shirt: '#3c8d7a', pants: '#1f1f24', style: 'bun', hat: 'nonla', skin: '#c98f66', scale: .95 },
  Tam: { shirt: '#c9b48a', pants: '#4a4238', style: 'thin', hair: '#4a4540', hat: 'nonla', skin: '#a8714c' },
  Tu: { shirt: '#b59a78', shortSleeve: 1, sleeve: '#1f1d22', vest: '#ff6a1f', hat: 'cap', shorts: 1, pants: '#2f9fa8', shoes: '#4a3a30', style: 'thin', hair: '#e6e3dc', skin: '#b87f58', scale: .95 },
  Ba: { shirt: '#f0ead8', pants: '#3a4654', style: 'short', hair: '#6d6862', skin: '#c98f66', collar: '#d8cdb4' },
  Ma: { fem: true, shirt: '#c23a5a', pants: '#f3ead8', style: 'bun', hair: '#2f2621', skin: '#dca47c', scale: .95 },
  Noi: { fem: true, shirt: '#6b3a6e', pants: '#1f1f24', style: 'bun', hair: '#f0eee8', skin: '#d79d72', scale: .87 },
  ChiGai: { fem: true, shirt: '#e87a9a', pants: '#ffffff', style: 'long', skin: '#eab88f', scale: .96 },
  EmTrai: { shirt: '#2fa58a', pants: '#3d4654', shorts: true, style: 'short', skin: '#dca47c', shortSleeve: true, scale: .88 },
});
const SH = ['#d8453b', '#f0f0ea', '#3c8d7a', '#e59a3c', '#5b6fb5', '#c76a8a', '#8aa35a', '#3d4654'], PA = ['#2d3440', '#5a5348', '#3f5470', '#1f1f24'];
export function extra(r) { const fem = r() > .5; return { fem, shirt: SH[r() * SH.length | 0], pants: PA[r() * PA.length | 0], style: fem ? (r() > .4 ? 'long' : 'bun') : 'short', shortSleeve: r() > .4, skin: ['#e9b48c', '#d79d72', '#c98f66'][r() * 3 | 0], hat: r() > .86 ? 'nonla' : 0, scale: .92 + r() * .1 }; }
// người đứng yên, nướng thẳng vào cảnh
export function still(k, x, z, ry, o, sit = 0, y = 0) {
  if (!sit && y < 1) { k.wall(x, z, .42, .42, 1.7, y); k.walls.at(-1).man = 1; } // người đứng: không cho đi xuyên qua, nhưng không cản máy quay
  k.soft(() => k.at(x, y - (sit ? .8 - sit : 0), z, ry, () => {
    torso(k, o); const w = o.fem ? .215 : .25;
    const put = (px, py, rx, fn) => { const old = k.m; k.m = old.clone().multiply(new THREE.Matrix4().makeRotationX(rx).setPosition(px, py, 0)); fn(); k.m = old; };
    if (o.bars) { for (const s of [-1, 1]) { const old = k.m; k.m = old.clone().multiply(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(s * .08, -.23, .42).normalize())).setPosition(s * w, 1.2, 0)); arm(k, o); k.m = old; } } // hai tay cầm ghi đông
    else put(w, 1.2, sit ? -.6 : .05, () => arm(k, o)); if (o.grip && sit) { const old = k.m; k.m = old.clone().multiply(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(...o.grip).normalize())).setPosition(-w, 1.2, 0)); arm(k, o); k.m = old; }
    else if (o.thumb) { // tay phải đưa ngón cái
      const sk = o.skin; k.add('ball', -w, 1.2, 0, .14, .14, .14, o.shirt); k.beam([-w, 1.21, 0], [-w - .14, .99, .1], .12, .12, o.shirt); k.add('ball', -w - .14, .98, .1, .11, .11, .11, sk); k.beam([-w - .14, .98, .1], [-w - .17, 1.2, .24], .09, .09, sk);
      k.add('ball', -w - .175, 1.26, .27, .12, .12, .13, sk); k.add('tube', -w - .16, 1.35, .26, .042, .13, .042, sk); for (let i = 0; i < 4; i++) k.add('ball', -w - .13, 1.22 + i * .027, .315, .08, .03, .05, sk);
    } else if (!o.bars) put(-w, 1.2, sit ? -.6 : -.1, () => arm(k, o));
    if (sit) for (const s of [-.1, .1]) { k.add('tube', s, .78, .2, .16, .42, .17, o.pants, { rx: Math.PI / 2 }); k.add('tube', s, .78 - sit / 2, .4, .12, sit, .13, o.shorts ? o.skin : o.pants); k.add('ball', s, .84 - sit, .46, .12, .11, .25, '#4a3a30'); }
    else { put(.1, .8, 0, () => leg(k, o)); put(-.1, .8, 0, () => leg(k, o)); }
  }));
}

const wheel = (k, z, r = .29, x = 0) => { k.add('ring', x, r, z, r * 1.62, r * 1.62, r * 1.7, '#1b1b1d', { ry: Math.PI / 2 }); k.add('tube', x, r, z, r * 1.35, .025, r * 1.35, '#a9adb3', { rz: Math.PI / 2 }); };
export function cub(k, c = '#2f7d6b') {
  wheel(k, .62); wheel(k, -.58); const cream = '#efe4c8';
  k.add('box', 0, .36, 0, .16, .2, .5, '#8d9197'); k.add('tube', .1, .33, .12, .17, .3, .17, '#6f747b', { rx: Math.PI / 2 });
  k.add('box', 0, .5, .18, .13, .13, .5, c, { rx: .5 }); k.add('ball', 0, .6, -.34, .27, .32, .72, c); k.add('ball', 0, .86, -.3, .29, .15, .72, '#2a2320');
  k.add('box', 0, .62, .42, .48, .5, .05, cream, { rx: -.28 }); k.add('ball', 0, .5, .62, .17, .24, .48, c); k.add('tube', 0, .8, .53, .07, .6, .07, c, { rx: -.38 });
  k.add('ball', 0, 1.05, .5, .23, .22, .28, c); k.add('ball', 0, 1.05, .63, .16, .16, .08, '#fff1c0', { lit: 1 }); k.add('tube', 0, 1.1, .42, .035, .62, .035, '#c9ccd0', { rz: Math.PI / 2 });
  for (const s of [-1, 1]) { k.add('tube', s * .32, 1.1, .4, .055, .13, .055, '#222', { rz: Math.PI / 2 }); k.add('tube', s * .27, 1.23, .44, .015, .26, .015, '#c9ccd0'); k.add('ball', s * .29, 1.36, .44, .13, .11, .03, '#c9ccd0'); }
  k.add('box', 0, .77, -.78, .3, .03, .34, '#b8bcc2'); k.add('ball', 0, .62, -.78, .12, .1, .08, '#ff3a2a', { lit: 1 }); k.add('tube', -.15, .28, -.45, .075, .7, .075, '#c5c8cd', { rx: Math.PI / 2 }); k.add('box', 0, .45, -.9, .2, .15, .02, '#f7f7f2');
}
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
// xe màu đỏ là VF3, các màu khác là xe con thường
export function car(k, c) { if (c === 'vf3') return vf3(k); if (c === 'merc' || c === 'hyundai') return sedan(k, c); k.box(0, .3, 0, 1.75, .55, 4.2, c); k.add('box', 0, 1.13, -.2, 1.55, .56, 2.3, '#27313c'); k.box(0, 1.38, -.2, 1.5, .08, 2, c); for (const x of [-.78, .78]) for (const z of [-1.3, 1.3]) k.add('tube', x, .32, z, .64, .24, .64, '#17181b', { rz: Math.PI / 2 }); for (const s of [-.6, .6]) { k.box(s, .55, 2.1, .35, .16, .04, '#fff2cc', { lit: 1 }); k.box(s, .6, -2.12, .35, .14, .04, '#ff2d20', { lit: 1 }); } }
export function coach(k, c, stripe, route) { // xe khách giường nằm; c là 'futa' thì dựng xe Phương Trang
  if (c === 'futa') return futa(k, route); if (c === 'buyt') return buyt(k);
  k.box(0, .45, 0, 2.5, 3, 11.2, c); k.box(0, 3.45, 0, 2.3, .18, 10.6, '#e8e8e4'); k.box(0, 1.0, 0, 2.54, .35, 11.22, stripe); k.box(0, .45, 0, 2.53, .3, 11.21, '#30343b');
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { k.box(s * 1.255, 1.55, -4.2 + i * 1.62, .03, .62, 1.42, '#26323e'); k.box(s * 1.255, 2.42, -4.2 + i * 1.62, .03, .62, 1.42, i % 3 ? '#26323e' : '#5a6b78'); }
  k.box(0, 1.35, 5.6, 2.2, 1.45, .06, '#24303b'); k.box(0, 2.95, 5.6, 1.9, .32, .07, '#111'); for (const s of [-.9, .9]) { k.box(s, .72, 5.6, .42, .2, .07, '#fff2cc', { lit: 1 }); k.box(s, .8, -5.6, .3, .4, .06, '#ff2d20', { lit: 1 }); k.box(s * 1.55, 2.1, 5.55, .1, .6, .18, '#222'); }
  for (const x of [-1.12, 1.12]) for (const z of [-3.3, 3.5]) k.add('tube', x, .5, z, 1, .32, 1, '#17181b', { rz: Math.PI / 2 });
}
