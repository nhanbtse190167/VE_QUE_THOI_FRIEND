// Bộ khối dựng cảnh: gom mọi khối nhỏ vào vài mesh lớn để chạy nhẹ trên trình duyệt.
import * as THREE from 'three';

const flat = g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };
const smooth = g => (g.index ? g.toNonIndexed() : g);
const prism = () => { // mái dốc: đáy 1x1, cao 1, sống mái chạy theo trục x
  const g = new THREE.BufferGeometry(), a = [-.5, 0, .5], b = [.5, 0, .5], c = [.5, 0, -.5], d = [-.5, 0, -.5], e = [-.5, 1, 0], f = [.5, 1, 0];
  g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, f, a, f, e, c, d, e, c, e, f, b, c, f, d, a, e, a, d, c, a, c, b].flat(), 3));
  return g;
};
export const GEO = {
  box: flat(new THREE.BoxGeometry(1, 1, 1)),
  cyl: flat(new THREE.CylinderGeometry(.5, .5, 1, 10)),
  tube: smooth(new THREE.CylinderGeometry(.5, .5, 1, 16)),
  taper: smooth(new THREE.CylinderGeometry(.36, .5, 1, 14)),
  cone: flat(new THREE.ConeGeometry(.5, 1, 14)),
  ico: flat(new THREE.IcosahedronGeometry(.5, 1)),
  ball: smooth(new THREE.SphereGeometry(.5, 18, 12)),
  dome: smooth(new THREE.SphereGeometry(.5, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2)),
  ring: smooth(new THREE.TorusGeometry(.5, .13, 8, 20)),
  prism: flat(prism()),
};
// bản ít mặt cho người, xe đứng xa
const LOW = { ball: smooth(new THREE.SphereGeometry(.5, 9, 6)), tube: smooth(new THREE.CylinderGeometry(.5, .5, 1, 8)), taper: smooth(new THREE.CylinderGeometry(.36, .5, 1, 8)), dome: smooth(new THREE.SphereGeometry(.5, 10, 4, 0, Math.PI * 2, 0, Math.PI / 2)), ring: smooth(new THREE.TorusGeometry(.5, .13, 5, 12)) };

export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const V = new THREE.Vector3(), N = new THREE.Vector3(), M = new THREE.Matrix4(), L = new THREE.Matrix4(), NM = new THREE.Matrix3();
const Q = new THREE.Quaternion(), EU = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();

// Vật liệu "sáng đèn": màu đỉnh tự phát sáng theo uGlow (ngày thấp, đêm cao)
export const glow = { value: .2 };
export const solidMat = new THREE.MeshLambertMaterial({ vertexColors: true });
export const litMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffffff });
litMat.onBeforeCompile = s => {
  s.uniforms.uGlow = glow;
  s.fragmentShader = 'uniform float uGlow;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = vColor.rgb * uGlow;');
};

