// Vật liệu PBR sinh bằng công thức, không dùng ảnh. Khối noise 3D 64×64×64: kênh A là độ cao, kênh RGB là độ dốc (normal map ba chiều).
import * as THREE from 'three';
const N = 64, V = new Float32Array(N * N * N), data = new Uint8Array(N * N * N * 4), id = (x, y, z) => (x & 63) + (y & 63) * N + (z & 63) * N * N;
{ let s = 20270206; for (let i = 0; i < V.length; i++) { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; V[i] = ((t ^ t >>> 14) >>> 0) / 4294967296; }
  for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = id(x, y, z) * 4, g = (a, b) => ((a - b) / 2 + .5) * 255; data[o] = g(V[id(x + 1, y, z)], V[id(x - 1, y, z)]); data[o + 1] = g(V[id(x, y + 1, z)], V[id(x, y - 1, z)]); data[o + 2] = g(V[id(x, y, z + 1)], V[id(x, y, z - 1)]); data[o + 3] = V[id(x, y, z)] * 255; } }
const tex = new THREE.Data3DTexture(data, N, N, N); tex.format = THREE.RGBAFormat; tex.wrapS = tex.wrapT = tex.wrapR = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.needsUpdate = true;
export const noiseU = { uN: { value: tex }, uAmt: { value: 1 }, uWet: { value: 0 } };
export const NOISE = `uniform highp sampler3D uN;uniform float uAmt;
float nz(vec3 p){return texture(uN,p/${N}.).a;}
float ns(vec3 p){return clamp((texture(uN,p/${N}.,-.8).a-.5)*1.7+.5,0.,1.);}
vec3 ng(vec3 p){return texture(uN,p/${N}.,-.4).rgb-.5;}
const mat3 RT=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*nz(p);p=RT*p*2.03+3.7;w*=.5;}return a/.969;}
`;

// ---- bóng mềm: bóng sát chân vật thì sắc, càng xa vật thì càng nhòe (tìm vật chắn rồi mới lấy mẫu)
{ const c = THREE.ShaderChunk.shadowmap_pars_fragment, a = c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'), b = c.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )', a);
  if (a > 0 && b > a) THREE.ShaderChunk.shadowmap_pars_fragment = c.slice(0, a) + `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
      // shadowRadius = tỉ lệ đổi chênh lệch độ sâu ra bề rộng vùng nhòe
      vec3 dx = dFdx( shadowCoord.xyz ), dy = dFdy( shadowCoord.xyz ); float det = dx.x * dy.y - dx.y * dy.x; vec2 gr = abs( det ) > 1e-14 ? vec2( dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z ) / det : vec2( 0.0 ); gr = clamp( gr, -2.0, 2.0 ); // độ nghiêng của mặt nhận bóng, để không tự đổ bóng lên mình
      float tx = 1.0 / shadowMapSize.x, ph = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853, sr = 0.0045, zb = 0.0, nb = 0.0, rad = abs( shadowRadius ); int n0 = shadowRadius < 0.0 ? 5 : 8, n1 = shadowRadius < 0.0 ? 7 : 14; // bán kính âm: mức Vừa, lấy ít mẫu hơn
      for ( int i = 0; i < n0; i ++ ) { float q = ( float( i ) + 0.5 ) / float( n0 ), an = float( i ) * 2.3999632 + ph; vec2 o = vec2( cos( an ), sin( an ) ) * sqrt( q ) * sr; float d = unpackRGBAToDepth( texture2D( shadowMap, shadowCoord.xy + o ) ); if ( d < shadowCoord.z + min( dot( gr, o ), 0.0 ) - 0.0004 ) { zb += d; nb += 1.0; } }
      if ( nb > 0.0 ) { float pr = clamp( ( shadowCoord.z - zb / nb ) * rad, 1.4 * tx, sr ); shadow = 0.0;
        for ( int i = 0; i < n1; i ++ ) { float q = ( float( i ) + 0.5 ) / float( n1 ), an = float( i ) * 2.3999632 + ph; vec2 o = vec2( cos( an ), sin( an ) ) * sqrt( q ) * pr; shadow += texture2DCompare( shadowMap, shadowCoord.xy + o, shadowCoord.z + min( dot( gr, o ), 0.0 ) ); }
        shadow /= float( n1 ); }
    ` + c.slice(b); }

