// Khung chạy chung: tải một tỉnh, cho đi bộ, chạy xe, đi ghe, đổi giờ trong ngày và xem bản đồ bao quát.
import * as THREE from 'three';
import { makeGauge } from './dongho.js';
import { makeMirrors } from './guong.js';
import { Kit, buildSigns, buildGlows, solidMat, litMat, worldMat, glow, rng, waterMat } from './kit.js';
import { noiseU, NOISE } from './noise.js';
import { person, pose, CAST, cub, scooter, rider, car, coach, extra, HIP, still as sit } from './people.js';
import { makePost } from './post.js';
import { makeAir } from './hat.js';
import { makeWake } from './wake.js';
import { ghe, voLai, bicycle } from './parts.js';
import saigon from './saigon.js';
import longan from './longan.js';
import tiengiang from './tiengiang.js';
import cantho from './cantho.js';
import baclieu from './baclieu.js';
import camau from './camau.js';
import { LINKS, gap, arrive, buildLinks } from './links.js';
import map, { PROV, ROUTE, INFO, infoText } from './map.js';

const REGIONS = { saigon, longan, tiengiang, cantho, baclieu, camau, map };
// các loại xe, ghe người chơi lái được
const RIDES = {
  cub: { name: 'xe Cub', max: 13, rad: .55, seat: [0, .04, -.24], make: k => cub(k, undefined, undefined, true) },
  bike: { name: 'xe đạp', max: 7, rad: .5, seat: [0, .1, -.28], make: k => bicycle(k) },
  ghe: { name: 'ghe', boat: 1, max: 6, wake: { back: 4.6, half: 1.1, top: 12 }, rad: 1.6, seat: [0, -.28, 2.4], y: -.3, make: k => ghe(k, rng(3), 'khom', { l: 9, w: 2.5 }) },
  volai: { name: 'vỏ lãi', boat: 1, max: 12, rad: 1.1, seat: [0, -.4, .55], y: -.2, tilt: .05, lift: .12, wake: { back: 4.6, half: .72, top: 12 }, driver: 'Tu', make: k => { voLai(k); }, crew: k => sit(k, .12, -1.86, -1.15, { ...CAST.Tu, grip: [-.62, -.62, .48] }, .5, .3) },
};
const $ = id => document.getElementById(id), TAU = Math.PI * 2;
const cv = $('view'), renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .1, 3200); scene.fog = new THREE.Fog('#fff', 80, 520);
const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight(); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .06;
Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 320 }); sun.shadow.radius = .09; scene.add(hemi, sun, sun.target);
const spots = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight('#ffb870', 0, 22, 1.6); scene.add(l); return l; });

// ---- bầu trời
const skyU = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sc: { value: new THREE.Color() }, sd: { value: new THREE.Vector3() }, dem: { value: 0 }, T: { value: 0 }, ...noiseU };
const fogU = { value: scene.fog.color }, timeU = { value: 0 };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
  vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform vec3 top,mid,bot,sc,sd;uniform float dem,T;${NOISE}
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(bot,mid,smoothstep(0.,.16,y));c=mix(c,top,smoothstep(.1,.62,y));float s=max(dot(v,normalize(sd)),0.);
  c+=sc*(pow(s,7.)*.28+smoothstep(.9988,.9993,s)*1.4*(1.-dem));vec2 g=v.xz/(y+.35)*90.,gi=floor(g);float st=h(gi);c+=vec3(.8,.85,1.)*dem*step(.985,st)*smoothstep(.32,.05,length(fract(g)-.5))*smoothstep(.05,.3,y)*(.3+st*40.-39.4);vec3 q=vec3(v.xz/(y+.16)*1.5+T*.012,T*.01);q.xy+=(vec2(fbm(q*.8+5.),fbm(q*.8+23.))-.5)*1.5;float n0=fbm(q),n1=fbm(q+vec3(normalize(sd.xz+.001)*.16,0.)),k=smoothstep(.49,.68,n0)*smoothstep(.02,.2,y),lt=clamp(.5+(n0-n1)*4.5,0.,1.);vec3 cl=mix(mix(mid,bot,.55)*.8,mix(bot,sc,.5)*1.12,lt);c=mix(c,cl,k*.72);gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` })); sky.renderOrder = -1; scene.add(sky);
// ---- bầu trời HDR: vẽ bầu trời ra khối ảnh số thực rồi lọc theo độ nhám, dùng làm ánh sáng nền và phản chiếu cho mọi vật
const envU = { gnd: { value: new THREE.Color() } }, envScene = new THREE.Scene(); let pmrem, envRT = null, envOn = true, envDirty = true, envWait = 0;
envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { ...skyU, ...envU },
  vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform vec3 top,mid,bot,sc,sd,gnd;uniform float T;${NOISE}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(bot,mid,smoothstep(0.,.16,y));c=mix(c,top,smoothstep(.1,.62,y));float s=max(dot(v,normalize(sd)),0.);float n=fbm(vec3(v.xz/(y+.16)*1.5,1.));c=mix(c,mix(bot,sc,.5)*1.3,smoothstep(.49,.68,n)*smoothstep(.02,.2,y)*.6);
  c+=sc*(pow(s,7.)*.4+pow(s,90.)*5.);c=mix(c,gnd,smoothstep(.02,-.12,v.y));gl_FragColor=vec4(c,1.);}` })));
function bakeSky(dt) {
  if (!envOn) return; envWait -= dt; if (!envDirty || (envRT && envWait > 0)) return; envWait = .35; envDirty = false; pmrem ||= new THREE.PMREMGenerator(renderer);
  envU.gnd.value.copy(now.hg).multiplyScalar(.2 + .16 * Math.min(1, now.si / 3)); const old = envRT; envRT = pmrem.fromScene(envScene, .01, .1, 100); scene.environment = envRT.texture; old?.dispose();
}
const TIMES = {
  day: { top: '#2f86d8', mid: '#8fcaf0', bot: '#e9f0e6', sc: '#fff0c8', sd: [-.35, .8, .5], si: 3.1, hs: '#dcecff', hg: '#c9b294', hi: 2.1, glow: .12, night: 0, fog: '#d3e2e2', ex: .92, far: '#a9c6dc', vl: .0048, sat: 1.12, con: .2, gs: [-.014, .002, .022], gh: [.022, .01, -.02] },
  dusk: { top: '#4a4f94', mid: '#ee8258', bot: '#ffcf8c', sc: '#ffb066', sd: [-.86, .3, .36], si: 2.9, hs: '#d9bcd0', hg: '#c4977a', hi: 2.5, glow: .7, night: .5, fog: '#e6a27c', ex: .9, far: '#b98c93', vl: .0062, sat: 1.1, con: .24, gs: [-.008, -.004, .034], gh: [.036, .008, -.034] },
  night: { top: '#070d26', mid: '#1c2450', bot: '#4d3c5e', sc: '#8fa8e8', sd: [.5, .7, -.4], si: .75, hs: '#7486cc', hg: '#6a5260', hi: 1.9, glow: 1.05, night: 1, fog: '#2a2645', ex: 1.05, far: '#2c3358', vl: .004, sat: 1.1, con: .16, gs: [-.012, .004, .03], gh: [.045, .014, -.03] },
};
const now = {}; let want, farMat, glows;
const mix = (a, b, t) => a + (b - a) * t;
function setTime(id, snap) { want = TIMES[id]; state.time = id; for (const b of document.querySelectorAll('[data-time]')) b.setAttribute('aria-pressed', b.dataset.time === id); if (snap) light(1); }
function light(t) {
  if (Math.abs((now.ex ?? 9) - want.ex) + Math.abs((now.night ?? 9) - want.night) + Math.abs((now.si ?? 9) - want.si) > .004) envDirty = true;
  for (const k of ['top', 'mid', 'bot', 'sc', 'hs', 'hg', 'fog', 'far']) (now[k] || (now[k] = new THREE.Color(want[k]))).lerp(new THREE.Color(want[k]), t);
  for (const k of ['si', 'hi', 'glow', 'night', 'ex', 'vl', 'sat', 'con']) now[k] = now[k] === undefined ? want[k] : mix(now[k], want[k], t);
  for (const k of ['sd', 'gs', 'gh']) now[k] = (now[k] || new THREE.Vector3(...want[k])).lerp(new THREE.Vector3(...want[k]), t);
  for (const k of ['top', 'mid', 'bot', 'sc']) skyU[k].value.copy(now[k]); skyU.sd.value.copy(now.sd).normalize(); skyU.dem.value = now.night > .6 ? (now.night - .6) * 2.5 : 0;
  scene.fog.color.copy(now.fog); hemi.color.copy(now.hs); hemi.groundColor.copy(now.hg); hemi.intensity = now.hi * (envOn ? .38 + now.night * .16 : 1) * (orbit ? 1 + now.night * .7 : 1); sun.color.copy(now.sc); sun.intensity = now.si; glow.value = now.glow; renderer.toneMappingExposure = now.ex;
  if (glows) glows.set(now.night, tier === 'cao'); if (farMat) farMat.emissive.copy(now.far).multiplyScalar(.55 * Math.max(.06, Math.min(1, (Math.min(...(R.far1 || [[1e5, 0]]).map(q => Math.hypot(q[0] - cam.position.x, q[1] - cam.position.z))) - 60) / 240)));
}

// ---- trạng thái
const state = { blur: true, who: 'N', time: 'dusk', region: 'saigon', mode: 'walk' };
let R, world, walls = [], lamps = [], waters = [], blades = null, rides = [], cur = null, traffic = [], walkers = [], npcs = [], hero;
const pos = new THREE.Vector3(); let face = 0, speed = 0, yaw = 0, pitch = .24, dist = 6.2, orbit = null, T = 0;

