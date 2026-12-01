import { motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TrajectoryPoint {
  label: string;
  before: number;
  after: number;
}

interface GrowthTrajectoryChartProps {
  points: TrajectoryPoint[];
  mode: 'before' | 'after';
}

export function GrowthTrajectoryChart({ points, mode }: GrowthTrajectoryChartProps) {
  const reducedMotion = useReducedMotion();
  const width = 440;
  const height = 156;
  const padX = 24;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const toCoords = (vals: number[]) =>
    vals.map((val, idx) => {
      const x = padX + (idx / Math.max(vals.length - 1, 1)) * innerW;
      const y = padY + innerH - (val / 100) * innerH;
      return { x, y };
    });

  const beforeCoords = toCoords(points.map((p) => p.before));
  const afterCoords = toCoords(points.map((p) => p.after));

  const buildSmoothPath = (coords: { x: number; y: number }[]) => {
    if (coords.length === 0) return '';
    return coords.reduce((acc, pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = coords[idx - 1];
      const cx = (prev.x + pt.x) / 2;
      return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  };

  const beforePath = buildSmoothPath(beforeCoords);
  const afterPath = buildSmoothPath(afterCoords);
  const activeCoords = mode === 'after' ? afterCoords : beforeCoords;
  const lastCoord = activeCoords[activeCoords.length - 1];
  const activePath = mode === 'after' ? afterPath : beforePath;
  const areaPath = `${activePath} L ${lastCoord.x} ${height - padY} L ${activeCoords[0].x} ${height - padY} Z`;

  return (
    <div className="rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a]/85 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-[#b5abc7]">
        <span>{mode === 'after' ? 'Growth Trajectory After Optimization' : 'Baseline Performance Before Audit'}</span>
        <span className="tabular-nums text-[#b9f34c]">
          {mode === 'after' ? `${points[points.length - 1]?.after ?? 0}/100 Index` : `${points[points.length - 1]?.before ?? 0}/100 Index`}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-36 w-full overflow-visible"
        role="img"
        aria-label={mode === 'after' ? 'Upward growth curve after optimization' : 'Flat baseline curve before optimization'}
      >
        <defs>
          <linearGradient id={`areaGrad-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={mode === 'after' ? '#b9f34c' : '#847899'} stopOpacity="0.28" />
            <stop offset="100%" stopColor={mode === 'after' ? '#9b6bff' : '#847899'} stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((ratio) => {
          const y = padY + innerH * ratio;
          return (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(214,198,240,0.08)"
              strokeDasharray="3 4"
            />
          );
        })}

        {mode === 'after' && (
          <path
            d={beforePath}
            fill="none"
            stroke="rgba(181,171,199,0.3)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        )}

        <path d={areaPath} fill={`url(#areaGrad-${mode})`} />

        <motion.path
          key={mode}
          d={activePath}
          fill="none"
          stroke={mode === 'after' ? '#b9f34c' : '#b5abc7'}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {activeCoords.map((pt, idx) => (
          <g key={points[idx].label}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={idx === activeCoords.length - 1 ? 4.5 : 3}
              fill={mode === 'after' ? '#b9f34c' : '#b5abc7'}
              stroke="#120d1a"
              strokeWidth="1.5"
            />
            <text
              x={pt.x}
              y={height - 2}
              textAnchor="middle"
              className="fill-[#847899] text-[10px] font-medium"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {points[idx].label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
