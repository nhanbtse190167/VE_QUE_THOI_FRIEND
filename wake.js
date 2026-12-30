// Bọt nước sau ghe: tia nước bắn ở chân vịt, hai bên hông, và vệt bọt nằm trên mặt nước
import * as THREE from 'three';
const NS = 460, NF = 110, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), rnd = (a, b) => a + Math.random() * (b - a);
export function makeWake(scene) {
  const mk = (geo, n, o) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: .6, color: '#ffffff', emissive: '#5d6f78', emissiveIntensity: .35, transparent: true, opacity: o, depthWrite: false }), n); m.frustumCulled = false; m.count = 0; scene.add(m); return m; };
  const spray = mk(new THREE.IcosahedronGeometry(.5, 0), NS, .8), foam = mk(new THREE.CircleGeometry(.5, 9).rotateX(-Math.PI / 2), NF, .42), a = [], f = []; let ea = 0, ef = 0;
  return {
    clear() { a.length = f.length = 0; spray.count = foam.count = 0; },
    // back: khoảng cách từ tâm ghe tới chân vịt, half: nửa bề ngang, top: tốc độ tối đa
    step(dt, on, x, z, face, v, y, { back = 4, half = .7, top = 12 } = {}) {
      const p = on ? Math.max(0, Math.min(1, (v - 1) / (top * .75))) : 0, sx = Math.sin(face), sz = Math.cos(face);
      ea += p * p * 430 * dt; ef += p * 34 * dt;
      while (ea >= 1) { ea--; if (a.length >= NS) continue; const side = Math.random() < .38 ? (Math.random() < .5 ? -1 : 1) : 0, d = side ? rnd(-back * .7, back * .1) : -back + rnd(-.3, .2), w = side ? side * half : rnd(-.2, .2);
        const out = side ? side * rnd(1, 2.6) * p : rnd(-1.7, 1.7) * p, fw = v * (side ? .35 : -.22) * rnd(.5, 1.2);
        a.push({ x: x + sx * d + sz * w, y, z: z + sz * d - sx * w, vx: sx * fw + sz * out, vy: (side ? rnd(.8, 1.9) : rnd(2.4, 6.6)) * p, vz: sz * fw - sx * out, s: rnd(.05, side ? .13 : .22) }); }
      while (ef >= 1) { ef--; if (f.length >= NF) continue; const w = rnd(-1, 1) * half * 1.2; f.push({ x: x - sx * back + sz * w, z: z - sz * back - sx * w, vx: sz * w * .55, vz: -sx * w * .55, t: 0, l: rnd(1.6, 3), s: rnd(.5, 1.1) * (.5 + p * .6) }); }
      let n = 0; for (let i = a.length - 1; i >= 0; i--) { const q = a[i]; q.vy -= 9 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < y - .05) { a.splice(i, 1); continue; } spray.setMatrixAt(n++, M.compose(P.set(q.x, q.y, q.z), Q, S.setScalar(q.s))); }
      spray.count = n; spray.instanceMatrix.needsUpdate = true; n = 0;
      for (let i = f.length - 1; i >= 0; i--) { const q = f[i]; q.t += dt / q.l; if (q.t >= 1) { f.splice(i, 1); continue; } q.x += q.vx * dt; q.z += q.vz * dt; foam.setMatrixAt(n++, M.compose(P.set(q.x, y + .02 + (i % 9) * .001, q.z), Q, S.setScalar(q.s * Math.sin(Math.PI * Math.pow(q.t, .5)) + .01))); }
      foam.count = n; foam.instanceMatrix.needsUpdate = true;
    }
  };
}