function setHero(id) {
  const old = hero; state.who = id; hero = person(CAST[id]); if (old) { hero.position.copy(old.position); old.parent?.remove(old); old.traverse(o => o.geometry?.dispose()); } scene.add(hero);
  for (const b of document.querySelectorAll('[data-who]')) b.setAttribute('aria-pressed', b.dataset.who === id); hero.visible = !R.isMap; if (cur) mount(); showNpcs();
}
const mirrors = makeMirrors(renderer);
let odo = 69692.3; // số km trên đồng hồ xe Cub
function addRide(t, at) { const d = RIDES[t], b = new Kit(); d.make(b); const obj = b.group(); if (b.signs.length) obj.add(buildSigns(b.signs, 512, 256)); world.add(obj); let gauge = null; if (t === 'cub') { gauge = makeGauge(); gauge.position.set(0, 1.185, .385); gauge.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, .72, .694), new THREE.Vector3(0, .694, -.72))); gauge.show(0, odo, 1, 0); obj.add(gauge); obj.add(gauge.mirror = mirrors.glass()); } let crew = null; if (d.crew) { const c = new Kit(); d.crew(c); crew = c.group(); crew.visible = false; obj.add(crew); } const r = { t, d, obj, gauge, crew, home: [...at], at: [...at], lean: 0 }; rides.push(r); return r; }
function showNpcs() { for (const n of npcs) n.p.visible = !n.only || n.only === state.who; }
function mount() { state.mode = 'ride'; cur.obj.add(hero); hero.position.set(...cur.d.seat); hero.position.y += .8 - HIP * hero.scale.y; hero.rotation.set(0, 0, 0); pose(hero, 'ride', 0, 0, cur.d.boat ? 'boat' : 'grip'); }
// người chèo rời ghe thì đứng ở bờ gần đó; ghe trôi giữa rạch thì cả hai về bến
function ashore(r) { const n = npcs.find(q => q.who === r.d.driver); if (!n) return; const free = (x, z) => ground(x, z) !== null && !walls.some(w => w.y0 < 2 && x > w.x0 - .4 && x < w.x1 + .4 && z > w.z0 - .4 && z < w.z1 + .4); let s = null; if (Math.hypot(r.at[0] - r.home[0], r.at[1] - r.home[1]) > 9) { for (let q = 2; q < 9 && !s; q += .5) for (let i = 0; i < 24; i++) { const a = i * TAU / 24, x = r.at[0] + Math.cos(a) * q, z = r.at[1] + Math.sin(a) * q; if (free(x, z) && Math.hypot(x - pos.x, z - pos.z) > 1.6 && npcs.every(o => o === n || Math.hypot(x - o.at[0], z - o.at[1]) > 1.2)) { s = [x, z, a]; break; } } if (!s) r.at = [...r.home]; } n.at = s || [...n.home]; n.p.position.set(n.at[0], ground(n.at[0], n.at[1]) || 0, n.at[1]); n.p.rotation.y = n.at[2]; }
function park() { const was = cur; if (cur) cur.at = [pos.x, pos.z, face]; cur = null; state.mode = 'walk'; speed = 0; if (was && eyes()) pitch = ahead(); scene.add(hero); if (was?.d.driver) { was.crew.visible = false; ashore(was); } }
// bờ gần nhất để bước lên khi đang ở trên ghe
function shore() { for (let q = 1.2; q < 5.5; q += .5) for (let i = 0; i < 20; i++) { const a = i * TAU / 20, x = pos.x + Math.cos(a) * q, z = pos.z + Math.sin(a) * q; if (ground(x, z) !== null) return [x, z]; } return null; }
function nearest() { let best = null, d = 1e9; for (const r of rides) { const q = Math.hypot(pos.x - r.at[0], pos.z - r.at[1]); if (q < d) { d = q; best = r; } } return [best, d]; }
const reach = r => r.d.boat ? 5.4 : 2.6;
function getOn(r) { cur = r; pos.set(r.at[0], 0, r.at[1]); face = r.at[2]; yaw = face + Math.PI; speed = 0; mount(); if (eyes()) pitch = ahead(); if (r.crew) r.crew.visible = true; }
function act() {
  if (orbit) return;
  if (cur) { if (cur.d.boat) { const q = shore(); if (!q) return note('Ghé sát bến rồi mới lên bờ được.'); const r = cur; park(); pos.set(q[0], ground(...q), q[1]); push(pos, .3); if (r.d.driver) ashore(r); } else { const x = pos.x + Math.cos(face) * .9, z = pos.z - Math.sin(face) * .9; park(); if (ground(x, z) !== null) { pos.x = x; pos.z = z; } } return; }
  const [r, d] = nearest(); if (!r) return; if (d < reach(r)) return getOn(r);
  let x = r.at[0] - 1.1, z = r.at[1] + .6; if (r.d.boat) { pos.set(r.at[0], 0, r.at[1]); [x, z] = shore() || [x, z]; } pos.set(x, ground(x, z) || 0, z); face = Math.atan2(r.at[0] - x, r.at[1] - z); yaw = face + Math.PI + .3; snapCam = true;
}
function go(p) { if (orbit) $('note').hidden = true; fly = null; orbit = null; park(); pos.set(p.at[0], ground(p.at[0], p.at[1]) || 0, p.at[1]); face = p.at[2]; if (p.ride !== undefined) { const r = rides[p.ride]; if (p.to) r.at = [...p.to]; getOn(r); } yaw = face + Math.PI; pitch = eyes() ? ahead() : p.pitch ?? .2; dist = (innerWidth < innerHeight && p.tall) || (p.dist ?? 6.2); speed = 0; snapCam = true; mark(p.id); showCard(null); }
let noteT = 0; function note(t, ms = 2600) { $('note').textContent = t; $('note').classList.toggle('low', !!orbit); $('note').hidden = false; clearTimeout(noteT); noteT = setTimeout(() => { $('note').hidden = true; }, ms); }
function mark(id) { for (const b of document.querySelectorAll('[data-place]')) b.setAttribute('aria-pressed', b.dataset.place === id); }
let snapCam = true;

const wake = makeWake(scene), air = makeAir(scene, timeU);
// chấm xanh trên đầu NPC nói chuyện được, để phân biệt với người qua đường
function npcDot() { const g = new THREE.Group(), b = (r, c, side) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color: c, side, fog: false, toneMapped: false })); g.add(m); }; b(.085, '#2fe06a', THREE.FrontSide); b(.108, '#0b3d1f', THREE.BackSide); return g; }
function instanced(make, n) { const k = new Kit(0, true); make(k); const g = new THREE.Group(); g.items = []; for (const key in k.b) { const me = new THREE.InstancedMesh(k.geometry(key), key === 'lit' ? litMat : solidMat, n); me.castShadow = key !== 'lit'; me.frustumCulled = false; g.add(me); } if (k.signs.length) { const s = buildSigns(k.signs, 1024, 512), me = new THREE.InstancedMesh(s.geometry, s.material, n); me.frustumCulled = false; g.add(me); } return g; }
function load(id) {
  say(null); wake.clear(); if (world) { park(); scene.remove(world); world.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); for (const m of [o.material].flat()) if (m && m !== solidMat && m !== litMat && m !== worldMat && m !== mirrors.mat) { m.map?.dispose(); m.uniforms?.t?.value?.dispose?.(); m.dispose(); } }); }
  farMat = null; blades = null; fw.clear();
  R = REGIONS[id]; state.region = id; world = new THREE.Group(); scene.add(world);
  const k = new Kit(70, true); R.build(k); buildLinks(k, id); world.add(k.group()); world.add(buildSigns(k.signs)); walls = k.walls; nears = []; world.traverse(o => { if (o.userData.near) nears.push(o); }); lights = R.makeLights?.() || null; if (lights) world.add(lights.group);
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(k.wires, 3)); world.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: '#1d1b20' })));
  air.load(k.em); glows = buildGlows(k.halos, k.pools); world.add(glows.group); lamps = k.halos.filter(h => h.lamp);
  R.extra?.(world); waters = (R.waters || []).map(([x, z, w, d, y = -.42]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), waterMat(skyU, fogU, timeU)); m.material.uniforms.k.value = R.waterScale || 1; m.position.set(x, y, z); world.add(m); return m; });
  if (R.turbines?.length) { const b = new Kit(); for (let i = 0; i < 3; i++) { const a = i * TAU / 3; b.add('box', -Math.sin(a) * 11, Math.cos(a) * 11, 0, 1.3, 22, .3, '#fbfbf9', { rz: a }); } b.add('ball', 0, 0, 0, 2.2, 2.2, 1.6, '#e9ebe9'); blades = new THREE.InstancedMesh(b.geometry('solid'), solidMat, R.turbines.length); blades.frustumCulled = false; blades.castShadow = true; world.add(blades); }
  if (R.isMap) { const b = new Kit(); R.mover(b); mover = b.group(); world.add(mover); } else mover = null;
  if (R.far) { const f = new Kit(); R.far(f); farMat = new THREE.MeshStandardMaterial({ vertexColors: true, fog: false, roughness: 1 }); for (const key in f.b) world.add(new THREE.Mesh(f.geometry(key), key === 'lit' ? new THREE.MeshStandardMaterial().copy(litMat) : farMat)); world.children.slice(-1)[0].material.onBeforeCompile = litMat.onBeforeCompile; world.children.slice(-1)[0].material.fog = false; }
  // xe cộ chạy trên đường
  const r = rng(7), kinds = [], COL = ['#b7262b', '#2a2d33', '#e9e6de', '#2c5f9e', '#1f6f5c', '#7a7f86'];
  for (let i = 0; i < 6; i++) kinds.push({ t: 'bike', g: instanced(b => { (i % 3 ? scooter : cub)(b, COL[i]); rider(b, r, i % 4); }, R.lanes?.length > 9 ? 46 : 30) });
  for (const c of ['merc', 'hyundai', 'vf3', 'taxi', 'taxi']) kinds.push({ t: 'car', g: instanced(b => car(b, c), R.lanes?.length > 9 ? 18 : 12) });
  for (const c of [['futa'], ['buyt']]) kinds.push({ t: 'car', bus: 1, g: instanced(b => coach(b, ...c), R.lanes?.length > 9 ? 9 : 6) });
  for (const q of kinds) { q.n = 0; world.add(q.g); } traffic = [];
  const [a, b] = R.range || [-200, 200], bk = kinds.filter(q => q.t === 'bike'), ck = kinds.filter(q => q.t === 'car');
  for (const l of R.lanes || []) for (const [t, n] of [[bk, l.bikes], [ck, l.cars]]) for (let i = 0; i < n; i++) { const q = t[r() * t.length | 0]; if (q.n >= q.g.children[0].instanceMatrix.count) continue; const [a0, b0] = l.range || [a, b], Z = l.ax === 'z'; if (Z && q.bus) continue; traffic.push({ q, i: q.n++, Z, u: a0 + (i + r() * .6) * (b0 - a0) / n, w: l.z + (q.t === 'bike' ? (r() - .5) * 1.1 : 0), a: a0, b: b0, stops: R.stopsOf?.(l) || [], get x() { return this.Z ? this.w : this.u; }, get z() { return this.Z ? this.u : this.w; }, get hx() { return this.Z ? this.half : this.len / 2; }, get hz() { return this.Z ? this.len / 2 : this.half; }, dir: l.dir, v: l.v * (.85 + r() * .3), s: l.v, len: q.bus ? 11.7 : q.t === 'car' ? 4.7 : 2, half: q.bus ? 1.34 : q.t === 'car' ? .95 : .42, l }); }
  for (const q of kinds) for (const m of q.g.children) m.count = q.n;
  walkers = []; for (const [x0, x1, z, n] of R.walkers || []) for (let i = 0; i < n; i++) { const p = person(extra(r), true); world.add(p); walkers.push({ p, x0, x1, x: x0 + r() * (x1 - x0), z: z + (r() - .5) * 1.6, d: r() > .5 ? 1 : -1, v: 1 + r() * .5, o: r() * 9 }); }
  npcs = (R.npc || []).map(n => { const p = person(CAST[n.who]); p.position.set(n.at[0], n.y || 0, n.at[1]); p.rotation.y = n.at[2]; world.add(p); const dot = npcDot(); p.add(dot); return { ...n, p, dot, home: [...n.at] }; });
  rides = []; for (const r of R.rides || [{ t: 'cub', at: R.cub }]) addRide(r.t, r.at);
  hero.visible = !R.isMap; showNpcs(); setPins(); cv.setAttribute('aria-label', 'Cảnh 3D ' + R.name);
  for (const b of document.querySelectorAll('[data-region]')) b.setAttribute('aria-pressed', b.dataset.region === id);
  $('placesec').hidden = !!R.isMap; $('placehead').textContent = 'Địa điểm ở ' + R.name; $('places').innerHTML = R.places.map(p => `<button data-place="${p.id}">${p.name}</button>`).join('') + '<button data-place="tren">Nhìn từ trên</button>'; $('when').textContent = R.when;
}

