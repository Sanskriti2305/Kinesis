import { useEffect } from 'react';
import Lenis from 'lenis';

// Butter-smooth inertial scrolling for a nested scroll container.
// `onScroll(scrollTop, velocity)` fires every frame the position changes.
// Returns nothing; the Lenis instance is exposed on wrapper.__lenis so
// anchors can call scrollTo().
export default function useSmoothScroll(wrapperRef, contentRef, onScroll) {
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      wrapper,
      content,
      lerp: reduce ? 1 : 0.075,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      smoothWheel: !reduce,
    });
    wrapper.__lenis = lenis;

    lenis.on('scroll', (l) => onScroll?.(l.scroll, l.velocity));
    onScroll?.(wrapper.scrollTop, 0);

    let raf = 0;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete wrapper.__lenis;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
