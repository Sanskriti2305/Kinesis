import { useRef, useState, useCallback } from 'react';
import 'lenis/dist/lenis.css';
import Reveal from '../components/Reveal';
import ChromeBackground from '../components/ChromeBackground';
import ShowcaseStage from '../components/ShowcaseStage';
import useSmoothScroll from '../hooks/useSmoothScroll';
import { HandIcon, CubeIcon, SparkIcon, PulseIcon, UsersIcon, HeadsetIcon, ArrowIcon } from '../components/Icons';
import '../styles/home.css';

const FEATURES = [
  { icon: HandIcon, tag: 'Gesture control', size: 'a', title: 'Reach in and move things',
    body: 'A webcam is all you need. Pinch to move, open four fingers to scale, pose thumb and index to rotate. Hand tracking streams live into the workspace.' },
  { icon: CubeIcon, tag: '3D workspace', size: 'b', title: 'Inspect any assembly',
    body: 'Import OBJ or STL models, browse the object tree, explode assemblies, cut sections along any axis and measure between two points.' },
  { icon: SparkIcon, tag: 'AI assistant', size: 'c', title: 'Just say what you want',
    body: 'Type or speak “make it 20% bigger”. Five specialised agents handle design, simulation, analysis, materials and docs.' },
  { icon: PulseIcon, tag: 'Live simulation', size: 'c', title: 'Feedback as you edit',
    body: 'Mass, stress index and a safety rating update the moment a part changes, with a heatmap painted onto the model.' },
  { icon: UsersIcon, tag: 'Collaboration', size: 'c', title: 'Share one 3D session',
    body: 'Join a room with a code. Selections and transforms sync in real time, with automatic reconnect.' },
  { icon: HeadsetIcon, tag: 'VR and AR', size: 'wide', title: 'Step inside the model',
    body: 'Enter immersive VR on Quest 3S and use native hand tracking, or place the model on a real surface with your phone in augmented reality.' },
];

const GESTURES = [
  { name: 'Pinch + move', action: 'MOVE', hint: 'Grab a part and carry it' },
  { name: 'Four fingers open', action: 'SCALE', hint: 'Spread to grow, close to shrink' },
  { name: 'Thumb + index pose', action: 'ROTATE', hint: 'Turn it to any angle' },
];

const CHAPTERS = [
  { k: 'Import', title: 'Bring in any model', body: 'Import OBJ or STL, or open the sample assembly. Every part lands in an inspectable object tree.' },
  { k: 'Gestures', title: 'Control it with your hands', body: 'Pinch to move, open four fingers to scale, pose thumb and index to rotate. No controllers, just a webcam.' },
  { k: 'AI', title: 'Or simply say it', body: 'Type or speak a command like “explode the assembly”. Five AI agents route the request and the model responds.' },
  { k: 'Simulate', title: 'Feel the stress as you edit', body: 'Mass, stress index and safety update live, with a heatmap painted straight onto the geometry.' },
  { k: 'Share', title: 'Share it. Step inside.', body: 'Invite a teammate into the same room, then walk into the model on Quest 3S or place it on your desk in AR.' },
];

const MARQUEE = ['Gesture control', 'Spatial workspace', 'AI agents', 'Live simulation', 'Real-time collaboration', 'VR', 'AR', 'Quest 3S'];

const clamp01 = (v) => Math.min(1, Math.max(0, v));

function Marquee({ reverse }) {
  const row = MARQUEE.concat(MARQUEE);
  return (
    <div className={`marquee__row ${reverse ? 'marquee__row--rev' : ''}`}>
      <div className="marquee__track">
        {row.concat(row).map((t, i) => <span key={i}>{t}<i /></span>)}
      </div>
    </div>
  );
}

