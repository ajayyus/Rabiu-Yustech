import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { detectWebGL } from '../utils/webglDetect';

const LazyHeroNetwork3D = lazy(() =>
  import('./HeroNetwork3D').then((m) => ({ default: m.HeroNetwork3D }))
);
const LazyClosingNetwork3D = lazy(() =>
  import('./ClosingNetwork3D').then((m) => ({ default: m.ClosingNetwork3D }))
);
const LazyCrystalGrowthOrb3D = lazy(() =>
  import('./CrystalGrowthOrb3D').then((m) => ({ default: m.CrystalGrowthOrb3D }))
);

function useIdleInViewMount(enabled: boolean, rootMargin = '200px') {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, rootMargin]);

  useEffect(() => {
    if (!enabled || !inView) return;
    let cancelled = false;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(
        () => {
          if (!cancelled) setIdleReady(true);
        },
        { timeout: 900 }
      );
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(() => {
      if (!cancelled) setIdleReady(true);
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [enabled, inView]);

  return { hostRef, shouldMount: enabled && inView && idleReady };
}

function HeroPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        background:
          'radial-gradient(ellipse at 72% 38%, rgba(155, 107, 255, 0.22) 0%, rgba(185, 243, 76, 0.08) 38%, rgba(18, 13, 26, 0) 74%)',
      }}
    />
  );
}

function ClosingPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        background:
          'radial-gradient(ellipse at 50% 60%, rgba(155, 107, 255, 0.18) 0%, rgba(185, 243, 76, 0.06) 40%, rgba(18, 13, 26, 0) 75%)',
      }}
    />
  );
}

function CrystalPlaceholder() {
  return (
    <div
      className="flex h-full w-full min-h-[220px] items-center justify-center rounded-xl border border-[#d6c6f0]/15 bg-gradient-to-br from-[#1a1325] to-[#120d1a]"
      role="img"
      aria-label="Rabiu Yustech 3D Growth Core"
    >
      <svg viewBox="0 0 220 220" className="h-36 w-36" fill="none" aria-hidden="true">
        <circle cx="110" cy="110" r="82" stroke="rgba(185,243,76,0.4)" strokeWidth="1.2" />
        <circle cx="110" cy="110" r="62" stroke="rgba(155,107,255,0.45)" strokeWidth="1.2" strokeDasharray="4 6" />
        <path d="M68 158L110 56L152 158H126L110 116L94 158H68Z" stroke="#b9f34c" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function HeroNetworkSlot() {
  const reducedMotion = useReducedMotion();
  const glInfo = useMemo(() => detectWebGL(), []);
  const { hostRef, shouldMount } = useIdleInViewMount(glInfo.shouldRender3D && !reducedMotion, '100px');

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
      <HeroPlaceholder />
      {shouldMount && (
        <Suspense fallback={null}>
          <LazyHeroNetwork3D />
        </Suspense>
      )}
    </div>
  );
}

export function ClosingNetworkSlot() {
  const reducedMotion = useReducedMotion();
  const glInfo = useMemo(() => detectWebGL(), []);
  const { hostRef, shouldMount } = useIdleInViewMount(glInfo.shouldRender3D && !reducedMotion, '250px');

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
      <ClosingPlaceholder />
      {shouldMount && (
        <Suspense fallback={null}>
          <LazyClosingNetwork3D />
        </Suspense>
      )}
    </div>
  );
}

export function CrystalGrowthOrbSlot() {
  const reducedMotion = useReducedMotion();
  const glInfo = useMemo(() => detectWebGL(), []);
  const { hostRef, shouldMount } = useIdleInViewMount(glInfo.shouldRender3D && !reducedMotion, '200px');

  return (
    <div ref={hostRef} className="relative h-full w-full min-h-[220px]">
      {shouldMount ? (
        <Suspense fallback={<CrystalPlaceholder />}>
          <LazyCrystalGrowthOrb3D />
        </Suspense>
      ) : (
        <CrystalPlaceholder />
      )}
    </div>
  );
}
