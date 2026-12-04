import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createStudioEnv } from '../visuals/studioEnv';

// A miniature, scripted Kinesis workspace. Everything it shows is a pure
// function of scroll progress p (0..1) so it scrubs forwards and backwards:
//   .00-.17  parts drop in and assemble
//   .20-.40  hand gestures: MOVE -> SCALE -> ROTATE on the selected plate
//   .40-.60  an AI command ("explode the assembly") is typed and executed
//   .60-.80  stress heatmap + live numbers
//   .80-1.0  collaborators join, AR / VR badges light up

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const PARTS = [
  { name: 'Base_Plate', size: [4.2, 0.18, 3.0], pos: [0, 0, 0], explode: -0.75, stress: 0.2, delay: 0.0 },
  { name: 'Pillar_Left', size: [0.3, 1.6, 0.3], pos: [-1.5, 0.89, 0], explode: -0.1, stress: 0.58, delay: 0.1 },
  { name: 'Pillar_Right', size: [0.3, 1.6, 0.3], pos: [1.5, 0.89, 0], explode: -0.1, stress: 0.66, delay: 0.18 },
  { name: 'Center_Bracket', size: [1.1, 0.5, 0.5], pos: [0, 0.5, 0], explode: 0.45, stress: 0.42, delay: 0.28 },
  { name: 'Top_Plate', size: [4.0, 0.14, 2.8], pos: [0, 1.78, 0], explode: 1.4, stress: 0.95, delay: 0.38 },
];
const TOP = 4;

const HEAT = [
  [0.0, new THREE.Color(0x1769e0)],
  [0.33, new THREE.Color(0x21c7d9)],
  [0.66, new THREE.Color(0xffd43b)],
  [1.0, new THREE.Color(0xe53935)],
];
const heatColor = (t, out) => {
  t = clamp01(t);
  for (let i = 1; i < HEAT.length; i++) {
    if (t <= HEAT[i][0]) {
      const [a, ca] = HEAT[i - 1], [b, cb] = HEAT[i];
      return out.copy(ca).lerp(cb, (t - a) / (b - a));
    }
  }
  return out.copy(HEAT[HEAT.length - 1][1]);
};

const AI_TEXT = 'explode the assembly';