// ---- va chạm
function push(p, rad) { for (const w of walls) { if (w.up ? p.y < w.y0 - .4 : w.y0 > 2 || (p.y > 2.6 && w.y1 < p.y + .1)) continue; if (w.ride && state.mode !== 'ride') continue; const cx = Math.max(w.x0, Math.min(p.x, w.x1)), cz = Math.max(w.z0, Math.min(p.z, w.z1)), dx = p.x - cx, dz = p.z - cz, d = dx * dx + dz * dz; if (d >= rad * rad) continue; if (d > 1e-6) { const q = Math.sqrt(d); p.x = cx + dx / q * rad; p.z = cz + dz / q * rad; } else { const e = [p.x - w.x0, w.x1 - p.x, p.z - w.z0, w.z1 - p.z], m = e.indexOf(Math.min(...e)); if (m === 0) p.x = w.x0 - rad; else if (m === 1) p.x = w.x1 + rad; else if (m === 2) p.z = w.z0 - rad; else p.z = w.z1 + rad; } }
  const b = R.bounds; p.x = Math.max(b[0], Math.min(b[1], p.x)); p.z = Math.max(b[2], Math.min(b[3], p.z)); }
// thân xe đang chạy và người đứng, người đi bộ đều là vật cứng với người chơi
function solid(p, rad) {
  for (const t of traffic) { const dx = p.x - t.x, dz = p.z - t.z, ex = t.hx + rad - Math.abs(dx), ez = t.hz + rad - Math.abs(dz); if (ex <= 0 || ez <= 0) continue; if (ez < ex) p.z += ez * (dz < 0 ? -1 : 1); else p.x += ex * (dx < 0 ? -1 : 1); }
  const round = (x, z) => { const dx = p.x - x, dz = p.z - z, m = rad + .26, d = Math.hypot(dx, dz); if (d >= m) return; if (d < 1e-4) { p.x += m; return; } p.x = x + dx / d * m; p.z = z + dz / d * m; };
  for (const n of npcs) if (n.p.visible) round(n.at[0], n.at[1]); for (const w of walkers) round(w.x, w.z);
}
// giữ người trên bờ, giữ ghe dưới nước, cho trượt dọc mép
function hold(p, ox, oz, boat) { const ok = (x, z) => boat ? R.water(x, z) : ground(x, z) !== null; if (ok(p.x, p.z)) return; if (ok(p.x, oz)) p.z = oz; else if (ok(ox, p.z)) p.x = ox; else { p.x = ox; p.z = oz; } }
function rayWalls(o, d, max) { let best = max; for (const w of walls) { if (w.man) continue; let t0 = 0, t1 = best; for (const [a, v, lo, hi] of [[o.x, d.x, w.x0 - .15, w.x1 + .15], [o.y, d.y, w.y0, w.y1], [o.z, d.z, w.z0 - .15, w.z1 + .15]]) { if (Math.abs(v) < 1e-6) { if (a < lo || a > hi) { t0 = 1e9; break; } continue; } let p = (lo - a) / v, q = (hi - a) / v; if (p > q) [p, q] = [q, p]; t0 = Math.max(t0, p); t1 = Math.min(t1, q); if (t0 > t1) break; } if (t0 <= t1 && t0 > .02 && t0 < best) best = t0; } return best; }