export default function HomePage({ onLaunch }) {
  const homeRef = useRef(null);
  const innerRef = useRef(null);
  const heroRef = useRef(null);
  const marqueeRef = useRef(null);
  const showcaseRef = useRef(null);
  const railRef = useRef(null);
  const scrollRef = useRef(0);
  const progressRef = useRef(0);
  const chapterRef = useRef(0);
  const [chapter, setChapter] = useState(0);

  const onScroll = useCallback((y, velocity = 0) => {
    scrollRef.current = y;
    const home = homeRef.current;
    if (!home) return;
    const vh = home.clientHeight;

    // hero copy drifts up + fades
    if (heroRef.current) {
      heroRef.current.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
      heroRef.current.style.opacity = String(clamp01(1 - y / (vh * 0.8)));
    }
    // marquee leans into the scroll direction
    if (marqueeRef.current) {
      const skew = Math.max(-8, Math.min(8, velocity * 0.35));
      marqueeRef.current.style.transform = `skewX(${-skew}deg)`;
    }
    // showcase progress
    const s = showcaseRef.current;
    if (s) {
      const total = s.offsetHeight - vh;
      const p = clamp01((y - s.offsetTop) / total);
      progressRef.current = p;
      if (railRef.current) railRef.current.style.transform = `scaleY(${p})`;
      const ch = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));
      if (ch !== chapterRef.current) { chapterRef.current = ch; setChapter(ch); }
    }
  }, []);

  useSmoothScroll(homeRef, innerRef, onScroll);

  const goTo = (id) => (e) => {
    e.preventDefault();
    const home = homeRef.current;
    const target = document.getElementById(id);
    if (home?.__lenis && target) home.__lenis.scrollTo(target, { offset: id === 'showcase' ? 0 : -24, duration: 1.8 });
    else target?.scrollIntoView({ behavior: 'smooth' });
  };

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="home-root">
      <ChromeBackground scrollRef={scrollRef} />

      <div className="home" ref={homeRef}>
        <div className="home__inner" ref={innerRef}>
          <header className="home-nav glass">
            <div className="brand-mark chrome-text">Kinesis</div>
            <nav className="home-nav__links">
              <a href="#showcase" onClick={goTo('showcase')}>Watch it work</a>
              <a href="#features" onClick={goTo('features')}>Features</a>
              <a href="#gestures" onClick={goTo('gestures')}>Gestures</a>
            </nav>
            <button className="cta cta--small" onClick={onLaunch}>Launch workspace <ArrowIcon /></button>
          </header>

          {/* ---------- Hero ---------- */}
          <section className="hero">
            <div className="hero__copy" ref={heroRef}>
              <p className="hero__pill glass"><i />Spatial workspace · gestures · AI · VR/AR</p>
              <h1 className="hero__title">
                <span className="line"><span>Design with</span></span>
                <span className="line"><span className="chrome-text hero__title-em">your hands.</span></span>
              </h1>
              <p className="hero__lead">
                Kinesis turns a webcam, a headset or a phone into a 3D design surface. Grab, scale and rotate
                real models with gestures, direct them with your voice, and watch live simulation respond.
              </p>
              <div className="hero__actions">
                <button className="cta" onClick={onLaunch}>Launch workspace <ArrowIcon /></button>
                <a className="cta cta--glass" href="#showcase" onClick={goTo('showcase')}>Watch it work</a>
              </div>
            </div>
            <div className="hero__scroll"><span>Scroll</span><i /></div>
          </section>

          {/* ---------- Marquee ---------- */}
          <section className="marquee" ref={marqueeRef} aria-hidden="true">
            <Marquee />
            <Marquee reverse />
          </section>

          {/* ---------- Scroll-driven showcase ---------- */}
          <section className="showcase" id="showcase" ref={showcaseRef}>
            <div className="showcase__sticky">
              <div className="showcase__copy">
                <p className="eyebrow">Watch it work</p>
                <div className="showcase__chapters">
                  <div className="showcase__rail"><i ref={railRef} /></div>
                  {CHAPTERS.map((c, i) => (
                    <article key={c.k} className={`chapter ${i === chapter ? 'is-active' : ''} ${i < chapter ? 'is-past' : ''}`}>
                      <span className="chapter__n">0{i + 1} · {c.k}</span>
                      <h2>{c.title}</h2>
                      <p>{c.body}</p>
                    </article>
                  ))}
                </div>
              </div>
              <ShowcaseStage progressRef={progressRef} />
            </div>
          </section>

          {/* ---------- Features ---------- */}
          <section className="section" id="features">
            <Reveal>
              <p className="eyebrow">Everything in one place</p>
              <h2 className="section__title">One workspace. <em className="chrome-text">Six superpowers.</em></h2>
            </Reveal>
            <div className="bento">
              {FEATURES.map((f, i) => (
                <Reveal key={f.tag} delay={(i % 3) * 90} className={`bento__card bento__card--${f.size} glass`} onPointerMove={spot}>
                  <span className="bento__index">0{i + 1}</span>
                  <div className="bento__icon"><f.icon /></div>
                  <p className="bento__tag">{f.tag}</p>
                  <h3>{f.title}</h3>
                  <p className="bento__body">{f.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ---------- Gestures ---------- */}
          <section className="section section--split" id="gestures">
            <Reveal className="split__copy">
              <p className="eyebrow">Gesture vocabulary</p>
              <h2 className="section__title">Three gestures. <em className="chrome-text">That is the whole language.</em></h2>
              <p className="section__lead">
                Select a part, raise your hand to the camera, and Kinesis does the rest. The same vocabulary
                carries over to Quest 3S, read from the headset&apos;s own hand joints.
              </p>
              <div className="chips">
                <span className="chip glass">Webcam</span>
                <span className="chip glass">Quest 3S</span>
                <span className="chip glass">Phone AR</span>
              </div>
            </Reveal>
            <div className="gesture-list">
              {GESTURES.map((g, i) => (
                <Reveal key={g.action} delay={i * 110} className="gesture-row glass">
                  <span className="gesture-row__action">{g.action}</span>
                  <div>
                    <strong>{g.name}</strong>
                    <small>{g.hint}</small>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ---------- Final CTA ---------- */}
          <section className="final glass">
            <Reveal>
              <h2 className="final__title chrome-text">Ready to reach in?</h2>
              <p className="final__lead">Open the workspace and load the sample assembly to try it in seconds.</p>
              <button className="cta cta--large" onClick={onLaunch}>Launch workspace <ArrowIcon /></button>
            </Reveal>
          </section>

          <footer className="home-footer">
            <span className="brand-mark chrome-text">Kinesis</span>
            <span>Spatial computing workspace</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
