// Gương chiếu hậu xe Cub: một máy quay nhìn ra sau, mỗi gương lấy nửa khung hình của bên mình, lật ngang như gương thật.
import * as THREE from 'three';
export function makeMirrors(renderer) {
  const rt = new THREE.WebGLRenderTarget(640, 320, { type: THREE.HalfFloatType, samples: 2 }), cam = new THREE.PerspectiveCamera(42, 2, .1, 1500), mat = new THREE.MeshBasicMaterial({ map: rt.texture, color: '#e6ebee', fog: false }), at = new THREE.Vector3(); let n = 0;
  return {
    mat,
    // hai mặt gương gắn vào xe, chỉ hiện khi đang nhìn bằng mắt người lái
    glass() {
      const g = new THREE.Group(); for (const s of [-1, 1]) { // s = -1: gương bên phải người lái
        const geo = new THREE.CircleGeometry(.0615, 32), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, (s > 0 ? 1 : .5) - uv.getX(i) * .5);
        const m = new THREE.Mesh(geo, mat); m.position.set(s * .33, 1.37, .3265); m.rotation.y = Math.PI; g.add(m); }
      g.visible = false; return g;
    },
    draw(scene, obj, glows, every) {
      if (n++ % every) return; obj.updateMatrixWorld(true); obj.localToWorld(cam.position.set(0, 1.42, -1.1)); cam.lookAt(obj.localToWorld(at.set(0, .75, -9)));
      const hid = scene.children.filter(o => (o.isPoints || o.isLineSegments) && o.visible), old = glows?.scale.value, sh = renderer.shadowMap.autoUpdate; hid.forEach(o => { o.visible = false; }); if (glows) glows.scale.value = 320 / (2 * Math.tan(cam.fov * Math.PI / 360));
      renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = sh; hid.forEach(o => { o.visible = true; }); if (glows) glows.scale.value = old;
    }
  };
}
