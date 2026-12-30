// Vẽ cảnh ra bộ đệm HDR, tính ambient occlusion từ độ sâu, rồi mới đổi tông màu lên màn hình
import * as THREE from 'three';
export function makePost(renderer) {
  const depth = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType), rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: depth }), ao = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))), sc = new THREE.Scene(), oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad);
  const vs = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', U = { D: { value: depth }, C: { value: rt.texture }, A: { value: ao.texture }, pi: { value: new THREE.Matrix4() }, pj: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() }, on: { value: 1 }, k: { value: 1 }, nf: { value: new THREE.Vector2() } };
  const lin = 'uniform sampler2D D;uniform vec2 nf;float Z(vec2 p){float z=texture2D(D,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}';
  const aoM = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: vs, fragmentShader: `varying vec2 u;uniform vec2 pj,px;uniform float k;${lin}
    vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*z/pj,-z);}
    void main(){vec3 p=P(u);float z=-p.z/k;if(z>90.){gl_FragColor=vec4(1.);return;}
    vec3 r=P(u+vec2(px.x,0.))-p,l=p-P(u-vec2(px.x,0.)),t=P(u+vec2(0.,px.y))-p,b=p-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
    float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,R=.85*k,s=0.;vec2 sr=min(R*pj/(z*k)*.5,vec2(.16));
    for(int i=0;i<12;i++){float q=(float(i)+.5)/12.,a=float(i)*2.3999632+ph;vec3 d=P(u+vec2(cos(a),sin(a))*q*sr)-p;float m=length(d);s+=max(0.,dot(d/max(m,1e-4),n)-.12-.0025*z)*(1.-smoothstep(R*.5,R*1.25,m));}
    gl_FragColor=vec4(vec3(mix(pow(clamp(1.-s/12.*3.1,0.,1.),1.35),1.,smoothstep(45.,90.,z))),1.);}` });
  const outM = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: vs, fragmentShader: `varying vec2 u;uniform sampler2D C,A;uniform vec2 px;uniform float on;${lin}
    void main(){vec3 c=texture2D(C,u).rgb;if(on>0.){float z=Z(u),a=0.,w=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)*px;float k=max(.001,1.-abs(Z(q)-z)/(.05*z+.05));a+=texture2D(A,q).r*k;w+=k;}a/=w;float l=max(c.r,max(c.g,c.b));c*=mix(mix(vec3(a),vec3(1.),vec3(.1,.04,0.)*(1.-a)),vec3(1.),smoothstep(.9,2.2,l));}
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}` });
  const pass = (m, t) => { quad.material = m; renderer.setRenderTarget(t); renderer.render(sc, oc); };
  return {
    size(w, h) { w = Math.max(2, Math.floor(w)); h = Math.max(2, Math.floor(h)); if (rt.width === w && rt.height === h) return; rt.setSize(w, h); ao.setSize(w >> 1, h >> 1); U.px.value.set(2 / w, 2 / h); },
    draw(scene, cam, occ) {
      renderer.setRenderTarget(rt); renderer.render(scene, cam); U.on.value = occ ? 1 : 0; U.k.value = Math.max(1, occ); U.nf.value.set(cam.near, cam.far); U.pj.value.set(cam.projectionMatrix.elements[0], cam.projectionMatrix.elements[5]);
      const sh = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; if (occ) pass(aoM, ao); pass(outM, null); renderer.shadowMap.autoUpdate = sh;
    }
  };
}
