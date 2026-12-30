// Hạt bay trong không khí và khói. Vị trí tính hết trong shader nên rất nhẹ: mỗi hạt quấn vòng quanh máy quay
import * as THREE from 'three';
const seeds = (n, f) => { const g = new THREE.BufferGeometry(), a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('s', new THREE.BufferAttribute(a, 4)); f?.(g); return g; };
const HEAD = 'attribute vec4 s;uniform float T,px,amt;uniform vec3 c;varying vec4 v;varying float a;\n';
export function makeAir(scene, T) {
  const px = { value: 700 }, eye = { value: new THREE.Vector3() }, all = [];
  const mk = (n, vs, fs, add, pre = '') => { const m = new THREE.ShaderMaterial({ uniforms: { T, px, c: eye, amt: { value: 0 }, day: { value: 1 } }, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: HEAD + pre + 'void main(){' + vs + '}', fragmentShader: 'varying vec4 v;varying float a;uniform float day;void main(){vec2 q=gl_PointCoord-.5;' + fs + '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }), o = new THREE.Points(seeds(n), m); o.frustumCulled = false; o.visible = false; scene.add(o); all.push(o); return o; };
  const wrap = (x, y, z) => `vec3 B=vec3(${x}.,${y}.,${z}.);`;
  // cánh hoa mai, hoa đào: rơi chao lượn
  const petal = mk(150, wrap(34, 11, 34) + 'float t=T*(.35+s.w*.3)+s.w*60.;vec3 p=s.xyz*B;p.y-=t;p.x+=T*.5+sin(t*2.1+s.x*9.)*.8;p.z+=cos(t*1.7+s.z*9.)*.7;p.xz=mod(p.xz-c.xz+B.xz*.5,B.xz)-B.xz*.5+c.xz;p.y=mod(p.y,B.y);vec4 m=viewMatrix*vec4(p,1.);float f=smoothstep(B.y,B.y-2.,p.y)*smoothstep(0.,.25,p.y);a=f*amt*smoothstep(.8,2.5,-m.z)*step(s.y,amt);v=vec4(t*3.+s.x*6.,sin(t*4.+s.z*6.),s.w,0.);gl_Position=projectionMatrix*m;gl_PointSize=px*.13/-m.z;',
    'float k=cos(v.x),l=sin(v.x);q=vec2(q.x*k-q.y*l,q.x*l+q.y*k);q.x/=.35+.65*abs(v.y);float d=length(q*vec2(1.35,1.));if(d>.46||a<.02)discard;vec3 k0=v.z>.72?vec3(.95,.36,.46):vec3(1.,.66,.06);gl_FragColor=vec4(k0*(.65+.35*abs(v.y))*day,a*smoothstep(.46,.4,d));');
  // đom đóm: bay lơ lửng, chớp tắt
  const fly = mk(110, wrap(46, 4, 46) + 'vec3 p=s.xyz*B;float t=T*.35+s.w*40.;p+=vec3(sin(t*1.3+s.y*6.),sin(t*1.9)*.35,cos(t*1.1+s.x*6.))*1.4;p.xz=mod(p.xz-c.xz+B.xz*.5,B.xz)-B.xz*.5+c.xz;p.y=.35+p.y*.8;vec4 m=viewMatrix*vec4(p,1.);a=amt*pow(max(0.,sin(T*(1.1+s.x)+s.w*30.)),3.)*smoothstep(1.,3.,-m.z);v=s;gl_Position=projectionMatrix*m;gl_PointSize=max(3.,px*.34/-m.z);',
    'float d=length(q)*2.;float g=pow(max(0.,1.-d),2.6)+smoothstep(.22,.1,d)*1.4;gl_FragColor=vec4(vec3(.75,1.,.22)*g*a*1.6,1.);', true);
  // bụi li ti lấp lánh trong nắng
  const dust = mk(260, wrap(16, 7, 16) + 'vec3 p=s.xyz*B;float t=T*.12+s.w*30.;p+=vec3(sin(t*2.+s.y*6.)*.8+T*.12,sin(t*1.4+s.x*6.)*.5,cos(t*1.7)*.8);p=mod(p-c+B*.5,B)-B*.5+c;vec4 m=viewMatrix*vec4(p,1.);a=amt*(.35+.65*pow(.5+.5*sin(T*1.6+s.w*50.),4.))*smoothstep(.6,2.,-m.z)*smoothstep(8.,5.,-m.z);v=s;gl_Position=projectionMatrix*m;gl_PointSize=clamp(px*.016/-m.z,1.5,7.);',
    'gl_FragColor=vec4(vec3(1.,.86,.6)*smoothstep(.5,.0,length(q))*a*.55,1.);', true);
  let smoke = null;
  return {
    // khói nhang, khói bếp, tàn lửa: em = [{p, r, h, n, c, life, fire}]
    load(em) { if (smoke) { scene.remove(smoke); smoke.geometry.dispose(); smoke.material.dispose(); all.splice(all.indexOf(smoke), 1); smoke = null; } if (!em.length) return;
      const P = [], S = [], K = [], L = []; for (const e of em) for (let i = 0; i < e.n; i++) { P.push(e.p.x, e.p.y, e.p.z); S.push(Math.random(), Math.random(), Math.random(), (i + Math.random() * .5) / e.n); K.push(e.r, e.h, e.life, e.fire ? 1 : 0); }
      smoke = mk(1, 'float t=fract(T/k.z+s.w);vec3 p=position;float w=t*t*k.y*.32;p.y+=t*k.y;p.x+=sin(T*.9+t*5.+s.x*.8)*w*.6+(s.x-.5)*k.x*(1.+t)+w*.5;p.z+=cos(T*.7+t*4.3+s.y*.8)*w*.6+(s.y-.5)*k.x*(1.+t);vec4 m=viewMatrix*vec4(p,1.);v=vec4(k.w,t,s.xy);a=amt*(k.w>.5?(1.-t)*step(.25,s.z):smoothstep(0.,.12,t)*pow(1.-t,1.5)*(k.x>.2?.3:.75))*smoothstep(.4,1.4,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(420.,px*(k.w>.5?.035:k.x*(1.1+t*5.))/-m.z);',
        'float d=length(q)*2.;if(d>1.)discard;if(v.x>.5){gl_FragColor=vec4(vec3(3.,1.1,.25)*(1.-d),a*(1.-d));}else{float n=.75+.25*sin(q.x*9.+v.z*20.+v.y*4.)*sin(q.y*8.+v.w*20.);gl_FragColor=vec4(vec3(.82,.84,.88)*(.45+.55*day),a*pow(1.-d,1.4)*n);}', false, 'attribute vec4 k;');
      const g = smoke.geometry; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(S, 4)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 4)); },
    step(cam, h, { petals = 0, flies = 0, motes = 0, puff = 1, night = 0 }) {
      px.value = h / (2 * Math.tan(cam.fov * Math.PI / 360)); eye.value.copy(cam.position);
      for (const [o, v] of [[petal, petals], [fly, flies], [dust, motes], [smoke, puff]]) if (o) { o.material.uniforms.amt.value = v; o.visible = v > .02; o.material.uniforms.day.value = 1 - night * .72; }
    },
    hide() { const was = all.map(o => o.visible); all.forEach(o => { o.visible = false; }); return () => all.forEach((o, i) => { o.visible = was[i]; }); }
  };
}
