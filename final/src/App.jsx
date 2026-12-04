import { useState, useEffect, useCallback, useRef } from 'react';
import IntroPage from './pages/IntroPage';
import HomePage from './pages/HomePage';
import WorkspacePage from './pages/WorkspacePage';

// Tiny hash router — no extra dependency, and the browser back button works.
//   #/            -> Home
//   #/workspace   -> the 3D workspace
const routeFromHash = () => (window.location.hash.replace(/^#/, '') === '/workspace' ? '/workspace' : '/');

const OUT_MS = 380;

export default function App() {
  const [route, setRoute] = useState(routeFromHash);
  const [phase, setPhase] = useState('in'); // 'in' | 'out'
  const timer = useRef(null);

  // Intro plays once per browser session, and never when deep-linking to the workspace.
  const [intro, setIntro] = useState(() => {
    if (routeFromHash() === '/workspace') return 'done';
    try { if (sessionStorage.getItem('kinesis-intro') === '1') return 'done'; } catch { /* ignore */ }
    return 'play'; // 'play' -> 'exit' -> 'done'
  });

  useEffect(() => {
    const onHash = () => { setRoute(routeFromHash()); setPhase('in'); };
    window.addEventListener('hashchange', onHash);
    return () => { window.removeEventListener('hashchange', onHash); clearTimeout(timer.current); };
  }, []);

  const go = useCallback((to) => {
    if (to === routeFromHash()) return;
    setPhase('out');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { window.location.hash = to; }, OUT_MS);
  }, []);

  const handleIntroExit = useCallback(() => setIntro('exit'), []);
  const handleIntroDone = useCallback(() => {
    try { sessionStorage.setItem('kinesis-intro', '1'); } catch { /* ignore */ }
    setIntro('done');
  }, []);

  // Home is mounted the moment the intro starts to dissolve, so the
  // intro genuinely cross-fades into it instead of cutting to black.
  const showPage = intro !== 'play';

  return (
    <>
      {showPage && (
        <div key={route} className={`page-shell page-shell--${phase}`}>
          {route === '/workspace'
            ? <WorkspacePage onHome={() => go('/')} />
            : <HomePage onLaunch={() => go('/workspace')} />}
        </div>
      )}
      {intro !== 'done' && <IntroPage onExit={handleIntroExit} onDone={handleIntroDone} />}
    </>
  );
}
