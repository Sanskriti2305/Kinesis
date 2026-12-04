import { useEffect, useRef, useState } from 'react';
import '../styles/intro.css';

const WORD = 'KINESIS'.split('');

// Timeline (ms). Keep in sync with the CSS animation delays in intro.css.
const EXIT_AT = 5000;     // wordmark starts dissolving, Home mounts underneath

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function IntroPage({ onExit, onDone }) {
  const canvasRef = useRef(null);
  const [exiting, setExiting] = useState(false);
  const exitedRef = useRef(false);

  const finish = () => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setExiting(true);
    onExit();
    setTimeout(onDone, reduced() ? 50 : 1100);
  };

  // Master timeline + skip handlers
  useEffect(() => {
    const t = setTimeout(finish, reduced() ? 900 : EXIT_AT);
    const skip = (e) => { if (e.type === 'keydown' && e.key === 'Tab') return; finish(); };
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drifting particle dust that gets pulled toward the centre line as the wordmark lands.
  useEffect(() => {
    if (reduced()) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const N = 110;
    const dust = Array.from({ length: N }, () => ({
      x: Math.random(), y: Math.random(),
      z: 0.3 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.00006,
      vy: (Math.random() - 0.5) * 0.00006,
      tw: Math.random() * Math.PI * 2,
    }));
    const start = performance.now();

    const frame = (now) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      // 0 -> 1 between 0.6s and 2.4s: dust is attracted to the horizon line
      const pull = Math.min(Math.max((t - 0.6) / 1.8, 0), 1);
      for (const p of dust) {
        p.x += p.vx * 16; p.y += p.vy * 16;
        if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1; if (p.y > 1) p.y = 0;
        const ty = 0.5;
        const y = p.y + (ty - p.y) * pull * 0.55 * p.z;
        const a = (0.15 + 0.5 * Math.abs(Math.sin(t * 0.9 + p.tw))) * p.z;
        ctx.beginPath();
        ctx.fillStyle = `rgba(205, 191, 255, ${a * 0.7})`;
        ctx.arc(p.x * w, y * h, 0.6 + p.z * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <div className={`intro ${exiting ? 'intro--exit' : ''}`} role="img" aria-label="Kinesis">
      <canvas ref={canvasRef} className="intro__dust" />
      <div className="intro__vignette" />

      <div className="intro__stage">
        <div className="intro__beam" />
        <div className="intro__word-wrap">
          <h1 className="intro__word" aria-hidden="true">
            {WORD.map((ch, i) => (
              <span key={i} className="intro__letter" style={{ '--i': i }}>{ch}</span>
            ))}
          </h1>
          <div className="intro__flare" />
        </div>
        <p className="intro__tagline">Spatial computing, in your hands</p>
      </div>

      <div className="intro__progress"><i /></div>
      <div className="intro__skip">press any key to skip</div>
    </div>
  );
}