export class Kit {
  constructor(chunk = 0, low = false) { this.chunk = chunk; this.low = low; this.m = new THREE.Matrix4(); this.b = {}; this.walls = []; this.halos = []; this.pools = []; this.signs = []; this.wires = []; }
  at(x, y, z, ry, fn) { const old = this.m; this.m = old.clone().multiply(L.compose(P.set(x, y, z), Q.setFromEuler(EU.set(0, ry, 0)), S.set(1, 1, 1))); fn(this); this.m = old; }
  // như at nhưng thu nhỏ hoặc phóng to, dùng cho mô hình trên bản đồ
  mini(x, y, z, ry, s, fn) { const old = this.m; this.m = old.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s))); fn(this); this.m = old; }
  add(geo, x, y, z, sx, sy, sz, color, o = {}) {
    L.compose(P.set(x, y, z), Q.setFromEuler(EU.set(o.rx || 0, o.ry || 0, o.rz || 0)), S.set(sx, sy, sz));
    M.multiplyMatrices(this.m, L); NM.getNormalMatrix(M);
    const key = (o.lit ? 'lit' : 'solid') + (this.chunk ? '|' + Math.floor(M.elements[12] / this.chunk) : '');
    const b = this.b[key] || (this.b[key] = { p: [], n: [], c: [] });
    const src = (this.low && LOW[geo] || GEO[geo]).attributes, gp = src.position.array, gn = src.normal.array; C.set(color);
    for (let i = 0; i < gp.length; i += 3) {
      V.set(gp[i], gp[i + 1], gp[i + 2]).applyMatrix4(M); N.set(gn[i], gn[i + 1], gn[i + 2]).applyMatrix3(NM).normalize();
      b.p.push(V.x, V.y, V.z); b.n.push(N.x, N.y, N.z); b.c.push(C.r, C.g, C.b);
    }
    return this;
  }
  // tấm có hình tự vẽ trong mặt phẳng xy, dày về hai phía z; half(x) là nửa bề dày. flat: nằm ngang, dày xuống dưới. side ±1: chỉ một vách ở z = ±half(x), dày t vào trong
  poly(pts, half, color, o = {}) {
    const w = typeof half === 'function' ? half : () => half, key = (o.lit ? 'lit' : 'solid') + (this.chunk ? '|' + Math.floor(this.m.elements[12] / this.chunk) : ''), b = this.b[key] || (this.b[key] = { p: [], n: [], c: [] }); C.set(color);
    let q = pts.map(([x, y]) => new THREE.Vector2(x, y)); if (THREE.ShapeUtils.isClockWise(q)) q.reverse();
    const at = (v, s) => (o.flat ? new THREE.Vector3(v.x, (o.y || 0) + (s > 0 ? 0 : -2 * w(v.x)), -v.y) : new THREE.Vector3(v.x, v.y, o.side ? o.side * (w(v.x) - (s === o.side ? 0 : o.t)) : (o.z || 0) + s * w(v.x))).applyMatrix4(this.m);
    const tri = (a, c, d) => { N.subVectors(c, a).cross(V.subVectors(d, a)).normalize(); for (const v of [a, c, d]) { b.p.push(v.x, v.y, v.z); b.n.push(N.x, N.y, N.z); b.c.push(C.r, C.g, C.b); } };
    for (const [i, j, l] of THREE.ShapeUtils.triangulateShape(q, [])) { tri(at(q[i], 1), at(q[j], 1), at(q[l], 1)); tri(at(q[l], -1), at(q[j], -1), at(q[i], -1)); }
    q.forEach((a, i) => { const c = q[(i + 1) % q.length]; tri(at(a, 1), at(a, -1), at(c, -1)); tri(at(a, 1), at(c, -1), at(c, 1)); }); return this;
  }
  // thanh nối hai điểm a, b; h là bề dày theo mặt đứng, w là bề ngang
  beam(a, b, h, w, color, o = {}) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; return this.add('box', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.hypot(...d), h, w, color, { ...o, ry: Math.atan2(-d[2], d[0]), rz: Math.atan2(d[1], Math.hypot(d[0], d[2])) }); }
  // thân cong: ring(j) trả về vòng điểm [x, y, z] ngược chiều kim đồng hồ nhìn từ trên, color(j) là màu của đốt j
  loft(n, ring, color, lit = () => false) {
    let a = ring(0).map(p => new THREE.Vector3(...p)); for (let j = 1; j <= n; j++) {
      const c = ring(j).map(p => new THREE.Vector3(...p)), key = (lit(j) ? 'lit' : 'solid') + (this.chunk ? '|' + Math.floor(this.m.elements[12] / this.chunk) : ''), b = this.b[key] || (this.b[key] = { p: [], n: [], c: [] }); C.set(color(j)); NM.getNormalMatrix(this.m);
      const m = a.length; for (let i = 0; i < m; i++) { const q = (i + 1) % m, t = [a[i], a[q], c[q], a[i], c[q], c[i]]; N.subVectors(a[q], a[i]).cross(V.subVectors(c[q], a[i])).applyMatrix3(NM).normalize(); for (const v of t) { V.copy(v).applyMatrix4(this.m); b.p.push(V.x, V.y, V.z); b.n.push(N.x, N.y, N.z); b.c.push(C.r, C.g, C.b); } } a = c; }
    return this;
  }
  // khối hộp có đáy đặt tại y
  box(x, y, z, w, h, d, color, o) { return this.add('box', x, y + h / 2, z, w, h, d, color, o); }
  cyl(x, y, z, r, h, color, o) { return this.add('cyl', x, y + h / 2, z, r * 2, h, r * 2, color, o); }
  world(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.m); }
  // tường chắn (hộp thẳng trục), dùng cho va chạm và camera
  wall(x, z, w, d, h = 12, y = 0) {
    const a = this.world(x - w / 2, y, z - d / 2), b = this.world(x + w / 2, y + h, z + d / 2);
    this.walls.push({ x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z), y0: a.y, y1: b.y });
  }
  halo(x, y, z, size, color, lamp = false) { this.halos.push({ p: this.world(x, y, z), size, color, lamp }); }
  pool(x, z, r, color, y = .06) { this.pools.push({ p: this.world(x, y, z), r, color }); }
  // bảng hiệu: mặt hướng +z tại chỗ
  sign(text, x, y, z, w, h, o = {}) { this.signs.push({ text, w, h, o, m: this.m.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, 0)).setPosition(x, y, z)) }); }
  wire(a, b, sag, n = 1, spread = .3, rand = Math.random) {
    for (let k = 0; k < n; k++) { const o = (rand() - .5) * spread, oy = (rand() - .5) * spread * 1.6, s = sag * (.6 + rand() * .8); let q = null;
      for (let i = 0; i <= 10; i++) { const t = i / 10, v = this.world(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - s * 4 * t * (1 - t) + oy, a[2] + (b[2] - a[2]) * t + o); if (q) this.wires.push(q.x, q.y, q.z, v.x, v.y, v.z); q = v; } }
  }
  geometry(key) {
    const b = this.b[key], g = new THREE.BufferGeometry(); if (!b) return null;
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    return g;
  }
  group(shadow = true) {
    const grp = new THREE.Group();
    for (const key in this.b) { const lit = key.startsWith('lit'), me = new THREE.Mesh(this.geometry(key), lit ? litMat : solidMat); me.castShadow = shadow && !lit; me.receiveShadow = !lit; grp.add(me); }
    return grp;
  }
}

