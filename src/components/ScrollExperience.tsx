import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ScrollExperience() {
  const reducedMotion = useReducedMotion();
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setShowBackTop(scrollTop > 420);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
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
