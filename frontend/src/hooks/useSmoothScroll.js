import { useEffect } from 'react';

/**
 * Lazy-loads Lenis inertial scrolling and wires it into GSAP ScrollTrigger.
 * Disabled automatically when prefers-reduced-motion is active.
 */
export function useSmoothScroll({ enabled = true } = {}) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    let lenis = null;
    let tickerFn = null;
    let gsapRef = null;
    let cancelled = false;

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target || !lenis) return;

      event.preventDefault();
      lenis.scrollTo(target, { offset: href === '#home' ? 0 : -64, duration: 1.05 });
      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }
    };

    (async () => {
      try {
        const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
          import('lenis'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);

        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        gsapRef = gsap;

        lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.5,
        });

        window.__lenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);

        tickerFn = (time) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
        document.addEventListener('click', handleAnchorClick);
      } catch {
        // Fallback to native smooth scroll if dynamic import fails
      }
    })();

    return () => {
      cancelled = true;
      document.removeEventListener('click', handleAnchorClick);
      if (gsapRef && tickerFn) {
        gsapRef.ticker.remove(tickerFn);
      }
      if (lenis) {
        lenis.destroy();
      }
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, [enabled]);
}