// Gom mọi bảng hiệu vào một tấm ảnh chung
export function buildSigns(signs) {
  const W = 4096, H = 2048, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), pos = [], uv = [], idx = []; let X = 0, Y = 0, row = 0;
  const cache = new Map();
  for (const s of [...signs].sort((a, b) => b.h * (b.o.res || 64) - a.h * (a.o.res || 64))) {
    const res = s.o.res || 64, w = Math.min(W, Math.round(s.w * res)), h = Math.round(s.h * res), id = [s.text, w, h, JSON.stringify(s.o)].join('|');
    let r = cache.get(id);
    if (!r) {
      if (X + w > W) { X = 0; Y += row + 2; row = 0; }
      if (Y + h > H) { console.warn('hết chỗ vẽ bảng hiệu', s.text); continue; }
      r = [X, Y, w, h]; cache.set(id, r); drawSign(c, s, X, Y, w, h); X += w + 2; row = Math.max(row, h);
    }
    const i = pos.length / 3;
    for (const [px, py] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) { V.set(px * s.w, py * s.h, 0).applyMatrix4(s.m); pos.push(V.x, V.y, V.z); uv.push((r[0] + (px + .5) * r[2]) / W, 1 - (r[1] + (.5 - py) * r[3]) / H); }
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .04 }));
}
function drawSign(c, s, x, y, w, h) {
  const { bg = '#c8201e', fg = '#ffe27a', sub, font = 'Be Vietnam Pro', weight = 800, border } = s.o;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); if (bg !== 'none') { c.fillStyle = bg; c.fillRect(x, y, w, h); }
  if (border) { c.strokeStyle = border; c.lineWidth = Math.max(2, h * .06); c.strokeRect(x + h * .05, y + h * .05, w - h * .1, h - h * .1); }
  const lines = s.text.split('\n').map(t => ({ t, k: 1 })); if (sub) lines.push({ t: sub, k: .5 });
  const total = lines.reduce((a, l) => a + l.k, 0); let fs = h * .74 / total / 1.02;
  for (const l of lines) { c.font = `${weight} ${fs * l.k}px "${font}", sans-serif`; const m = c.measureText(l.t).width; if (m > w * .9) fs *= w * .9 / m; }
  c.fillStyle = fg; c.textAlign = s.o.align || 'center'; c.textBaseline = 'middle'; let yy = y + h / 2 - fs * 1.12 * total / 2;
  for (const l of lines) { c.font = `${weight} ${fs * l.k}px "${font}", sans-serif`; yy += fs * 1.12 * l.k / 2; c.fillText(l.t, s.o.align === 'left' ? x + 2 : s.o.align === 'right' ? x + w - 2 : x + w / 2, yy + fs * .04); yy += fs * 1.12 * l.k / 2; }
  c.restore();
}

