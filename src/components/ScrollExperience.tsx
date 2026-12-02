import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ScrollExperience() {
  const reducedMotion = useReducedMotion();
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    let maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    let ticking = false;
    let lastShown = false;

    const measure = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    };

    const applyUpdate = () => {
      ticking = false;
      const scrollTop = window.scrollY;
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      const nextShow = scrollTop > 420;
      if (nextShow !== lastShown) {
        lastShown = nextShow;
        setShowBackTop(nextShow);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(applyUpdate);
      }
    };

    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.documentElement);

    measure();
    applyUpdate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <>
      {/* Clean Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#9b6bff] via-[#ae87ff] to-[#b9f34c]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Back to Top Handle */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 z-40 inline-flex size-11 items-center justify-center rounded-lg border border-[#d6c6f0]/28 bg-[#171022]/95 text-[#b9f34c] shadow-lg transition-all duration-200 hover:border-[#b9f34c] hover:bg-[#b9f34c] hover:text-[#120d1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c] ${
          showBackTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>
    </>
  );
}