// Gắn normal, roughness, tán xạ dưới bề mặt (SSS) vào MeshStandardMaterial. full: cảnh vật đứng yên; không full: người, xe, đồ nhỏ
export function grain(mat, full) {
  mat.customProgramCacheKey = () => full ? 'van-canh' : 'van-min'; // thiếu dòng này hai loại sẽ dùng chung một shader
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, noiseU);
    s.vertexShader = 'varying vec3 vP;varying vec3 vL;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vL=normal;');
    s.fragmentShader = 'varying vec3 vP;varying vec3 vL;uniform mat3 normalMatrix;uniform float uWet;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    vec3 c0=diffuseColor.rgb,G=vec3(0.),sss=vec3(0.);float rgh=.8,wrap=0.;
    ` + (full ? `
    float up=smoothstep(.55,.9,vL.y),mx=max(c0.r,max(c0.g,c0.b)),mn=min(c0.r,min(c0.g,c0.b)),sat=(mx-mn)/max(mx,.001);
    float green=smoothstep(0.,.05,c0.g-max(c0.r,c0.b))+smoothstep(.02,.1,c0.g-c0.b)*smoothstep(-.09,0.,c0.g-c0.r)*up*.8;green=min(green,1.)*mix(smoothstep(.62,.8,sat),smoothstep(.3,.5,sat),up);
    float grey=(1.-smoothstep(.12,.42,sat))*(1.-smoothstep(.55,.85,mx)),leaf=green*(1.-smoothstep(.96,.995,vL.y));
    float roof=smoothstep(.45,.6,vL.y)*(1.-smoothstep(.97,.99,vL.y))*smoothstep(.08,.2,c0.r-c0.g)*step(2.,vP.y);
    rgh=mix(mix(.86,.93,grey),.52,leaf);sss=c0*vec3(1.25,1.35,.45)*leaf;
    float fw=length(fwidth(vP));if(uAmt>0.){vec3 c=c0,p=vP;p+=(vec3(nz(p*.7),nz(p*.7+19.),nz(p*.7+41.))-.5)*.5;
      float big=ns(p*.13)*.55+ns(RT*p*.34)*.45,mid=ns(RT*p*1.1+7.),fin=ns(p*4.6+3.),mic=ns(RT*vP*17.),dust=ns(vP*43.);
      float t=((big-.5)*(.18+.34*up)+(mid-.5)*.17+(fin-.5)*.17+(mic-.5)*.2)*mix(1.,.72,smoothstep(.45,.8,mx));
      // cỏ và lá
      float lf=1.-up;vec3 g=c;if(green>.01){g=c*(1.+t*1.5+lf*((ns(vP*2.3+11.)-.5)*.6+(ns(RT*vP*6.5)-.5)*.7)+(ns(vec3(vP.x*9.,vP.y*3.,vP.z*9.))-.5)*.6);g=mix(g,g*vec3(1.5,1.12,.62),smoothstep(.48,.78,big*.6+mid*.4)*.6);g*=1.-.4*smoothstep(.5,.24,mid*.5+fin*.5)-lf*.38*smoothstep(.5,.2,ns(vP*4.2+29.));}
      // đất, bê tông, nhựa đường
      vec3 e=c*(1.+t);float rough=mix(.35,1.,grey);if(up>.01&&green<.99){float pl=ns(p*.55+31.)*.6+fin*.4;e*=1.+(dust-.5)*.6*rough*up;e*=1.-.1*up*smoothstep(.55,.75,pl);
      float cr=abs(nz(p*.42+53.)+.35*nz(p*1.7)+.12*nz(p*6.)-.735);e*=1.-.3*grey*up*(1.-smoothstep(.0,.0045+fw*.55,cr))*smoothstep(.45,.65,nz(vP*.19+77.));}
      // tường
      vec3 w=c;if(up<.99&&green<.99){float run=ns(vec3(vP.x*3.1,vP.y*.22,vP.z*3.1))*.65+ns(vec3(vP.x*8.,vP.y*.5,vP.z*8.))*.35;w=c*(1.+t*.8);w*=1.-.11*smoothstep(.52,.8,run);w*=1.-.17*smoothstep(.9,0.,vP.y+(mid-.5)*1.1)*step(-.3,vP.y);}
      vec3 q=mix(mix(w,e,up),g,green);
      // normal map: cộng độ dốc của từng lớp noise
      G=transpose(RT)*ng(RT*p*1.1+7.)*.22+ng(p*4.6+3.)*.36+transpose(RT)*ng(RT*vP*17.)*mix(.34,.5,rough)+ng(vP*43.)*.34*up*rough;G*=mix(1.,1.5,green);G+=ng(vP*6.5)*.9*leaf;
      // mái ngói: từng viên lượn sóng, hàng dưới bị hàng trên phủ bóng
      if(roof>.01){vec3 h=normalize(vec3(-vL.z,0.,vL.x)+1e-5),d=cross(vL,h);float a=dot(vP,h)*3.4,b=dot(vP,d)*2.6+floor(a)*.0,fb=fract(b),aa=1.-smoothstep(.25,.6,fwidth(a));G+=h*cos(a*6.2831853)*.75*roof*aa;q*=mix(1.,mix(.62,1.06,smoothstep(0.,.22,fb))*(.92+.16*nz(vec3(floor(a),floor(b),3.))),roof*aa);}
      // roughness map: chỗ mòn thì bóng hơn, chỗ bụi thì nhám hơn
      rgh=clamp(rgh+(mid-.5)*.22+(mic-.5)*.16-smoothstep(.6,.85,big)*.14*grey,.3,1.);
      // mặt đường ướt khi trời mưa, chỗ trũng đọng nước
      float pud=uWet*up*(1.-green)*smoothstep(.995,.999,vL.y)*step(vP.y,3.);if(pud>0.){float pd=smoothstep(.5,.62,nz(p*.4+13.)*.7+nz(p*1.3)*.3);q*=mix(1.,.62,pud);rgh=mix(rgh,mix(.42,.05,pd),pud);G*=1.-pud*mix(.5,.97,pd);}
      diffuseColor.rgb=mix(c,max(q,0.),uAmt);}`
    : `
    float mx=max(c0.r,max(c0.g,c0.b)),rg=c0.r/max(c0.g,.001),gb=c0.g/max(c0.b,.001),skin=smoothstep(1.35,1.6,rg)*(1.-smoothstep(2.5,2.9,rg))*smoothstep(1.3,1.5,gb)*(1.-smoothstep(2.7,3.2,gb))*smoothstep(.12,.3,c0.r);
    float dark=1.-smoothstep(.02,.08,mx);rgh=mix(mix(.62,.42,dark),.5,skin);sss=c0*vec3(1.,.32,.18)*skin;wrap=skin;
    float glass=step(distance(c0,vec3(.0194,.0319,.0452)),.002),coat=max(glass,step(distance(c0,vec3(.4342,.0060,.0137)),.004));coat=max(coat,step(distance(c0,vec3(0.0284,0.1878,0.7305)),.004)+step(distance(c0,vec3(0.9131,0.5776,0.0030)),.004)+step(distance(c0,vec3(0.0060,0.3613,0.0685)),.004));coat=max(coat,max(step(distance(c0,vec3(0.8550,0.0423,0.0086)),.004),step(distance(c0,vec3(0.8796,0.8963,0.9131)),.004))); // kính và sơn bóng của xe VF3: nhẵn, phản chiếu trời
    rgh=mix(rgh,mix(.24,.07,glass),coat);
    if(uAmt>0.&&coat<.5){float a=ns(vP*9.),b=ns(RT*vP*38.),d=ns(vP*95.);diffuseColor.rgb=c0*(1.+((a-.5)*.12+(b-.5)*.1+(d-.5)*.08)*(1.-skin*.6));G=(transpose(RT)*ng(RT*vP*38.)*.22+ng(vP*95.)*.2)*(1.-skin*.7);rgh=clamp(rgh+(a-.5)*.2+(b-.5)*.12,.25,1.);}`))
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rgh;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    if(uAmt>0.){vec3 gv=normalMatrix*G;normal=normalize(normal-(gv-dot(gv,normal)*normal));}`)
      // SSS: sau vòng lặp đèn, directLight là mặt trời hoặc mặt trăng, màu đã nhân bóng đổ
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
    #if NUM_DIR_LIGHTS > 0
    {float nl=dot(normal,directLight.direction),bk=pow(saturate(dot(geometryViewDir,-normalize(directLight.direction+normal*.35))),3.);
    vec3 sl=directionalLights[0].color*.3183;` + (full ? `reflectedLight.directDiffuse+=sss*sl*(bk*.9+saturate(-nl)*.28+saturate(.5-abs(nl))*.12)*mix(.35,1.,saturate(directLight.color.g/max(directionalLights[0].color.g,.001)));` : `float soft=saturate((nl+.45)/1.45)-saturate(nl);reflectedLight.directDiffuse+=sss*directLight.color*.3183*(soft*1.1+bk*.6);`) + `}
    #endif`);
  };
  return mat;
}