function radial() { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.45)'); g.addColorStop(.6, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv); }
export function buildGlows(halos, pools) {
  const tex = radial(), grp = new THREE.Group(), night = { value: 0 };
  const g = new THREE.BufferGeometry(), p = [], c = [], s = [];
  for (const h of halos) { p.push(h.p.x, h.p.y, h.p.z); C.set(h.color); c.push(C.r, C.g, C.b); s.push(h.size); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('size', new THREE.Float32BufferAttribute(s, 1));
  const scale = { value: 800 };
  const m = new THREE.ShaderMaterial({ uniforms: { t: { value: tex }, night, scale }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute float size;attribute vec3 color;uniform float scale;varying vec3 v;void main(){v=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_Position.z-=.004*gl_Position.w;gl_PointSize=min(400.,size*scale/-q.z);}',
    fragmentShader: 'uniform sampler2D t;uniform float night;varying vec3 v;void main(){gl_FragColor=vec4(v*texture2D(t,gl_PointCoord).a*night,1.);}' });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; grp.add(pts);
  const g2 = new THREE.BufferGeometry(), pp = [], uv = [], cc = [];
  for (const q of pools) { C.set(q.color); const a = [[-1, -1], [1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]]; for (const [u, v] of a) { pp.push(q.p.x + u * q.r, q.p.y, q.p.z + v * q.r); uv.push((u + 1) / 2, (v + 1) / 2); cc.push(C.r, C.g, C.b); } }
  g2.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); g2.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g2.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
  const pm = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  grp.add(new THREE.Mesh(g2, pm));
  return { group: grp, scale, set(v) { night.value = v; pm.opacity = v * .55; } };
}

// Mặt nước: phản chiếu màu trời, gợn sóng nhẹ
export function waterMat(sky, fog, T) {
  return new THREE.ShaderMaterial({ uniforms: { top: sky.top, mid: sky.mid, bot: sky.bot, sc: sky.sc, sd: sky.sd, fc: fog, T, near: { value: 80 }, far: { value: 520 }, dark: { value: 1 }, k: { value: 1 } },
    vertexShader: 'varying vec3 w;varying float dz;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 q=viewMatrix*p;dz=-q.z;gl_Position=projectionMatrix*q;}',
    fragmentShader: `varying vec3 w;varying float dz;uniform vec3 top,mid,bot,sc,sd,fc;uniform float T,near,far,k;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 p=w.xz*k;float fade=1./(1.+dz*dz*.0004*k);float a=n(p*.9+T*.35)-.5+n(p*2.3-T*.5)*.5-.25,b=n(p*.9+9.-T*.3)-.5+n(p*2.1+T*.45)*.5-.25;vec3 N=normalize(vec3(a*.2*fade,1.,b*.2*fade));vec3 V=normalize(cameraPosition-w),r=reflect(-V,N);float y=max(r.y,0.);
    vec3 s=mix(bot,mid,smoothstep(0.,.16,y));s=mix(s,top,smoothstep(.1,.62,y));float f=.18+.72*pow(1.-max(dot(N,V),0.),2.4);vec3 deep=mix(vec3(.12,.2,.17),mid*.5,.35);vec3 c=mix(deep,s,f);float g=pow(max(dot(r,normalize(sd)),0.),90.);c+=sc*g*1.3;c+=smoothstep(.62,.72,n(p*3.+T*.6))*fade*.045;
    gl_FragColor=vec4(mix(c,fc,smoothstep(near,far,dz)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
}
