import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createStudioEnv } from '../visuals/studioEnv';
import { createLiquidMetal } from '../visuals/liquidMetal';

// Fixed full-viewport canvas behind the Home page: slow liquid-chrome blobs,
// a couple of chrome rings and drifting dust. `scrollRef.current` is the
// current scroll position in px (written by Home), used for parallax.
export default function ChromeBackground({ scrollRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch { return undefined; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 11);
    const env = createStudioEnv(renderer);
    scene.environment = env;

    const world = new THREE.Group();
    scene.add(world);

    // [x, y, z, radius, amp, seed, tint]
    const defs = [
      [4.4, 0.5, -1.0, 1.9, 0.21, 1, 0xffffff],
      [1.2, -3.4, -4.0, 1.0, 0.2, 7, 0xe9ddff],
      [-0.4, -7.6, -2.0, 1.7, 0.22, 3, 0xffffff],
      [-4.4, -12.5, -2.5, 2.0, 0.2, 11, 0xf5e9ff],
      [4.8, -16.5, -3.0, 1.6, 0.21, 5, 0xffffff],
    ];
    const blobs = defs.map(([x, y, z, r, amp, seed, tint]) => {
      const m = createLiquidMetal({ envMap: env, color: tint, amp, radius: r, seed });
      m.position.set(x, y, z);
      m.userData.base = new THREE.Vector3(x, y, z);
      m.userData.phase = seed;
      world.add(m);
      return m;
    });

    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 1, roughness: 0.16, envMap: env, envMapIntensity: 1.3,
      iridescence: 1, iridescenceIOR: 1.6, clearcoat: 1,
    });
    const rings = [
      [1.5, 2.9, -2.5, 1.1, 0.16],
      [5.8, -4.6, -2.5, 0.8, 0.12],
      [-1.2, -10, -1.5, 1.2, 0.17],
    ].map(([x, y, z, R, r], i) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(R, r, 48, 120), ringMat);
      t.position.set(x, y, z);
      t.userData.base = new THREE.Vector3(x, y, z);
      t.userData.spin = 0.12 + i * 0.05;
      world.add(t);
      return t;
    });

    // Drifting dust
    const N = 240;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = -Math.random() * 26 + 4;
      pos[i * 3 + 2] = -Math.random() * 10 - 1;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xcdbfff, size: 0.045, transparent: true, opacity: 0.7, depthWrite: false }));
    world.add(dust);

    let xScale = 1, objScale = 1;
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      xScale = Math.min(1, Math.max(0.3, (w / h) * 0.75)); // keep objects on-screen on phones
      objScale = w / h < 0.8 ? 0.6 : 1;                      // and smaller, so text stays readable
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => { mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2; mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener('pointermove', onMove);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let raf = 0, smoothScroll = 0, visible = true;
    const onVis = () => { visible = !document.hidden; };
    document.addEventListener('visibilitychange', onVis);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const target = scrollRef?.current || 0;
      smoothScroll += (target - smoothScroll) * 0.08;
      const unit = 0.0105; // px -> world units
      world.position.y = smoothScroll * unit;

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      camera.position.x = mouse.x * 0.7;
      camera.position.y = -mouse.y * 0.45;
      camera.lookAt(0, 0, 0);

      for (const b of blobs) {
        b.userData.uniforms.uTime.value = t;
        const p = b.userData.phase;
        b.position.x = b.userData.base.x * xScale + Math.sin(t * 0.25 + p) * 0.5;
        b.position.y = b.userData.base.y + Math.cos(t * 0.21 + p * 1.3) * 0.45;
        b.scale.setScalar(objScale);
        b.rotation.y = t * 0.1 + p;
        b.rotation.x = t * 0.06;
      }
      for (const r of rings) {
        r.position.x = r.userData.base.x * xScale;
        r.scale.setScalar(objScale);
        r.rotation.x = t * r.userData.spin;
        r.rotation.y = t * r.userData.spin * 0.8;
        r.position.y = r.userData.base.y + Math.sin(t * 0.3 + r.userData.spin * 10) * 0.35;
      }
      dust.rotation.y = t * 0.012;
      renderer.render(scene, camera);
    };
    if (reduce) { frame(); cancelAnimationFrame(raf); } else { frame(); }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      blobs.forEach((b) => { b.geometry.dispose(); b.material.dispose(); });
      rings.forEach((r) => r.geometry.dispose());
      ringMat.dispose(); dustGeo.dispose(); dust.material.dispose(); env.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} className="chrome-bg" aria-hidden="true" />;
}