// ---- điều khiển
const keys = {}, joy = { x: 0, y: 0 };
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey) return; keys[e.code] = 1; if (/Arrow|Space/.test(e.code) && e.target.tagName !== 'BUTTON') e.preventDefault(); if (e.code === 'KeyE' && !e.repeat) act(); if (e.code === 'KeyC' && !e.repeat) setHero(state.who === 'N' ? 'H' : 'N'); if (e.code === 'KeyV' && !e.repeat && !R.isMap) { setView(state.view === 1 ? 3 : 1); note(state.view === 1 ? 'Góc nhìn thứ nhất' : 'Góc nhìn thứ ba'); } if (e.code === 'KeyM' && !e.repeat) enter(R.isMap ? lastRegion : 'map'); });
addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
// kéo một ngón: xoay khi chơi, dời bản đồ khi nhìn từ trên. Hai ngón hoặc chuột phải: xoay và phóng.
const ptr = new Map(); let drag = 0, moved = 0;
const zoom = k => { if (orbit) { orbit.d = Math.max(orbit.min, Math.min(orbit.max, orbit.d * k)); fly = null; orbit.auto = 0; } else if (!eyes()) dist = Math.max(2.4, Math.min(16, dist * k)); };
// góc nhìn thứ nhất: máy quay nằm ở mắt nhân vật; nhìn từ trên và bản đồ thì luôn dùng máy quay riêng
const eyes = () => state.view === 1 && !orbit;
function lens() { const f = (innerWidth < innerHeight ? 70 : 58) + (eyes() ? 10 : 0); if (cam.fov !== f) { cam.fov = f; cam.updateProjectionMatrix(); } }
const ahead = () => cur && !cur.d.boat ? .24 : .05; // lái xe thì cúi nhẹ để thấy đồng hồ
function setBlur(v) { state.blur = v; for (const b of document.querySelectorAll('[data-blur]')) b.setAttribute('aria-pressed', (b.dataset.blur === '1') === v); }
function setView(v) { state.view = v; for (const b of document.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', +b.dataset.view === v); if (R.isMap) return; if (orbit) { orbit = null; fly = null; mark(''); $('note').hidden = true; } yaw = face + Math.PI; pitch = v === 1 ? ahead() : .2; snapCam = true; }
const spin = (dx, dy) => { yaw -= dx * .0055; pitch = Math.max(orbit ? .3 : eyes() ? -1.1 : -.12, Math.min(orbit ? 1.5 : 1.1, pitch + dy * .004)); };
const pan = (dx, dy) => { const q = 2 * orbit.d * Math.tan(cam.fov * Math.PI / 360) / innerHeight, s = Math.sin(yaw), c = Math.cos(yaw), v = q / Math.max(.45, Math.sin(pitch)), b = R.bounds; orbit.x = Math.max(b[0], Math.min(b[1], orbit.x - dx * q * c - dy * v * s)); orbit.z = Math.max(b[2], Math.min(b[3], orbit.z + dx * q * s - dy * v * c)); fly = null; };
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('pointerdown', e => { ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, turn: e.button === 2 || e.shiftKey }); drag = ptr.size; moved = 0; cv.setPointerCapture(e.pointerId); cv.focus(); });
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (orbit) orbit.auto = 0; moved += Math.abs(dx) + Math.abs(dy);
  if (ptr.size > 1) { const o = [...ptr].find(([i]) => i !== e.pointerId)[1], l0 = Math.hypot(p.x - o.x, p.y - o.y), l1 = Math.hypot(e.clientX - o.x, e.clientY - o.y), a = Math.atan2(e.clientY - o.y, e.clientX - o.x) - Math.atan2(p.y - o.y, p.x - o.x); if (l0 > 10 && l1 > 10) zoom(l0 / l1); if (orbit) { yaw += Math.atan2(Math.sin(a), Math.cos(a)); pan(dx / 2, dy / 2); } }
  else if (orbit && !p.turn) pan(dx, dy); else spin(dx, dy);
  p.x = e.clientX; p.y = e.clientY;
});
for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { ptr.delete(e.pointerId); drag = ptr.size; if (drag || t !== 'pointerup') return; if (R.isMap) { if (moved < 5) showCard(null); } else if (moved < 10 && e.button === 0) { const n = pick(e.clientX, e.clientY, e.pointerType !== 'mouse'); say(n === talk ? null : n); } });
cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') cv.style.cursor = !drag && pick(e.clientX, e.clientY) ? 'pointer' : ''; });
cv.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * .001)); }, { passive: false });
const pad = $('pad'), nub = $('nub'); const jm = e => { const b = pad.getBoundingClientRect(); let x = (e.clientX - b.left) / b.width * 2 - 1, y = (e.clientY - b.top) / b.height * 2 - 1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy.x = x; joy.y = y; nub.style.transform = `translate(${x * 34}px,${y * 34}px)`; };
pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); jm(e); }); pad.addEventListener('pointermove', e => { if (pad.hasPointerCapture(e.pointerId)) jm(e); }); for (const t of ['pointerup', 'pointercancel']) pad.addEventListener(t, () => { joy.x = joy.y = 0; nub.style.transform = ''; });
for (const b of document.querySelectorAll('[data-blur]')) b.addEventListener('click', () => setBlur(b.dataset.blur === '1'));
for (const b of document.querySelectorAll('[data-tier]')) b.addEventListener('click', () => { auto = false; setTier(b.dataset.tier); });
const menu = on => { $('menu').hidden = !on; $('menubtn').setAttribute('aria-expanded', on); };
document.addEventListener('pointerdown', e => { if (!e.target.closest('#menu,#menubtn')) menu(false); });
addEventListener('keydown', e => { if (e.code === 'Escape' && !$('menu').hidden) { menu(false); $('menubtn').focus(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (b.id === 'menubtn') menu($('menu').hidden); if (d.time) setTime(d.time); if (d.who) { setHero(d.who); menu(false); } if (d.region) enter(d.region, d.at || ''); if (d.view) { setView(+d.view); menu(false); } if (d.region || d.place) menu(false); if (d.place === 'tren') above(); else if (d.place) go(R.places.find(p => p.id === d.place));
  if (d.zoom && orbit) fly = { x: orbit.x, z: orbit.z, d: Math.max(orbit.min, Math.min(orbit.max, orbit.d * (d.zoom === '+' ? .65 : 1.5))), p: pitch }; if (d.tilt && orbit) fly = { x: orbit.x, z: orbit.z, d: orbit.d, p: pitch > 1.2 ? .75 : 1.5, y: 0 }; if (d.fit && orbit) { fly = d.fit === 'vn' ? { ...fitAll(), p: 1.2, y: 0 } : { ...fitTrip(), p: .95, y: 0 }; showCard(null); } if (b.id === 'act') act(); b.blur();
});

// ---- nhìn từ trên và bản đồ
addEventListener('blur', () => menu(false));
let fly = null, mover = null, lastRegion = 'saigon', pins = [];
const fitAll = () => { const t = 2 * Math.tan(cam.fov * Math.PI / 360); return { x: 170, z: -1090, d: Math.max(3560 / t, 1900 / t / cam.aspect) }; }, fitTrip = () => ({ x: 10, z: 10, d: innerWidth < innerHeight ? 800 : 470 });
function above() { park(); fly = null; orbit = { x: R.aerial[0], z: R.aerial[2], d: R.aerial[3], auto: R.isMap ? 0 : 1, min: R.isMap ? 26 : 30, max: R.isMap ? 4200 : 330 }; pitch = R.isMap ? 1.2 : .72; yaw = R.isMap ? 0 : R.aerial[4] ?? .7; lens(); if (R.isMap) Object.assign(orbit, fitAll()); snapCam = true; mark('tren'); showCard(null); setPins(); note(R.isMap ? 'Bấm tên tỉnh để xem thông tin. Tên màu đỏ là nơi chơi được' : 'Kéo để di chuyển, bấm vào tên để tới đó', 5000); }
function enter(id, at) {
  const land = () => R.isMap ? above() : go(R.places.find(p => p.id === at) || R.places[0]); if (id === state.region) return land();
  $('load').textContent = id === 'map' ? 'Đang mở bản đồ...' : `Đang tới ${REGIONS[id].name}...`; $('load').hidden = false;
  setTimeout(() => { load(id); setTime(R.time, true); if (!R.isMap) lastRegion = id; land(); $('load').hidden = true; hud(); }, 40);
}
// chạy qua cổng cuối đường: sang tỉnh kế, giữ nguyên xe đang chạy
let moving = false;
function travel(l) {
  if (moving) return; moving = true; const from = state.region, t = cur && !cur.d.boat ? cur.t : '', v = speed; $('load').textContent = `Đang ${l.text[0].toLowerCase() + l.text.slice(1)}...`; $('load').hidden = false;
  setTimeout(() => {
    load(l.to); setTime(R.time, true); lastRegion = l.to; const at = arrive(LINKS[l.to].find(q => q.to === from)); go({ id: '', at, pitch: .16, dist: 6.6 });
    if (t) { const r = rides.find(q => q.t === t) || addRide(t, at); r.at = [...at]; getOn(r); speed = Math.min(v, 8); snapCam = true; } for (const o of traffic) if (Math.abs(o.x - at[0]) < 16) o.u += o.dir * 34; moving = false; $('load').hidden = true; hud(); note(`Đã tới ${R.name}. ${R.when}.`, 4000);
  }, 40);
}
function checkLinks() {
  let best = null; if (!orbit && !moving && !cur?.d.boat) for (const l of LINKS[state.region] || []) { const [d, s] = gap(l, pos.x, pos.z); if (d < 0 && s < l.hw + 4) return travel(l); if (d < 75 && s < 16 && Math.sin(face) * l.out[0] + Math.cos(face) * l.out[1] > .3) best = [l, d]; }
  const e = $('exit'); e.hidden = !best; if (best) e.textContent = `${best[0].text} · ${Math.max(1, Math.round(best[1]))} m`;
}
function setPins() {
  const box = $('pins'); box.textContent = ''; const list = R.isMap ? R.pins : R.places.filter(p => !p.to).map(p => ({ x: p.at[0], y: 4, z: p.at[1], text: p.name, kind: 'spot', go: p })); if (!R.isMap) list.unshift({ x: pos.x, y: 3, z: pos.z, text: 'Bạn ở đây', kind: 'me' }, ...(LINKS[R.id] || []).map(l => ({ x: l.at[0], y: 9, z: l.at[1], text: l.text, kind: 'spot link', link: l })));
  pins = list.map(p => { const el = document.createElement(p.kind.startsWith('town') || p.kind === 'me' ? 'span' : 'button'); el.className = 'pin ' + p.kind; el.textContent = p.kind === 'prov' && p.region === lastRegion ? p.text + ' · Bạn ở đây' : p.text; el.hidden = true; if (el.tagName === 'BUTTON') el.onclick = () => { if (p.link) return travel(p.link); if (p.go) return go(p.go); showCard(p); fly = { x: p.x, z: p.z, d: Math.min(orbit.d, p.d || (p.kind === 'prov' ? 130 : 62)), p: Math.min(pitch, p.kind === 'info' ? .9 : .75) }; }; box.append(el); if (p.kind === 'prov' && p.region === lastRegion) p = { ...p, max: 0 }; let dot = null, arm = null; if (R.isMap && (p.kind === 'prov' || p.kind === 'info')) { arm = document.createElement('i'); arm.className = 'arm'; dot = document.createElement('i'); dot.className = 'dot ' + p.kind; box.prepend(arm, dot); arm.hidden = dot.hidden = true; } return { ...p, el, dot, arm, w: 0 }; });
}
function showCard(p) { $('card').hidden = !p; R.mark?.(p?.vn, p?.kind === 'prov' ? .7 : 1.8); if (!p) return; const v = PROV.find(q => q.id === p.region), b = $('cardgo'); $('cardname').textContent = p.name || p.text; $('cardgo').hidden = !v; $('cardtext').textContent = p.kind === 'info' ? `${infoText(p.vn)}\n\n${INFO[p.vn][5]}` : p.kind === 'prov' ? (p.vn ? infoText(p.vn) + '\n\n' : '') + 'Trong game: ' + v.text : `${v.name}. ${REGIONS[v.id].when}.`; if (!v) return; b.dataset.region = p.region; b.dataset.at = p.place || ''; b.textContent = p.place ? 'Vào chỗ này' : 'Vào ' + v.name; }
// các chỗ thử đặt nhãn quanh chấm: sát chấm trước, đông quá thì đẩy ra xa và kéo một đường chỉ
const AROUND = [[0, -1, 9], [1, 0, 10], [-1, 0, 10], [0, 1, 9]]; for (const q of [16, 30, 48, 70, 95, 125, 160, 200]) for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + q; AROUND.push([Math.cos(a), Math.sin(a), q]); }
// hướng kéo nhãn khi nhìn cả nước, tính theo màn hình cao 900 điểm: miền Bắc nhiều tỉnh nhỏ nên xếp ra hai bên
const PULL = { 'An Giang': [-112, 0], 'Đồng Tháp': [-8, -20], 'Tây Ninh': [-8, -21], 'Vĩnh Long': [52, 4], 'Lai Châu': [-60, -22], 'Điện Biên': [-66, -8], 'Lào Cai': [-75, -66], 'Sơn La': [-72, 10], 'Tuyên Quang': [-52, -72], 'Thái Nguyên': [-4, -88], 'Cao Bằng': [74, -46], 'Lạng Sơn': [84, -36], 'Bắc Ninh': [106, -28], 'Quảng Ninh': [70, -3], 'Hải Phòng': [98, 12], 'Hưng Yên': [100, 32], 'Ninh Bình': [92, 49], 'Hà Nội': [-104, 60], 'Phú Thọ': [-100, 28], 'Thanh Hóa': [-84, 50], 'Nghệ An': [-76, 46], 'Hà Tĩnh': [-70, 40] };
let farPins = null;
function placePins() {
  const box = $('pins'); box.hidden = !orbit; if (!orbit) return; const used = [], W = innerWidth, H = innerHeight, far = !!R.isMap && orbit.d > 900; if (far !== farPins) { farPins = far; box.classList.toggle('far', far); for (const p of pins) p.w = 0; }
  const list = [...pins].sort((a, b) => !!b.dot - !!a.dot); for (const p of list) { P3.set(p.x, p.y, p.z).project(cam); p.sx = (P3.x + 1) / 2 * W; p.sy = (1 - P3.y) / 2 * H; p.on = P3.z < 1 && p.sx > 6 && p.sx < W - 6 && p.sy > (far ? 6 : 90) && p.sy < H - (far ? 6 : 60) && (!p.max || orbit.d < p.max) && (!p.min || orbit.d > p.min); if (p.dot) { p.dot.hidden = !p.on; if (p.on) { p.dot.style.transform = `translate(${p.sx.toFixed(1)}px,${p.sy.toFixed(1)}px)`; used.push([p.sx - 4, p.sy - 4, p.sx + 4, p.sy + 4]); } } }
  if (far) for (const id of ['menubtn', 'zoom', 'card', 'head']) { const e = $(id); if (e && !e.hidden) { const b = e.getBoundingClientRect(); used.push([b.left, b.top, b.right, b.bottom]); } }
  for (const p of list) {
    let bx, by, on = p.on, pick = null; if (on) { if (!p.w) { p.el.hidden = false; p.w = p.el.offsetWidth; p.h = p.el.offsetHeight; } on = false;
      const free = g => !used.some(u => bx < u[2] + g && bx + p.w > u[0] - g && by < u[3] + g && by + p.h > u[1] - g), at = c => { if (c.length > 3) { bx = p.sx + c[3] - p.w / 2; by = p.sy + c[4] - p.h / 2; return bx > 2 && by > 2 && bx + p.w < W - 2 && by + p.h < H - 2; } bx = p.sx + c[0] * (c[2] + p.w / 2) - p.w / 2; by = p.sy + c[1] * (c[2] + p.h / 2) - p.h / 2; return bx > 2 && by > 2 && bx + p.w < W - 2 && by + p.h < H - 2; };
      if (p.dot) { const pl = far && PULL[p.vn], h0 = pl && Math.max(.6, H / 900); for (const c of [...(pl ? [[0, 0, 99, pl[0] * h0, pl[1] * h0]] : []), ...(p.last ? [p.last] : []), ...AROUND]) if (at(c) && free(c === p.last ? 0 : 2)) { pick = c; on = true; break; } p.last = pick; } else { bx = p.sx - p.w / 2; by = p.sy - p.h; on = free(3); }
      if (on) used.push([bx, by, bx + p.w, by + p.h]); }
    p.el.hidden = !on; if (on) p.el.style.transform = `translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`;
    if (p.arm) { const a = on && pick[2] > 14; p.arm.hidden = !a; if (a) { const tx = Math.max(bx, Math.min(p.sx, bx + p.w)), ty = Math.max(by, Math.min(p.sy, by + p.h)); p.arm.style.width = Math.hypot(tx - p.sx, ty - p.sy).toFixed(1) + 'px'; p.arm.style.transform = `translate(${p.sx.toFixed(1)}px,${p.sy.toFixed(1)}px) rotate(${Math.atan2(ty - p.sy, tx - p.sx).toFixed(3)}rad)`; } }
  }
}
// ---- mưa
const rainG = new THREE.BufferGeometry(); { const r = rng(4), p = [], e = []; for (let i = 0; i < 1400; i++) { const x = r() * 40, y = r() * 18, z = r() * 40; p.push(x, y, z, x, y, z); e.push(0, 1); } rainG.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); rainG.setAttribute('e', new THREE.Float32BufferAttribute(e, 1)); }
const rain = new THREE.LineSegments(rainG, new THREE.ShaderMaterial({ uniforms: { T: timeU, c: { value: new THREE.Vector3() }, a: { value: 0 } }, transparent: true, depthWrite: false,
  vertexShader: 'attribute float e;uniform float T;uniform vec3 c;void main(){vec2 q=mod(position.xz-c.xz,40.)-20.;gl_Position=projectionMatrix*viewMatrix*vec4(c.x+q.x+e*.06,c.y-7.+mod(position.y-T*22.,18.)+e*.55,c.z+q.y,1.);}',
  fragmentShader: 'uniform float a;void main(){gl_FragColor=vec4(.6,.73,1.,a);\n#include <colorspace_fragment>\n}' })); rain.frustumCulled = false; scene.add(rain);
