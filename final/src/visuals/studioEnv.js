import * as THREE from 'three';

// A tiny procedural "photo studio" used purely as a reflection source, so
// chrome surfaces pick up the vinyl palette: deep violet room, warm amber
// edge light, a cool blue streak and soft white softboxes.
export function createStudioEnv(renderer) {
  const scene = new THREE.Scene();

  const roomMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {},
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vP;
      void main(){
        float y = vP.y * 0.5 + 0.5;
        vec3 floorC = vec3(0.02, 0.01, 0.07);
        vec3 midC   = vec3(0.30, 0.15, 0.80);
        vec3 horizon= vec3(0.95, 0.45, 0.70);
        vec3 topC   = vec3(0.10, 0.06, 0.32);
        vec3 c = mix(floorC, midC, smoothstep(0.0, 0.5, y));
        c = mix(c, horizon, smoothstep(0.42, 0.52, y) * (1.0 - smoothstep(0.52, 0.66, y)));
        c = mix(c, topC, smoothstep(0.6, 1.0, y));
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), roomMat));

  const panel = (w, h, color, intensity, pos) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide })
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  panel(18, 6, '#ffffff', 3.2, [-18, 14, 12]);   // key softbox
  panel(5, 26, '#ffb48a', 3.0, [26, 2, -4]);     // warm edge light (the record's orange glint)
  panel(22, 3, '#7f9bff', 3.5, [0, 8, -26]);     // cool blue streak
  panel(10, 10, '#ff8fc7', 2.0, [-20, -6, -14]); // pink fill
  panel(14, 4, '#ffffff', 2.0, [10, 24, 6]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.03);
  pmrem.dispose();
  scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
  return rt.texture;
}
