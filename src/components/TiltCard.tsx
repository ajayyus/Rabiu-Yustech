import { type ReactNode, useRef, useState } from 'react';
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
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const surfaceClass = lightMode
    ? 'bg-white/95 border border-[#191422]/18 hover:border-[#6d28d9]/45'
    : 'glass-card hover:border-[#9b6bff]/50';

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (reducedMotion || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const rotateY = (nx - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - ny) * maxTilt * 2;
        setTransform(
          `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`
        );
        setSpotlight({ x: nx * 100, y: ny * 100, active: true });
      }}
      onMouseLeave={() => {
        setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)');
        setSpotlight((prev) => ({ ...prev, active: false }));
      }}
      onClick={onClick}
      style={{
        transform: reducedMotion ? undefined : transform,
        transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease',
      }}
      className={`relative overflow-hidden rounded-lg will-change-transform ${surfaceClass} ${className}`}
    >
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${glowColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
