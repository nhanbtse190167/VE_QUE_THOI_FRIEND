// Vẽ cảnh ra bộ đệm HDR, rồi lần lượt: ambient occlusion, tia sáng xuyên không khí (volumetric light), nhòe chuyển động, đổi tông và chỉnh màu
import * as THREE from 'three';
export function makePost(renderer) {
  const depth = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType), rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: depth }), ao = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }), half = { type: THREE.HalfFloatType, depthBuffer: false }, vol = new THREE.WebGLRenderTarget(4, 4, half), mid = new THREE.WebGLRenderTarget(4, 4, half);
  const NL = 8, M4 = () => new THREE.Matrix4(), V3 = () => new THREE.Vector3();
  const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))), sc = new THREE.Scene(), oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad);
  const vs = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', U = { D: { value: depth }, C: { value: rt.texture }, A: { value: ao.texture }, pi: { value: new THREE.Matrix4() }, pj: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() }, on: { value: 1 }, k: { value: 1 }, nf: { value: new THREE.Vector2() },
    V: { value: vol.texture }, H: { value: mid.texture }, S: { value: null }, von: { value: 0 }, sM: { value: M4() }, sd: { value: V3() }, sc: { value: new THREE.Color() }, up: { value: V3() }, ey: { value: 0 }, lp: { value: Array.from({ length: NL }, () => new THREE.Vector4()) }, lc: { value: Array.from({ length: NL }, () => new THREE.Vector4()) }, ln: { value: 0 },
    cw: { value: M4() }, pv: { value: M4() }, mb: { value: 0 }, me: { value: new THREE.Vector4() }, gs: { value: V3() }, gh: { value: V3() }, gk: { value: new THREE.Vector4(1, 0, 0, 0) } };
  const lin = 'uniform sampler2D D;uniform vec2 nf;float Z(vec2 p){float z=texture2D(D,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}';
  const aoM = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: vs, fragmentShader: `varying vec2 u;uniform vec2 pj,px;uniform float k;${lin}
    vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*z/pj,-z);}
    void main(){vec3 p=P(u);float z=-p.z/k;if(z>90.){gl_FragColor=vec4(1.);return;}
    vec3 r=P(u+vec2(px.x,0.))-p,l=p-P(u-vec2(px.x,0.)),t=P(u+vec2(0.,px.y))-p,b=p-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
    float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,R=.85*k,s=0.;vec2 sr=min(R*pj/(z*k)*.5,vec2(.16));
    for(int i=0;i<12;i++){float q=(float(i)+.5)/12.,a=float(i)*2.3999632+ph;vec3 d=P(u+vec2(cos(a),sin(a))*q*sr)-p;float m=length(d);s+=max(0.,dot(d/max(m,1e-4),n)-.12-.0025*z)*(1.-smoothstep(R*.5,R*1.25,m));}
    gl_FragColor=vec4(vec3(mix(pow(clamp(1.-s/12.*3.1,0.,1.),1.35),1.,smoothstep(45.,90.,z))),1.);}` });
  const PV = 'vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*z/pj,-z);}';
  // tia nắng: đi dọc tia nhìn, chỗ nào không nằm trong bóng đổ thì cộng thêm ánh nắng. Đèn đường: lấy mẫu quanh chỗ tia nhìn gần bóng đèn nhất, đèn cao thì tỏa hình nón xuống đất
  const volM = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: vs, fragmentShader: `varying vec2 u;uniform sampler2D S;uniform vec2 pj;uniform mat4 sM;uniform vec3 sd,sc,up;uniform float ey,ln;uniform vec4 lp[${NL}],lc[${NL}];${lin}${PV}
    #include <packing>
    void main(){vec3 p=P(u);float L=length(p),T=min(L,62.);vec3 d=p/L;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.;
    for(int i=0;i<18;i++){float t=(float(i)+j)/18.;t*=t;vec3 q=d*T*t;vec3 s=(sM*vec4(q,1.)).xyz;float l=all(lessThan(abs(s-.5),vec3(.5)))?step(s.z-.0015,unpackRGBAToDepth(texture2D(S,s.xy))):1.;a+=l*exp(-max(ey+dot(q,up),0.)*.075)*2.*(float(i)+j)/18.*T/18.;}
    float m=dot(d,sd),g=.62;vec3 c=sc*a*(.05+.5*(1.-g*g)/pow(1.+g*g-2.*g*m,1.5));
    if(ln>0.)for(int i=0;i<${NL};i++){vec4 q=lp[i];if(q.w<=0.)continue;float R=lc[i].w>0.?q.w:q.w*.6,tc=dot(q.xyz,d),h2=dot(q.xyz,q.xyz)-tc*tc;if(h2>R*R)continue;float w=sqrt(R*R-h2),t0=max(0.,tc-w),t1=min(L,tc+w);if(t1<=t0)continue;float e=0.;
      for(int k=0;k<6;k++){vec3 v=d*mix(t0,t1,(float(k)+j)/6.)-q.xyz;float r=length(v),f=1.-r/R;float cn=lc[i].w>0.?smoothstep(.62,.93,-dot(v/max(r,.01),up)):1.;e+=cn*f*f/(1.+r*.6);}c+=lc[i].rgb*e*(t1-t0)/6.*ln;}
    gl_FragColor=vec4(c,1.);}` });
  // ghép AO và ánh sáng vào cảnh; kênh alpha ghi chỗ nào được nhòe (người chơi và xe đang lái thì không)
  const mixM = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: vs, fragmentShader: `varying vec2 u;uniform sampler2D C,A,V;uniform vec2 px,pj;uniform float on,von;uniform mat4 cw;uniform vec4 me;${lin}${PV}
    void main(){vec3 c=texture2D(C,u).rgb;if(on>0.){float z=Z(u),a=0.,w=0.;vec3 s=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)*px;float k=max(.001,1.-abs(Z(q)-z)/(.05*z+.05));a+=texture2D(A,q).r*k;s+=texture2D(V,q).rgb*k;w+=k;}a/=w;float l=max(c.r,max(c.g,c.b));c*=mix(mix(vec3(a),vec3(1.),vec3(.1,.04,0.)*(1.-a)),vec3(1.),smoothstep(.9,2.2,l));c+=s/w*von;}
    vec3 q=(cw*vec4(P(u),1.)).xyz-me.xyz;gl_FragColor=vec4(c,smoothstep(me.w,me.w*1.5,length(q*vec3(1.,.75,1.))));}` });
  const outM = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: vs, fragmentShader: `varying vec2 u;uniform sampler2D H;uniform vec2 pj;uniform mat4 cw,pv;uniform float mb;uniform vec3 gs,gh;uniform vec4 gk;${lin}${PV}
    void main(){vec4 h=texture2D(H,u);vec3 c=h.rgb;if(mb>0.&&h.a>0.){vec4 o=pv*(cw*vec4(P(u),1.));if(o.w>.05){vec2 v=(u-(o.xy/o.w*.5+.5))*mb*h.a;float n=length(v);v*=min(1.,.045/max(n,1e-5));if(n>.0008){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=1.;c=min(c,vec3(8.));for(int i=0;i<10;i++){vec2 q=u+v*((float(i)+j)/10.-.5);vec4 s=texture2D(H,clamp(q,.001,.999));c+=min(s.rgb,vec3(8.))*s.a;w+=s.a;}c/=w;}}}
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if(gk.w>0.){vec3 g=gl_FragColor.rgb;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,gk.x);g=clamp(g,0.,1.);g=mix(g,g*g*(3.-2.*g),gk.y);g+=gs*(1.-l)*(1.-l)+gh*l*(1.3-.6*l);vec2 e=(u-.5)*vec2(1.,.9);g*=1.-gk.z*smoothstep(.12,.62,dot(e,e)*1.6);gl_FragColor.rgb=mix(gl_FragColor.rgb,clamp(g,0.,1.),gk.w);}
    gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}` });
  // vị trí máy quay ở khung hình trước, để biết cảnh vừa trôi đi bao nhiêu
  const was = { p: V3(), q: new THREE.Quaternion(), ok: false }, tm = M4(), tq = new THREE.Quaternion(), tv = V3(), one = new THREE.Vector3(1, 1, 1), tc = new THREE.Color();
  const pass = (m, t) => { quad.material = m; renderer.setRenderTarget(t); renderer.render(sc, oc); };
  return {
    size(w, h) { w = Math.max(2, Math.floor(w)); h = Math.max(2, Math.floor(h)); if (rt.width === w && rt.height === h) return; rt.setSize(w, h); ao.setSize(w >> 1, h >> 1); vol.setSize(w >> 1, h >> 1); mid.setSize(w, h); U.px.value.set(2 / w, 2 / h); },
    draw(scene, cam, occ, fx) {
      renderer.setRenderTarget(rt); renderer.render(scene, cam); U.on.value = occ ? 1 : 0; U.k.value = Math.max(1, occ); U.nf.value.set(cam.near, cam.far); U.pj.value.set(cam.projectionMatrix.elements[0], cam.projectionMatrix.elements[5]);
      const sh = renderer.shadowMap.autoUpdate, vm = cam.matrixWorldInverse, { sun, now, lamps } = fx, map = sun.shadow.map; renderer.shadowMap.autoUpdate = false; if (occ) pass(aoM, ao);
      U.cw.value.copy(cam.matrixWorld); U.von.value = 0;
      if (occ && fx.near && map) {
        U.von.value = 1; U.S.value = map.texture; U.sM.value.multiplyMatrices(sun.shadow.matrix, cam.matrixWorld); U.sd.value.copy(now.sd).normalize().transformDirection(vm); U.up.value.set(0, 1, 0).transformDirection(vm); U.ey.value = cam.position.y; U.sc.value.copy(now.sc).multiplyScalar(now.vl);
        U.ln.value = Math.max(0, now.night - .25) * 1.333; const near = U.ln.value ? lamps.map(l => [l.p.distanceTo(cam.position), l]).filter(l => l[0] < 60).sort((a, b) => a[0] - b[0]) : [], end = Math.min(60, near[NL]?.[0] ?? 60);
        for (let i = 0; i < NL; i++) { const l = near[i], v = U.lp.value[i]; if (!l) { v.w = 0; continue; } const tall = l[1].p.y > 5; tv.copy(l[1].p).applyMatrix4(vm); v.set(tv.x, tv.y, tv.z, tall ? 9.5 : 4.5); tc.set(l[1].color).multiplyScalar(Math.min(1, (end - l[0]) / 6) * (tall ? .5 : .08)); U.lc.value[i].set(tc.r, tc.g, tc.b, tall ? 1 : 0); }
        pass(volM, vol);
      }
      pass(mixM, mid);
      // nhòe chuyển động: phần xoay máy quay chỉ tính một ít cho đỡ chóng mặt; nhảy chỗ thì bỏ qua
      const far = was.p.distanceTo(cam.position); U.mb.value = 0; if (fx.blur && fx.near && was.ok && fx.dt > 0 && far / fx.dt < 45) { U.mb.value = Math.min(4, .026 / fx.dt); tq.copy(cam.quaternion).slerp(was.q, .35); U.pv.value.multiplyMatrices(cam.projectionMatrix, tm.compose(was.p, tq, one).invert()); }
      if (fx.dt > 0 || !was.ok) { was.p.copy(cam.position); was.q.copy(cam.quaternion); } was.ok = fx.near; U.me.value.set(fx.me.x, fx.me.y + .9, fx.me.z, fx.r);
      U.gs.value.copy(now.gs); U.gh.value.copy(now.gh); U.gk.value.set(now.sat, now.con, .2, fx.map ? 0 : 1); pass(outM, null); renderer.shadowMap.autoUpdate = sh;
    }
  };
}
