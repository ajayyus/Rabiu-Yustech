import { type ReactNode, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
  onClick?: () => void;
  lightMode?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 5,
  glowColor = 'rgba(155, 107, 255, 0.16)',
  onClick,
  lightMode = false,
}: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ro = new ResizeObserver(() => {
      rectRef.current = null;
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  const surfaceClass = lightMode
    ? 'bg-white/95 border border-[#191422]/18 hover:border-[#6d28d9]/45'
    : 'glass-card hover:border-[#9b6bff]/50';

  const handleMouseEnter = () => {
    if (reducedMotion || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    if (!rectRef.current) {
      const r = ref.current.getBoundingClientRect();
      rectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    const { left, top, width, height } = rectRef.current;
    const nx = (e.clientX - left) / Math.max(width, 1);
    const ny = (e.clientY - top) / Math.max(height, 1);
    const rotateY = ((nx - 0.5) * maxTilt * 2).toFixed(2);
    const rotateX = ((0.5 - ny) * maxTilt * 2).toFixed(2);
    const gx = (nx * 100).toFixed(1);
    const gy = (ny * 100).toFixed(1);

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = '1';
        glowRef.current.style.background = `radial-gradient(420px circle at ${gx}% ${gy}%, ${glowColor}, transparent 70%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
    });
  };

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease',
      }}
      className={`relative overflow-hidden rounded-lg will-change-transform ${surfaceClass} ${className}`}
    >
      {!reducedMotion && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