// ---- pháo hoa giao thừa
const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), q = g.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(.35, '#ffffffcc'); q.addColorStop(1, '#ffffff00'); g.fillStyle = q; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
const fwN = 9, fwM = 130, fwP = new Float32Array(fwN * fwM * 3).fill(-999), fwC = new Float32Array(fwN * fwM * 3), fwG = new THREE.BufferGeometry(); fwG.setAttribute('position', new THREE.BufferAttribute(fwP, 3)); fwG.setAttribute('color', new THREE.BufferAttribute(fwC, 3));
const fwObj = new THREE.Points(fwG, new THREE.PointsMaterial({ size: 1.9, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); fwObj.frustumCulled = false; scene.add(fwObj);
const fw = {
  b: [], clear() { this.b = []; fwP.fill(-999); fwG.attributes.position.needsUpdate = true; fwObj.visible = false; },
  step(dt) {
    const on = R.fireworks && now.night > .8 && Math.abs(pos.x - R.fireworks[0]) < 95; if (!on && !this.b.length) return; fwObj.visible = true;
    if (on && this.b.length < fwN && Math.random() < dt * 1.5) { const slot = [...Array(fwN).keys()].find(i => !this.b.some(q => q.i === i)); this.b.push({ i: slot, t: 0, x: R.fireworks[0] + (Math.random() - .5) * 90, y: 38 + Math.random() * 26, z: R.fireworks[1] - 40 - Math.random() * 40, c: new THREE.Color(['#ff5a3c', '#ffd23f', '#7fe0ff', '#ff8ad0', '#9dff8a'][Math.random() * 5 | 0]) }); }
    for (const q of this.b) {
      q.t += dt; for (let j = 0; j < fwM; j++) {
        const o = (q.i * fwM + j) * 3; if (q.t < 1) { const k = Math.max(0, q.t - j * .0025), l = j < 24 ? 1 : 0; fwP[o] = q.x; fwP[o + 1] = q.y * (1 - (1 - k) ** 2); fwP[o + 2] = q.z; fwC[o] = l; fwC[o + 1] = l * .7; fwC[o + 2] = l * .3; continue; }
        const u = q.t - 1, y = 1 - 2 * (j + .5) / fwM, a = j * 2.39996, r = Math.sqrt(1 - y * y), e = 17 * (1 - Math.exp(-u * 2.2)), f = Math.max(0, 1 - u / 2.4); fwP[o] = q.x + Math.cos(a) * r * e; fwP[o + 1] = q.t > 3.4 ? -999 : q.y + y * e - u * u * 2.2; fwP[o + 2] = q.z + Math.sin(a) * r * e; fwC[o] = q.c.r * f; fwC[o + 1] = q.c.g * f; fwC[o + 2] = q.c.b * f;
      }
    }
    this.b = this.b.filter(q => q.t <= 3.4); fwG.attributes.position.needsUpdate = fwG.attributes.color.needsUpdate = true;
  },
};
// ---- xe nhỏ trên bản đồ lớn đứng ở tỉnh người chơi đang tới
function homeAt() { const [x, z] = PROV.find(p => p.id === lastRegion).at; let b = 0, d = 1e9; for (let i = 0; i < ROUTE.length - 1; i++) { const q = Math.hypot(ROUTE[i][0] - x, ROUTE[i][1] - z); if (q < d) { d = q; b = i; } } const a = ROUTE[b], n = ROUTE[b + 1]; return [a[0], a[1], Math.atan2(n[0] - a[0], n[1] - a[1])]; }

// ---- bản đồ nhỏ: chụp cả tỉnh từ trên xuống một lần, rồi xoay theo hướng nhìn
const mini = { id: '', img: document.createElement('canvas'), z: 1.7 };
function bake() {
  const b = R.bounds, m = 60, x0 = b[0] - m, z0 = b[2] - m, w = b[1] - b[0] + m * 2, h = b[3] - b[2] + m * 2, q = Math.min(3, 2048 / w); mini.id = R.id; mini.x = x0; mini.y = z0; mini.q = q; mini.img.width = Math.round(w * q); mini.img.height = Math.round(h * q);
  const o = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 1, 900); o.up.set(0, 0, -1); o.position.set(x0 + w / 2, 400, z0 + h / 2); o.lookAt(x0 + w / 2, 0, z0 + h / 2);
  const hide = [hero, rain, fwObj, sky, ...walkers.map(p => p.p), ...npcs.map(p => p.p), ...rides.map(p => p.obj), ...world.children.filter(g => g.items)], was = hide.map(g => g.visible), old = want, st = sun.target.position.clone(), sp = sun.position.clone(), fog = [scene.fog.near, scene.fog.far]; hide.forEach(g => { g.visible = false; }); const show = air.hide();
  want = TIMES.day; light(1); envDirty = true; envWait = 0; bakeSky(0); scene.fog.near = 1e5; scene.fog.far = 2e5; for (const u of waters) { u.material.uniforms.near.value = 1e5; u.material.uniforms.far.value = 2e5; } sun.target.position.set(9000, 0, 9000); sun.position.copy(sun.target.position).addScaledVector(skyU.sd.value, 160);
  renderer.setPixelRatio(1); renderer.setSize(mini.img.width, mini.img.height, false); renderer.render(scene, o); const c = mini.img.getContext('2d'); c.fillStyle = '#7f9f55'; c.fillRect(0, 0, mini.img.width, mini.img.height); c.drawImage(renderer.domElement, 0, 0); c.fillStyle = 'rgba(30,14,30,.2)'; c.fillRect(0, 0, mini.img.width, mini.img.height);
  hide.forEach((g, i) => { g.visible = was[i]; }); show(); want = old; light(1); envDirty = true; envWait = 0; bakeSky(0); [scene.fog.near, scene.fog.far] = fog; for (const u of waters) { u.material.uniforms.near.value = fog[0]; u.material.uniforms.far.value = fog[1]; } sun.target.position.copy(st); sun.position.copy(sp); size();
}
function drawMini(dt) {
  const cv2 = $('mini'); $('minibtn').hidden = !!orbit; if (orbit) return; if (mini.id !== R.id) bake();
  const r = Math.min(2, devicePixelRatio), W = cv2.clientWidth, H = cv2.clientHeight; if (!W) return; if (cv2.width !== Math.round(W * r)) { cv2.width = Math.round(W * r); cv2.height = Math.round(H * r); }
  mini.z = mix(mini.z, cur ? 1.5 - Math.abs(speed) * .045 : 1.9, Math.min(1, dt * 2)); const c = cv2.getContext('2d'), z = mini.z, px = W / 2, py = H * .6, s = Math.sin(yaw), k = Math.cos(yaw);
  c.setTransform(r, 0, 0, r, 0, 0); c.fillStyle = '#5f7a48'; c.fillRect(0, 0, W, H); c.save(); c.translate(px, py); c.rotate(yaw); c.scale(z / mini.q, z / mini.q); c.drawImage(mini.img, (mini.x - pos.x) * mini.q, (mini.y - pos.z) * mini.q); c.restore();
  const to = (x, y) => { const a = (x - pos.x) * z, b = (y - pos.z) * z; return [px + a * k - b * s, py + a * s + b * k]; }, inside = ([x, y], m = 7) => x > m && x < W - m && y > m && y < H - m, edge = ([x, y], m = 13) => { const a = x - px, b = y - py, t = Math.min(1, (a > 0 ? W - m - px : px - m) / Math.max(.01, Math.abs(a)), (b > 0 ? H - m - py : py - m) / Math.max(.01, Math.abs(b))); return [px + a * t, py + b * t]; };
  const dot = ([x, y], q, col) => { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = '#1d0a0c'; c.stroke(); };
  for (const p of R.places) if (!p.to) { const q = to(p.at[0], p.at[1]); if (inside(q)) { c.save(); c.translate(...q); c.rotate(Math.PI / 4); c.fillStyle = '#ffd23f'; c.strokeStyle = '#1d0a0c'; c.lineWidth = 2; c.fillRect(-4.5, -4.5, 9, 9); c.strokeRect(-4.5, -4.5, 9, 9); c.restore(); } }
  for (const n of npcs) if (n.p.visible) { const q = to(n.at[0], n.at[1]); if (inside(q)) dot(q, 4.5, '#2fe06a'); }
  for (const v of rides) if (v !== cur) dot(edge(to(v.at[0], v.at[1])), 6, '#4fc3ff');
  for (const l of LINKS[R.id] || []) { const w = to(l.at[0], l.at[1]), q = edge(w, 14); if (!l.on && !inside(w)) continue; c.save(); c.translate(...q); c.fillStyle = '#14905c'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.roundRect(-9, -9, 18, 18, 4); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -5); c.lineTo(5, 3); c.lineTo(-5, 3); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.restore(); }
  const nb = edge([px + s * 999, py - k * 999], 12); c.font = '800 13px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = '#1d0a0c'; c.strokeText('B', ...nb); c.fillStyle = '#fff'; c.fillText('B', ...nb);
  c.save(); c.translate(px, py); c.rotate(Math.PI - face + yaw); c.beginPath(); c.moveTo(0, -11); c.lineTo(8, 8); c.lineTo(0, 4); c.lineTo(-8, 8); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 4; c.strokeStyle = '#1d0a0c'; c.stroke(); c.fillStyle = '#fff'; c.fill(); c.restore();
}

