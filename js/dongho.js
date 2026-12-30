// Đồng hồ tốc độ xe Cub: vẽ theo toạ độ điểm ảnh của mặt đồng hồ thật, kim đỏ là một khối riêng để quay theo tốc độ.
import * as THREE from 'three';
const CX = 490, CY = 645, S = .2 / 905, PX = 543, PY = 855, A0 = 155, A1 = 62; // tâm mặt, tỉ lệ ra mét, trục kim, góc kim ở số 0 và số 60
const OUT = [[110, 290], [250, 215], [480, 197], [720, 210], [865, 265], [912, 400], [910, 640], [880, 830], [800, 980], [690, 1065], [540, 1098], [390, 1070], [260, 980], [160, 820], [95, 620], [68, 430]];
const deg = v => A0 + (A1 - A0) * v / 60, ring = (q, n = 64) => new THREE.CatmullRomCurve3(OUT.map(([x, y]) => new THREE.Vector3((x - CX) * q, (CY - y) * q, 0)), true).getPoints(n).slice(0, -1).map(p => new THREE.Vector2(p.x * S, p.y * S));
export function makeGauge(body = '#7499a8') {
  const g = new THREE.Group(), cv = document.createElement('canvas'), W = 660, H = 700; cv.width = W; cv.height = H; const c = cv.getContext('2d'), map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const add = (geo, m, z = 0) => { const me = new THREE.Mesh(geo, m); me.position.z = z; g.add(me); return me; }, paint = (color, roughness = .5, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  // vỏ, viền crôm, mặt số
  add(new THREE.ExtrudeGeometry(new THREE.Shape(ring(.95)), { depth: .07, bevelEnabled: false }), paint(body, .35), -.075);
  const rim = new THREE.Shape(ring(.985)); rim.holes.push(new THREE.Path(ring(.89))); add(new THREE.ExtrudeGeometry(rim, { depth: .008, bevelEnabled: true, bevelThickness: .004, bevelSize: .003, bevelSegments: 3 }), paint('#dfe4e7', .18, .35), -.006);
  const geo = new THREE.ShapeGeometry(new THREE.Shape(ring(.91))), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) / S + CX - 60) / 860, 1 - (CY - p.getY(i) / S - 190) / 912); // vùng vẽ: x 60..920, y 190..1102
  const dial = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: .2, roughness: .45 }); add(geo, dial, .001);
  // kim
  const hand = new THREE.Group(); hand.position.set((PX - CX) * S, (CY - PY) * S, .004); g.add(hand); const red = new THREE.MeshStandardMaterial({ color: '#e0442c', emissive: '#e0442c', emissiveIntensity: .25, roughness: .5 });
  const tip = new THREE.Shape([[0, 15], [298, 6], [298, -6], [0, -15]].map(([x, y]) => new THREE.Vector2(x * S, y * S))); hand.add(new THREE.Mesh(new THREE.ExtrudeGeometry(tip, { depth: .0015, bevelEnabled: false }), red)); const hub = new THREE.Mesh(new THREE.CylinderGeometry(56 * S, 60 * S, .005, 28).rotateX(Math.PI / 2), red); hub.position.z = .002; hand.add(hub);
  const path = (q, col) => { c.fillStyle = col; c.beginPath(); ring(q).forEach((v, i) => c[i ? 'lineTo' : 'moveTo'](v.x / S + CX, CY - v.y / S)); c.closePath(); c.fill(); };
  const at = (v, r) => { const a = deg(v) * Math.PI / 180; return [PX + Math.cos(a) * r, PY - Math.sin(a) * r]; }, text = (t, x, y, px, col = '#eef2f3', w = 800) => { c.fillStyle = col; c.font = `${w} ${px}px "Be Vietnam Pro",system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y); };
  const lamp = (x, y, r, on, off, lit) => { c.beginPath(); c.arc(x, y, r + 5, 0, 7); c.fillStyle = '#d9dcdb'; c.fill(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = lit ? on : off; c.fill(); };
  function draw(odo, idle, fast) {
    c.setTransform(W / 860, 0, 0, H / 912, 0, 0); c.translate(-60, -190); path(1, '#24272b'); path(.86, '#4c5257'); path(.78, '#c3cacd');
    c.fillStyle = '#3f5f73'; c.beginPath(); c.moveTo(200, 540); c.quadraticCurveTo(198, 455, 280, 432); c.quadraticCurveTo(510, 372, 730, 420); c.quadraticCurveTo(806, 440, 803, 540); c.quadraticCurveTo(796, 700, 735, 850); c.quadraticCurveTo(712, 908, 640, 910); c.lineTo(395, 912); c.quadraticCurveTo(325, 908, 295, 850); c.quadraticCurveTo(215, 690, 200, 540); c.fill();
    lamp(385, 412, 50, '#35d06a', '#1f4a33', idle); text('N', 385, 416, 74, idle ? '#ffffff' : '#b9c9bd', 700); lamp(612, 397, 50, '#d9742a', '#8a4a24', false); c.strokeStyle = '#f1e6d6'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); for (const [x, y] of [[-38, 0], [-14, -22], [-14, -9], [14, -9], [14, -22], [38, 0], [14, 22], [14, 9], [-14, 9], [-14, 22]]) c.lineTo(612 + x, 397 + y); c.closePath(); c.stroke();
    // vạch số, cung vàng ba đoạn, số tốc độ
    const rad = v => -deg(v) * Math.PI / 180; c.strokeStyle = '#eef2f3'; c.lineWidth = 9; c.beginPath(); c.arc(PX, PY, 262, rad(0), rad(60)); c.stroke(); for (let v = 0; v <= 60; v += 10) { c.lineWidth = v % 20 ? 10 : 17; c.beginPath(); c.moveTo(...at(v, 262)); c.lineTo(...at(v, v % 20 ? 288 : 304)); c.stroke(); }
    c.strokeStyle = '#f2d43c'; c.lineWidth = 13; for (const [a, b] of [[0, 18], [19.2, 39], [40.2, 60]]) { c.beginPath(); c.arc(PX, PY, 238, rad(a), rad(b)); c.stroke(); } [[17, '1'], [39, '2'], [59, '3']].forEach(([v, t]) => text(t, ...at(v, 208), 30));
    text('20', ...at(20, 356), 68); text('40', ...at(40, 344), 68); text('60', ...at(59, 350), 68); text('0', 300, 792, 66);
    lamp(765, 585, 26, '#ff3b2a', '#6d6a50', fast); text('ĐÈN BÁO', 722, 650, 25, '#eef2f3', 700); text('TỐC ĐỘ', 722, 680, 25, '#eef2f3', 700); text('km/h', 690, 800, 48, '#eef2f3', 700); for (const [x, y] of [[443, 876], [633, 850]]) { c.beginPath(); c.arc(x, y, 21, 0, 7); c.fillStyle = '#33352f'; c.fill(); c.fillStyle = '#77786f'; c.fillRect(x - 11, y - 2.5, 22, 5); c.fillRect(x - 2.5, y - 11, 5, 22); }
    // số km đã đi, ô cuối màu vàng là một phần mười km
    String(Math.floor(odo * 10)).padStart(6, '0').slice(-6).split('').forEach((n, i) => { c.fillStyle = i === 5 ? '#d8b257' : '#17181a'; c.fillRect(388 + i * 45, 698, 43, 62); text(n, 409 + i * 45, 731, 50, i === 5 ? '#17181a' : '#f2f2ee', 600); }); map.needsUpdate = true;
  }
  let key = '', shown = 0;
  // v: km/h, odo: km đã đi, dt: giây từ khung trước
  g.show = (v, odo, dt, night) => { v = Math.abs(v); const idle = v < .5, fast = v > 40, k = Math.floor(odo * 10) + '|' + idle + fast; if (k !== key) { key = k; draw(odo, idle, fast); } shown += (Math.min(62, v) - shown) * (1 - Math.exp(-dt * 9)); hand.rotation.z = deg(shown) * Math.PI / 180; dial.emissiveIntensity = .12 + night * .55; };
  g.value = () => shown; return g;
}