export default function ShowcaseStage({ progressRef }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const viewRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const q = (k) => root.querySelector(`[data-k="${k}"]`);
    const el = {
      pill: q('pill'), hand: q('hand'), peerA: q('peerA'), peerB: q('peerB'),
      stress: q('stress'), mass: q('mass'), safety: q('safety'), bar: q('bar'),
      ai: q('ai'), aiAgents: q('aiAgents'), collab: q('collab'), ar: q('ar'), vr: q('vr'),
      items: [...root.querySelectorAll('[data-tree]')],
    };

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch { return undefined; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const env = createStudioEnv(renderer);
    scene.environment = env;
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(-4, 7, 5);
    scene.add(key);
    scene.add(new THREE.HemisphereLight(0xcdbfff, 0x1a0f5c, 0.6));

    const grid = new THREE.GridHelper(16, 32, 0x7a5cff, 0x2e1e86);
    grid.position.y = -0.8;
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    scene.add(grid);

    const group = new THREE.Group();
    scene.add(group);

    const tmp = new THREE.Color();
    const parts = PARTS.map((spec, idx) => {
      const geo = new THREE.BoxGeometry(...spec.size, 4, 10, 4);
      const count = geo.attributes.position.count;
      const base = new THREE.Color(idx === TOP ? 0x9c86ff : 0xd8d0f5);
      const colors = new Float32Array(count * 3);
      const heat = new Float32Array(count * 3);
      const basis = new Float32Array(count * 3);
      const [w, h] = spec.size;
      for (let i = 0; i < count; i++) {
        const x = geo.attributes.position.getX(i), y = geo.attributes.position.getY(i);
        const yn = (y / h) + 0.5;
        let s = spec.stress * (0.78 + 0.32 * (1 - Math.abs(x) / (w / 2 + 1e-3)));
        if (h > 1) s *= 1.18 - 0.55 * yn;
        heatColor(s, tmp);
        heat.set([tmp.r, tmp.g, tmp.b], i * 3);
        // subtle vertical sheen on the base colour
        tmp.copy(base).multiplyScalar(0.82 + 0.28 * yn);
        basis.set([tmp.r, tmp.g, tmp.b], i * 3);
      }
      colors.set(basis);
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true, metalness: 0.55, roughness: 0.28, envMap: env, envMapIntensity: 1.1,
        emissive: idx === TOP ? 0x2a1a78 : 0x000000,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const edgeMat = new THREE.LineBasicMaterial({ color: 0xe6dfff, transparent: true, opacity: 0.28 });
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), edgeMat));
      mesh.position.set(...spec.pos);
      group.add(mesh);
      return { spec, mesh, geo, colors, basis, heat, edgeMat, mat };
    });

    const size = { w: 1, h: 1 };
    const resize = () => {
      size.w = canvas.clientWidth; size.h = canvas.clientHeight;
      renderer.setSize(size.w, size.h, false);
      camera.aspect = size.w / size.h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const v = new THREE.Vector3();
    let sp = 0, raf = 0, lastHeat = -1, lastPill = '', lastSel = -1;
    const clock = new THREE.Clock();

    const place = (node, x, y, opacity, scale = 1) => {
      node.style.opacity = opacity;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const t = clock.getElapsedTime();
      const target = progressRef.current || 0;
      sp += (target - sp) * (reduce ? 1 : 0.075);
      const p = sp;

      const assemble = seg(p, 0.0, 0.17);
      const move = ease(seg(p, 0.2, 0.27));
      const scaleA = ease(seg(p, 0.28, 0.34));
      const rotA = ease(seg(p, 0.35, 0.4));
      const settle = ease(seg(p, 0.41, 0.47));
      const explode = ease(seg(p, 0.46, 0.54)) * (1 - ease(seg(p, 0.56, 0.62)));
      const heatA = ease(seg(p, 0.62, 0.7)) * (1 - ease(seg(p, 0.82, 0.9)));
      const stressA = ease(seg(p, 0.62, 0.7));
      const collab = ease(seg(p, 0.8, 0.88));
      const gestureOn = ease(seg(p, 0.18, 0.21)) * (1 - ease(seg(p, 0.4, 0.43)));

      group.rotation.y = -0.62 + p * 1.5 + Math.sin(t * 0.3) * 0.04;
      group.position.y = Math.sin(t * 0.6) * 0.04 + (1 - assemble) * -0.1;

      // camera drifts in as the story progresses
      const dolly = 1 - 0.1 * ease(seg(p, 0.55, 0.75));
      camera.position.set(5.6 * dolly, 3.5 + p * 0.4, 7.2 * dolly);
      camera.lookAt(0, 0.85, 0);

      for (const part of parts) {
        const { spec, mesh } = part;
        const u = easeOut(seg(assemble, spec.delay, spec.delay + 0.55));
        mesh.visible = u > 0.002;
        mesh.position.set(spec.pos[0], spec.pos[1] + spec.explode * explode + (1 - u) * 3.6, spec.pos[2]);
        mesh.rotation.set(0, 0, 0);
        mesh.scale.setScalar(1);
        part.edgeMat.opacity = 0.22 + 0.2 * u;
      }
      const top = parts[TOP];
      const off = 1 - settle;
      top.mesh.position.x += 0.95 * move * off;
      top.mesh.position.z += -0.25 * move * off;
      top.mesh.scale.setScalar(1 + 0.34 * scaleA * off);
      top.mesh.rotation.y = rotA * Math.PI * 0.55 * off;
      top.edgeMat.opacity = 0.45 + 0.4 * gestureOn;

      // heatmap blend
      if (Math.abs(heatA - lastHeat) > 0.002) {
        lastHeat = heatA;
        for (const part of parts) {
          const c = part.colors, a = part.basis, b = part.heat;
          for (let i = 0; i < c.length; i++) c[i] = a[i] + (b[i] - a[i]) * heatA;
          part.geo.attributes.color.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);

      // ---------- HTML overlays ----------
      // gesture pill + hand cursor tracking the top plate
      let label = '';
      if (gestureOn > 0.02) {
        label = p < 0.275 ? 'PINCH' : p < 0.345 ? 'FOUR FINGERS' : 'THUMB + INDEX';
        const act = p < 0.275 ? 'MOVE' : p < 0.345 ? 'SCALE' : 'ROTATE';
        label = `${label}|${act}`;
      }
      if (label !== lastPill) {
        lastPill = label;
        if (label) {
          const [g, a] = label.split('|');
          el.pill.innerHTML = `<i></i>${g} <b>${a}</b>`;
        }
      }
      el.pill.style.opacity = gestureOn;
      top.mesh.getWorldPosition(v);
      v.project(camera);
      const sx = (v.x * 0.5 + 0.5) * size.w, sy = (-v.y * 0.5 + 0.5) * size.h;
      el.hand.dataset.pinch = p < 0.345 ? '1' : '0';
      place(el.hand, sx + 18, sy + 8, gestureOn, p > 0.28 && p < 0.345 ? 1.35 : 1);

      // tree selection
      const sel = p > 0.2 && p < 0.9 ? TOP : -1;
      if (sel !== lastSel) {
        lastSel = sel;
        el.items.forEach((n, i) => n.classList.toggle('is-selected', i === sel));
      }
      el.items.forEach((n, i) => { n.style.opacity = assemble > PARTS[i].delay + 0.05 ? 1 : 0.25; });

      // AI command typing
      const typed = seg(p, 0.4, 0.465);
      const chars = Math.round(typed * AI_TEXT.length);
      el.ai.textContent = chars ? AI_TEXT.slice(0, chars) + (typed < 1 && Math.floor(t * 2) % 2 ? '▏' : '') : 'Say or type a command…';
      el.ai.dataset.empty = chars ? '0' : '1';
      el.aiAgents.style.opacity = ease(seg(p, 0.47, 0.5)) * (1 - ease(seg(p, 0.6, 0.64)));

      // simulation readouts
      const stress = Math.round(14 + 48 * stressA);
      el.stress.textContent = stress;
      el.bar.style.transform = `scaleX(${stress / 100})`;
      el.mass.textContent = (3.2 * (1 + 0.34 * scaleA * off * 0.3)).toFixed(2);
      el.safety.textContent = stress < 30 ? 'SAFE' : stress < 55 ? 'CAUTION' : 'CAUTION';
      el.safety.dataset.level = stress < 30 ? 'safe' : 'caution';

      // collaboration
      el.collab.dataset.on = collab > 0.4 ? '1' : '0';
      el.collab.querySelector('em').textContent = collab > 0.4 ? '3 in room' : 'offline';
      el.ar.dataset.on = collab > 0.75 ? '1' : '0';
      el.vr.dataset.on = collab > 0.9 ? '1' : '0';
      const cx = size.w * 0.5, cy = size.h * 0.5;
      place(el.peerA, cx + Math.cos(t * 0.7) * size.w * 0.26, cy - 20 + Math.sin(t * 0.9) * size.h * 0.2, collab);
      place(el.peerB, cx + Math.cos(t * 0.5 + 2.4) * size.w * 0.3, cy + 30 + Math.sin(t * 0.6 + 1) * size.h * 0.22, collab);
    };
    frame();
    if (reduce) { cancelAnimationFrame(raf); }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      parts.forEach((pt) => { pt.geo.dispose(); pt.mat.dispose(); pt.edgeMat.dispose(); });
      grid.geometry.dispose(); grid.material.dispose();
      env.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="stage glass" ref={rootRef} aria-hidden="true">
      <div className="stage__bar">
        <span className="stage__dots"><i /><i /><i /></span>
        <span className="stage__title">KINESIS <em>/ Spatial Workspace</em></span>
        <span className="stage__badges">
          <span className="stage__badge" data-k="ar">AR</span>
          <span className="stage__badge" data-k="vr">Quest 3S</span>
        </span>
      </div>
      <div className="stage__body" ref={viewRef}>
        <aside className="stage__tree">
          <h4>Object tree</h4>
          {PARTS.map((p) => <div key={p.name} className="stage__node" data-tree><s />{p.name}</div>)}
        </aside>
        <div className="stage__viewport">
          <canvas ref={canvasRef} />
          <div className="stage__pill" data-k="pill" />
          <div className="stage__hand" data-k="hand"><i /></div>
          <div className="stage__peer stage__peer--a" data-k="peerA"><svg viewBox="0 0 16 16"><path d="M2 1.5 14 7l-5 1.6L7.2 14z" /></svg><span>Aarav</span></div>
          <div className="stage__peer stage__peer--b" data-k="peerB"><svg viewBox="0 0 16 16"><path d="M2 1.5 14 7l-5 1.6L7.2 14z" /></svg><span>Meera</span></div>
        </div>
        <aside className="stage__side">
          <div className="stage__card">
            <h4>AI assistant</h4>
            <div className="stage__input" data-k="ai" data-empty="1" />
            <div className="stage__agents" data-k="aiAgents"><span>Design</span><span>Simulation</span><span>Analysis</span></div>
          </div>
          <div className="stage__card">
            <h4>Live simulation</h4>
            <div className="stage__metrics">
              <div><small>Mass</small><b><span data-k="mass">3.20</span> kg</b></div>
              <div><small>Stress</small><b><span data-k="stress">14</span> /100</b></div>
            </div>
            <div className="stage__meter"><i data-k="bar" /></div>
            <div className="stage__safety"><small>Safety</small><b data-k="safety" data-level="safe">SAFE</b></div>
          </div>
          <div className="stage__card stage__collab" data-k="collab" data-on="0">
            <h4>Collaboration</h4>
            <p>Room <code>KINESIS-DEMO</code></p>
            <em>offline</em>
          </div>
        </aside>
      </div>
    </div>
  );
}