// ---- vòng lặp
const tgt = new THREE.Vector3(), look = new THREE.Vector3(), dir = new THREE.Vector3(), camAt = new THREE.Vector3(), M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1), P3 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), XX = new THREE.Vector3(1, 0, 0), Q5 = new THREE.Quaternion(), S3 = new THREE.Vector3(), ZERO = new THREE.Vector3(1e-4, 1e-4, 1e-4);
const turn = (a, b, t) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * t; };
function step(dt) { ran += dt; if (snapCam) cut = true;
  T += dt; timeU.value = skyU.T.value = T; let ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + joy.x, iy = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - joy.y;
  if (R.isMap) { if (orbit && (ix || iy)) pan(-ix * dt * 520, iy * dt * 520); ix = iy = 0; } else if (orbit && (ix || iy)) { if (keys.KeyW || keys.KeyA || keys.KeyS || keys.KeyD || joy.x || joy.y || keys.ArrowUp) { orbit = null; yaw = face + Math.PI; pitch = eyes() ? .05 : .22; snapCam = true; mark(''); } }
  if (state.mode === 'ride') {
    const D = cur.d, max = D.max, bk = cur.obj; speed += (iy > .1 ? 6 * iy * (1 - speed / max) : iy < -.1 ? (speed > .2 ? -13 : -3) : -speed * .7) * dt; speed = Math.max(-2.4, speed); if (Math.abs(speed) < .04 && !iy) speed = 0;
    const st = ix * Math.min(1, Math.abs(speed) / 2.5) * (1.9 - Math.min(1.1, Math.abs(speed) * .085)); face -= st * dt * Math.sign(speed || 1); const ox = pos.x, oz = pos.z; pos.x += Math.sin(face) * speed * dt; pos.z += Math.cos(face) * speed * dt; push(pos, D.rad); if (!D.boat) solid(pos, D.rad); hold(pos, ox, oz, D.boat); if (D.boat && R.steer) R.steer(pos, face);
    const moved = Math.hypot(pos.x - ox, pos.z - oz) / Math.max(dt, .001); if (moved < Math.abs(speed) * .6) speed *= .86;
    cur.at = [pos.x, pos.z, face]; const sl = R.slope && !D.boat ? (R.slope(pos.x + .6) - R.slope(pos.x - .6)) / 1.2 * Math.sin(face) : 0; pos.y = D.boat ? 0 : ground(pos.x, pos.z) || 0; cur.lean = mix(cur.lean, -ix * Math.min(D.boat ? .1 : .32, Math.abs(speed) * .035), Math.min(1, dt * 6));
    bk.position.set(pos.x, pos.y + (D.boat ? D.y + (D.lift || 0) * Math.min(1, Math.abs(speed) / 8) + Math.sin(T * 1.7) * .035 : 0), pos.z); bk.rotation.set(D.boat ? -Math.min(D.tilt || .07, Math.abs(speed) * .006) + Math.sin(T * 1.3) * .01 : -Math.atan(sl), face, -cur.lean, 'YXZ'); if (!drag) yaw = turn(yaw, face + Math.PI, Math.min(1, dt * 2.2)); pose(hero, 'ride', T, speed, D.boat ? 'boat' : 'grip');
  } else {
    const ox = pos.x, oz = pos.z, l = Math.min(1, Math.hypot(ix, iy)), run = keys.ShiftLeft || keys.ShiftRight || Math.hypot(joy.x, joy.y) > .92, v = l > .08 ? (run ? 5.4 : 2.7) * l : 0; speed = mix(speed, v, Math.min(1, dt * 10));
    if (l > .08) { const a = Math.atan2(ix, iy); face = turn(face, yaw + Math.PI - a, Math.min(1, dt * 11)); } pos.x += Math.sin(face) * speed * dt; pos.z += Math.cos(face) * speed * dt; push(pos, .3); solid(pos, .3); hold(pos, ox, oz); pos.y = ground(pos.x, pos.z, pos.y) || 0;
    hero.position.copy(pos); hero.rotation.y = face; pose(hero, 'walk', T, speed);
  }
  wake.step(dt, !!cur?.d.boat && !R.isMap, pos.x, pos.z, face, speed, -.42, cur?.d.wake);
  if (cur?.t === 'cub') odo += Math.abs(speed) * dt / 1000; for (const r of rides) r.gauge?.show(r === cur ? speed * 3.6 : 0, odo, dt, now.night);
  for (const r of rides) if (r !== cur) { r.obj.position.set(r.at[0], r.d.boat ? r.d.y + Math.sin(T * 1.5) * .03 : ground(r.at[0], r.at[1]) || 0, r.at[1]); r.obj.rotation.set(0, r.at[2], r.d.boat ? Math.sin(T * 1.1) * .012 : .1, 'YXZ'); }
  // xe chạy trên đường: giữ khoảng cách với xe trước, phanh khi có người hoặc xe đậu chắn đầu, và không bao giờ lấn qua họ
  const block = [{ x: pos.x, z: pos.z, r: cur ? cur.d.rad : .35, vx: Math.sin(face) * speed, vz: Math.cos(face) * speed }]; if (R.isMap || cur?.d.boat) block.length = 0; for (const r of rides) if (r !== cur && !r.d.boat) block.push({ x: r.at[0], z: r.at[1], r: .6, vx: 0 }); for (const n of npcs) if (n.p.visible && Math.abs(n.at[1]) < 10) block.push({ x: n.at[0], z: n.at[1], r: .35, vx: 0 });
  lightT += dt; lights?.set(lightT); const sig = R.lightAt?.(lightT);
  for (const t of traffic) { let lim = t.v, room = 1e9; if (sig && sig[+t.Z] < 2) for (const [c, h] of t.stops) { const d = (c - t.u) * t.dir - h - t.len / 2; if (d > (sig[+t.Z] ? 5 : -.6) && d < 24) { lim = Math.min(lim, Math.sqrt(9 * Math.max(0, d - .2))); room = Math.min(room, Math.max(0, d)); } } for (const o of traffic) if (o !== t && o.l === t.l && Math.abs(o.w - t.w) < 1) { const d = (o.u - t.u) * t.dir - o.len / 2 - t.len / 2; if (d > -.4 && d < 9) { lim = Math.min(lim, Math.max(0, d - .8) * 1.4); room = Math.min(room, Math.max(0, d)); } }
    for (const o of block) { const ou = t.Z ? o.z : o.x, ow = t.Z ? o.x : o.z; if (Math.abs(ow - t.w) > t.half + o.r + .12) continue; const d = (ou - t.u) * t.dir - t.len / 2 - o.r; if (d < -o.r * 2 - .2 || d > 16) continue; lim = Math.min(lim, Math.sqrt(12 * Math.max(0, d - 1)) + Math.max(0, ((t.Z ? o.vz : o.vx) || 0) * t.dir)); room = Math.min(room, Math.max(0, d - .05)); }
    t.s = lim < t.s ? Math.max(lim, t.s - 16 * dt) : mix(t.s, lim, Math.min(1, dt * 1.6)); t.u += t.dir * Math.min(t.s * dt, room); if (room < .1) t.s = 0; if (t.u > t.b) t.u = t.a; if (t.u < t.a) t.u = t.b; Q4.setFromAxisAngle(UP, t.Z ? t.dir > 0 ? 0 : Math.PI : t.dir * Math.PI / 2); if (R.slope) Q4.multiply(Q5.setFromAxisAngle(XX, -Math.atan((R.slope(t.x + 1) - R.slope(t.x - 1)) / 2 * t.dir))); M4.compose(P3.set(t.x, R.slope ? R.slope(t.x) : 0, t.z), Q4, !orbit && Math.abs(t.x - cam.position.x) < t.hx + .5 && Math.abs(t.z - cam.position.z) < t.hz + .5 && cam.position.y < (t.len > 6 ? 4.2 : 2.4) ? ZERO : ONE); for (const m of t.q.g.children) m.setMatrixAt(t.i, M4); }
  for (const t of new Set(traffic.map(t => t.q))) for (const m of t.g.children) m.instanceMatrix.needsUpdate = true;
  for (const w of walkers) { const wait = Math.abs(pos.z - w.z) < .75 && (pos.x - w.x) * w.d > 0 && (pos.x - w.x) * w.d < (cur ? 1.5 : 1); if (!wait) w.x += w.d * w.v * dt; if (w.x > w.x1) w.d = -1; if (w.x < w.x0) w.d = 1; w.p.position.set(w.x, ground(w.x, w.z), w.z); w.p.rotation.y = w.d * Math.PI / 2; w.p.visible = Math.hypot(w.x - pos.x, w.z - pos.z) < 110; pose(w.p, 'walk', T + w.o, wait ? 0 : w.v * 1.4); }
  for (const n of npcs) { if (n.only && n.only !== state.who) { if (talk === n) say(null); continue; } const gone = cur?.d.driver === n.who; n.p.visible = !gone; if (gone) continue; const d = Math.hypot(n.at[0] - pos.x, n.at[1] - pos.z), close = !orbit && (d < 4.2 || talk === n); if (close) n.p.rotation.y = turn(n.p.rotation.y, Math.atan2(pos.x - n.at[0], pos.z - n.at[1]), Math.min(1, dt * 4)); pose(n.p, close ? 'wave' : 'walk', T, 0); n.dot.visible = talk !== n && !orbit; n.dot.position.y = 2.12 + (still ? 0 : Math.sin(T * 2.6) * .04); n.dot.scale.setScalar(Math.max(1, Math.min(3.2, cam.position.distanceTo(n.p.position) * .11))); }
  if (blades) { R.turbines.forEach(([x, y, z, a, s = 1], i) => { Q4.setFromAxisAngle(P3.set(0, 0, 1), a + T * .9); M4.compose(P3.set(x, y, z), Q4, S3.setScalar(s)); blades.setMatrixAt(i, M4); }); blades.instanceMatrix.needsUpdate = true; }
  if (mover) { const q = homeAt(); mover.position.set(q[0], .12, q[1]); mover.rotation.y = q[2]; } fw.step(dt);
  // máy quay
  const inRoom = R.room && pos.x > R.room[0] && pos.x < R.room[1] && pos.z > R.room[2] && pos.z < R.room[3] && !orbit;
  if (orbit) { if (orbit.auto && !still) yaw += dt * .05;
    if (fly) { const q = still ? 1 : 1 - Math.exp(-dt * 4.5); orbit.x = mix(orbit.x, fly.x, q); orbit.z = mix(orbit.z, fly.z, q); orbit.d = mix(orbit.d, fly.d, q); pitch = mix(pitch, fly.p, q); if (fly.y !== undefined) yaw = turn(yaw, fly.y, q); if (Math.abs(orbit.d - fly.d) < .3 && Math.hypot(orbit.x - fly.x, orbit.z - fly.z) < .3 && Math.abs(pitch - fly.p) < .004) fly = null; }
    tgt.set(orbit.x, 0, orbit.z); dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)); camAt.copy(tgt).addScaledVector(dir, orbit.d); scene.fog.near = R.isMap ? orbit.d + 260 : 200; scene.fog.far = R.isMap ? orbit.d * 2.2 + 1100 : 760; }
  else if (eyes()) { // mắt đi theo đầu người lái khi ngồi xe, ngồi ghe; đi bộ thì nhấp nhô nhẹ theo bước chân
    if (cur) { cur.obj.updateMatrixWorld(true); hero.localToWorld(camAt.set(0, 1.57, cur.d.boat ? .16 : .06)); } else camAt.set(pos.x, pos.y + 1.55 + (still ? 0 : Math.abs(Math.sin(T * (speed > 3 ? 11 : 7.5))) * Math.min(1, speed / 3.2) * .035), pos.z);
    dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)); tgt.copy(camAt).addScaledVector(dir, -5); snapCam = true; scene.fog.near = 80; scene.fog.far = 520; }
  else if (inRoom) { tgt.set(pos.x * .6 + (R.room[0] + R.room[1]) * .2, 1, pos.z - .3); camAt.set((R.room[0] + R.room[1]) / 2, 2.35, R.room[3] + 3.4); scene.fog.near = 80; scene.fog.far = 520; }
  else { const h = cur ? cur.d.boat ? 1.15 : 1.5 : 1.42; tgt.set(pos.x, pos.y + h, pos.z); dir.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)); const D = dist + (cur ? (cur.d.boat ? 2 : .8) + Math.abs(speed) * .12 : 0); let d = Math.max(.12, rayWalls(tgt, dir, D) - .2); if (dir.y < 0) d = Math.min(d, (tgt.y - pos.y - .35) / -dir.y); camAt.copy(tgt).addScaledVector(dir, d); if (d < 1) tgt.addScaledVector(dir, -3); scene.fog.near = 80; scene.fog.far = 520; }
  const f = snapCam ? 1 : 1 - Math.exp(-dt * 11); cam.position.lerp(camAt, f); look.lerp(tgt, snapCam ? 1 : 1 - Math.exp(-dt * 16)); cam.lookAt(look); sky.position.copy(cam.position); snapCam = false; lens(); { const u = hero.userData, body = !(eyes() && cur); u.body.visible = body; if (u.tail) u.tail.visible = body; } if (!R.isMap) hero.visible = eyes() ? !!cur : !!orbit || !!cur || Math.hypot(cam.position.x - pos.x, cam.position.y - pos.y - 1.42, cam.position.z - pos.z) > .85; /* sát tường quá thì nhìn bằng mắt nhân vật */ sky.scale.setScalar(R.isMap ? 6 : 1); if (R.isMap && orbit) { R.tick(orbit.d); sun.castShadow = orbit.d < 700; } else sun.castShadow = true; for (const w of waters) { w.material.uniforms.near.value = scene.fog.near; w.material.uniforms.far.value = scene.fog.far; }
  const nr = orbit ? R.isMap ? Math.max(4, orbit.d * .1) : 4 : .1; if (cam.near !== nr) { cam.near = nr; cam.far = R.isMap ? 14000 : 3200; cam.updateProjectionMatrix(); }
  const wet = R.rain && !orbit ? Math.min(1, now.night * 1.8) : 0; rain.visible = wet > .05; rain.material.uniforms.a.value = wet * .32; rain.material.uniforms.c.value.copy(cam.position); noiseU.uWet.value = wet;
  const q = R.indoor, out = !orbit && !inRoom && !(q && pos.x > q[0] && pos.x < q[1] && pos.z > q[2] && pos.z < q[3]) && tier !== 'nhe', dayish = 1 - now.night; air.step(cam, renderer.domElement.height, { petals: out ? (wet > .3 ? .15 : .35 + .65 * (R.petals ?? .6)) : 0, flies: out && R.flies ? Math.max(0, now.night - .4) * 1.6 : 0, motes: out ? Math.max(0, 1 - now.night * 1.1) * (wet ? 0 : 1) : 0, puff: out ? 1 : 0, night: now.night });
  // nắng đi theo người chơi
  const c = orbit ? tgt : pos, ext = R.isMap ? Math.round(Math.max(40, Math.min(300, orbit.d * .9)) / 20) * 20 : orbit ? 150 : 60; if (sun.shadow.camera.right !== ext) { Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: ext * 4 + 120 }); sun.shadow.camera.updateProjectionMatrix(); } sun.target.position.set(Math.round(c.x / 2) * 2, 0, Math.round(c.z / 2) * 2); sun.position.copy(sun.target.position).addScaledVector(skyU.sd.value, ext * 2 + 40);
  light(1 - Math.exp(-dt * 2.6)); bakeSky(dt); if (glows) glows.scale.value = renderer.domElement.height / (2 * Math.tan(cam.fov * Math.PI / 360));
  if ((tick = (tick + 1) % 20) === 1) { const s = lamps.map(l => [l.p.distanceToSquared(pos), l]).sort((x, y) => x[0] - y[0]); const lim = tier === 'nhe' ? 55 : tier === 'vua' ? 80 : 110; for (const o of nears) { const q = o.userData.near; o.visible = !orbit && Math.hypot(q.center.x - cam.position.x, q.center.z - cam.position.z) - q.radius < lim; } spots.forEach((l, i) => { if (s[i]) { l.position.copy(s[i][1].p); l.position.y -= .4; l.color.set(s[i][1].color); } }); hud(); }
  for (const l of spots) l.intensity = R.isMap ? 0 : now.night * 42;
  cam.updateMatrixWorld(); placePins(); placeTalk(); drawMini(dt); checkLinks();
}
let talk = null, tick = 0;
// ---- nói chuyện: bấm vào nhân vật thì lời thoại hiện trên đầu người đó; bấm lần nữa, bấm chỗ khác hoặc đi xa thì tắt
const TALK = 14, headOf = n => P3.set(n.p.position.x, n.p.position.y + 1.86 * n.p.scale.y, n.p.position.z);
function pick(x, y, touch) { // nhân vật nằm dưới con trỏ, gần máy quay nhất
  if (orbit || R.isMap) return null; let best = null, near = 1e9;
  for (const n of npcs) { if (!n.p.visible || Math.hypot(n.at[0] - pos.x, n.at[1] - pos.z) > TALK) continue; const D = headOf(n).distanceTo(cam.position), wall = rayWalls(cam.position, dir.copy(P3).sub(cam.position).normalize(), D); if (wall < D - .4) continue;
    P3.project(cam); if (P3.z > 1) continue; const hx = (P3.x + 1) / 2 * innerWidth, hy = (1 - P3.y) / 2 * innerHeight; P3.copy(n.p.position).project(cam); const fy = (1 - P3.y) / 2 * innerHeight, w = Math.max(touch ? 26 : 14, (fy - hy) * .24), g = touch ? 10 : 4;
    if (Math.abs(x - hx) < w && y > hy - g && y < fy + g && D < near) { best = n; near = D; } }
  return best;
}
function say(n) { talk = n; $('talk').hidden = !n; if (n) { $('note').hidden = true; $('talkname').textContent = n.name; $('talktext').textContent = n.say; } }
function placeTalk() {
  if (!talk) return; if (orbit || !talk.p.visible || Math.hypot(talk.at[0] - pos.x, talk.at[1] - pos.z) > TALK) return say(null);
  headOf(talk).project(cam); const el = $('talk'), off = P3.z > 1 || Math.abs(P3.x) > 1.1 || P3.y < -1.1; el.style.visibility = off ? 'hidden' : ''; if (off) return;
  const x = (P3.x + 1) / 2 * innerWidth, y = (1 - P3.y) / 2 * innerHeight, w = el.offsetWidth, h = el.offsetHeight, X = Math.max(8, Math.min(innerWidth - w - 8, x - w / 2)), Y = Math.max(8, y - h - 14);
  el.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; el.style.setProperty('--duoi', Math.max(18, Math.min(w - 18, x - X)).toFixed(1) + 'px');
} const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ground = (x, z, y) => R.ground ? R.ground(x, z, y) : Math.abs(z) > 11 && Math.abs(z) < 15 ? .16 : 0;
function hud() {
  const z = R.zones.find(q => pos.x >= q[0] && pos.x <= q[1] && pos.z >= q[2] && pos.z <= q[3]); $('where').textContent = R.isMap ? R.name : orbit ? R.name + ' nhìn từ trên' : z ? z[4] : R.name; $('act').hidden = !!orbit; $('zoom').hidden = !orbit; for (const b of document.querySelectorAll('[data-fit]')) b.hidden = !R.isMap; $('pad').hidden = !!orbit;
  $('help').textContent = orbit ? 'Kéo để di chuyển, chuột phải để xoay, lăn chuột để phóng, bấm vào tên để tới đó' : cur ? `W ga, S ${cur.d.boat ? 'lùi' : 'thắng'}, A D để lái, E để ${cur.d.boat ? 'lên bờ' : 'xuống xe'}, V đổi góc nhìn, M mở bản đồ` : 'WASD để đi, Shift để chạy, E lên xuống xe, bấm vào nhân vật để nói chuyện, kéo chuột để xoay, V đổi góc nhìn, M mở bản đồ';
  if (orbit) return; const [r, d] = nearest(); $('act').textContent = cur ? `${cur.d.boat ? 'Lên bờ' : 'Xuống xe'} · ${Math.round(Math.abs(speed) * 3.6)} km/h` : !r ? '' : d < reach(r) ? (r.d.boat ? 'Xuống ' : 'Lên ') + r.d.name : 'Tới chỗ ' + r.d.name;
}
function size() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, tier === 'nhe' ? 1 : tier === 'cao' ? 1.5 : 1.3)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); lens(); if (tier === 'cao') { post ||= makePost(renderer); post.size(cv.width, cv.height); } }
// ---- mức đồ họa. Cao: đủ mọi thứ. Vừa: bỏ ambient occlusion. Nhẹ: bỏ thêm vân, trời phản chiếu, hạt và làm bóng đơn giản
let lights = null, lightT = 0, nears = [], ran = 0, cut = true, post = null, tier = 'vua', auto = true, slow = { t: 0, n: 0 };
function setTier(id) {
  if (id === 'cao' && !renderer.extensions.has('EXT_color_buffer_float') && !renderer.extensions.has('EXT_color_buffer_half_float')) id = 'vua'; tier = id; const nhe = id === 'nhe'; slow = { t: -2, n: 0 };
  noiseU.uAmt.value = nhe ? 0 : 1; envOn = !nhe; if (nhe) scene.environment = null; else { envDirty = true; envWait = 0; if (envRT) scene.environment = envRT.texture; }
  const m = nhe ? 1024 : 2048, ty = nhe ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; if (sun.shadow.mapSize.x !== m) { sun.shadow.mapSize.set(m, m); sun.shadow.map?.dispose(); sun.shadow.map = null; } sun.shadow.radius = nhe ? 1 : id === 'vua' ? -.09 : .09; sun.shadow.bias = nhe ? -.0016 : -.0004; sun.shadow.normalBias = nhe ? .26 : .06;
  if (renderer.shadowMap.type !== ty) { renderer.shadowMap.type = ty; scene.traverse(o => { for (const q of [o.material].flat()) if (q) q.needsUpdate = true; }); }
  for (const b of document.querySelectorAll('[data-tier]')) b.setAttribute('aria-pressed', b.dataset.tier === id); $('blursec').hidden = id !== 'cao'; cv.style.filter = id === 'vua' ? 'saturate(1.09) contrast(1.05)' : ''; size();
}
function draw() { for (const r of rides) if (r.gauge) { const on = r === cur && eyes(); r.gauge.mirror.visible = on; if (on) mirrors.draw(scene, r.obj, glows, tier === 'nhe' ? 3 : 2); } if (tier === 'cao') post.draw(scene, cam, R.isMap ? 0 : orbit ? orbit.d * .02 : 1, { sun, now, lamps, near: !R.isMap && !orbit, map: !!R.isMap, blur: state.blur && !cut, dt: ran, me: pos, r: cur ? cur.d.boat ? 4.4 : 1.7 : 1.1 }); else renderer.render(scene, cam); ran = 0; cut = false; }
// máy yếu thì tự hạ một mức; người chơi đã tự chọn thì giữ nguyên
function watch(dt) { if (!auto || tier === 'nhe' || document.hidden || dt > 2.5) return; slow.t += dt; if (slow.t < 0) return; slow.n++; if (slow.t < 4) return; const fps = slow.n / slow.t; slow = { t: 0, n: 0 }; if (fps < 27) { setTier(tier === 'cao' ? 'vua' : 'nhe'); note('Máy chạy hơi chậm nên đã giảm đồ họa xuống mức ' + (tier === 'vua' ? 'Vừa' : 'Nhẹ') + '. Đổi lại trong Menu', 5000); } }
addEventListener('resize', size);

