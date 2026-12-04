import * as THREE from 'three';

// Wobbling "liquid chrome" blob. A standard physical material with a vertex
// shader patch: the sphere is pushed in/out by 3D noise, and the normal is
// rebuilt from neighbouring displaced points so reflections stay correct.
const NOISE = /* glsl */`
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
`;

export function createLiquidMetal({ envMap, color = 0xffffff, amp = 0.2, freq = 0.8, speed = 0.3, radius = 1, seed = 0 }) {
  const uniforms = { uTime: { value: 0 }, uAmp: { value: amp }, uFreq: { value: freq }, uSpeed: { value: speed }, uSeed: { value: seed } };

  const material = new THREE.MeshPhysicalMaterial({
    color,
    metalness: 1,
    roughness: 0.12,
    envMap,
    envMapIntensity: 1.35,
    iridescence: 1,
    iridescenceIOR: 1.7,
    iridescenceThicknessRange: [180, 520],
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms = Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uTime; uniform float uAmp; uniform float uFreq; uniform float uSpeed; uniform float uSeed;
        ${NOISE}
        vec3 displace(vec3 p){
          float t = uTime * uSpeed + uSeed;
          float n = snoise(p * uFreq + vec3(t, t * 0.7, -t * 0.5));
          n += 0.2 * snoise(p * uFreq * 2.0 - vec3(t * 0.6));
          return p * (1.0 + uAmp * n);
        }`)
      .replace('#include <beginnormal_vertex>', `
        vec3 nrm0 = normalize(position);
        vec3 tA = normalize(cross(nrm0, abs(nrm0.y) > 0.99 ? vec3(1.0,0.0,0.0) : vec3(0.0,1.0,0.0)));
        vec3 tB = normalize(cross(nrm0, tA));
        float e = 0.012;
        vec3 pc = displace(position);
        vec3 pa = displace(normalize(position + tA * e) * length(position));
        vec3 pb = displace(normalize(position + tB * e) * length(position));
        vec3 objectNormal = normalize(cross(pa - pc, pb - pc));
        if (dot(objectNormal, nrm0) < 0.0) objectNormal = -objectNormal;
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3( tangent.xyz );
        #endif`)
      .replace('#include <begin_vertex>', 'vec3 transformed = pc;');
  };
  material.customProgramCacheKey = () => 'kinesis-liquid-metal';

  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 48), material);
  mesh.userData.uniforms = uniforms;
  return mesh;
}