// poster mở đầu: dựng cảnh xong mới cho bấm, bấm rồi game mới chạy. Trong lúc chờ, phím bấm không tác động vào game
function waitPlay() { const p = $('poster'), b = $('play'); b.disabled = false; b.textContent = '▶ PLAY'; b.focus({ preventScroll: true }); return new Promise(ok => b.addEventListener('click', () => { p.hidden = true; ok(); cv.focus?.({ preventScroll: true }); }, { once: true })); }
for (const e of ['keydown', 'keyup']) addEventListener(e, v => { if (!$('poster').hidden) v.stopImmediatePropagation(); }, true);

async function start(saved) {
  try { await Promise.race([Promise.all(['800 40px "Be Vietnam Pro"', '700 40px "Be Vietnam Pro"'].map(f => document.fonts.load(f, 'ẠẾÂƯ'))), new Promise(q => setTimeout(q, 2500))]); } catch { /* dùng phông có sẵn */ }
  $('regs').innerHTML = PROV.map(p => `<button data-region="${p.id}">${p.name}</button>`).join('');
  let q = saved?.tier; if (saved?.tier) auto = false; q ||= matchMedia('(pointer:coarse)').matches ? 'vua' : 'cao'; R = REGIONS[saved?.region] || saigon; setTier(q); setHero(saved?.who || 'N'); load(R.id); setView(saved?.view === 1 ? 1 : 3); setBlur(saved?.blur !== false); if (!R.isMap) lastRegion = R.id; setTime(saved?.time || R.time, true); R.isMap ? above() : go(R.places[0]);
  if (saved?.pos && !R.isMap && ground(saved.pos[0], saved.pos[2]) !== null) { pos.set(...saved.pos); face = saved.face; yaw = face + Math.PI; }
  $('load').hidden = true; if (saved?.pos || window.__shot) $('poster').hidden = true; else { draw(); await waitPlay(); } note(matchMedia('(pointer:coarse)').matches ? 'Kéo nút tròn để đi, chạm vào nhân vật để nói chuyện' : 'WASD để đi, E lên xuống xe, bấm vào nhân vật để nói chuyện', 6000); let last = performance.now(); if (window.__shot) return; renderer.setAnimationLoop(t => { const raw = (t - last) / 1000, dt = Math.min(.05, raw); last = t; step(dt); draw(); watch(raw); });
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ who: state.who, time: state.time, region: state.region, tier: auto ? '' : tier, view: state.view, blur: state.blur, pos: pos.toArray(), face }));
window.game = { get lightT() { return lightT; }, get traffic() { return traffic; }, draw, setTier, state, scene, cam, renderer, pos, go, act, setHero, setTime, step, load, enter, above, setView, keys, get orbit() { return orbit; }, travel, get speed() { return speed; }, get rides() { return rides; }, get R() { return R; }, view(o) { Object.assign(this, o); if (o.yaw !== undefined) yaw = o.yaw; if (o.pitch !== undefined) pitch = o.pitch; if (o.dist) dist = o.dist; snapCam = true; } };
const boot = d => start(d).catch(e => { console.error(e); $('poster').hidden = true; $('load').hidden = false; $('load').textContent = 'Không dựng được cảnh 3D trên trình duyệt này. Hãy thử mở bằng Chrome hoặc Edge trên máy tính.'; });
if (hot?.ready) hot.ready(boot); else boot(hot?.data);
