'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface CircuitBackgroundProps {
  tone?: 'dark' | 'light';
  className?: string;
}

const GRID_TRACES = [
  // Exact 16px-grid traces with true 45° chamfers (|dx| === |dy| === 16)
  'M 0 32 H 64 L 80 48 H 144 L 160 32 H 208',
  'M 0 64 H 48 L 64 80 H 128 L 144 64 H 192',
  'M 0 96 H 80 L 96 112 H 160',
  'M 32 0 V 32 L 48 48 V 112 L 64 128',
  'M 112 0 V 16 L 128 32 V 80',
];

const GRID_NODES = [
  { cx: 208, cy: 32 },
  { cx: 192, cy: 64 },
  { cx: 160, cy: 96 },
  { cx: 64, cy: 128 },
  { cx: 128, cy: 80 },
];

function CircuitCluster({
  tone,
  prefersReduced,
  mirror = false,
  className = '',
}: {
  tone: 'dark' | 'light';
  prefersReduced: boolean | null;
  mirror?: boolean;
  className?: string;
}) {
  const traceStroke =
    tone === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(122, 28, 51, 0.14)';
  const pulseStroke = tone === 'dark' ? '#FDA4AF' : '#7A1C33';
  const nodeColor = tone === 'dark' ? '#FB7185' : '#7A1C33';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 160"
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none select-none ${mirror ? '-scale-x-100 -scale-y-100' : ''} ${className}`}
    >
      {/* Subtle 16px geometric reference dots */}
      <defs>
        <pattern
          id={`circuit-dots-${tone}-${mirror ? 'b' : 'a'}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="16"
            cy="16"
            r="0.75"
            fill={tone === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(17,17,19,0.12)'}
          />
        </pattern>
      </defs>
      <rect
        width="240"
        height="160"
        fill={`url(#circuit-dots-${tone}-${mirror ? 'b' : 'a'})`}
      />

      {GRID_TRACES.map((d, i) => (
        <g key={d}>
          <path
            d={d}
            fill="none"
            stroke={traceStroke}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {!prefersReduced && (
            <motion.path
              d={d}
              pathLength={1}
              fill="none"
              stroke={pulseStroke}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="0.18 0.82"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -1 }}
              transition={{
                duration: 2.8 + i * 0.45,
                repeat: Infinity,
                ease: 'linear',
                delay: i * 0.35,
              }}
              opacity={0.85}
            />
          )}
        </g>
      ))}

      {GRID_NODES.map((node, i) => (
        <g key={`${node.cx}-${node.cy}`}>
          <circle
            cx={node.cx}
            cy={node.cy}
            r="3.5"
            fill="none"
            stroke={nodeColor}
            strokeWidth="1"
            opacity="0.45"
          />
          <circle cx={node.cx} cy={node.cy} r="1.5" fill={nodeColor} opacity="0.9" />
          {!prefersReduced && (
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r="5.5"
              fill="none"
              stroke={nodeColor}
              strokeWidth="0.9"
              initial={{ scale: 0.65, opacity: 0.7 }}
              animate={{ scale: 1.75, opacity: 0 }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'easeOut',
              }}
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Compact, geometrically exact mirrored PCB circuit accents (16px grid, true 45° bevels).
 */
export function CircuitBackground({
  tone = 'dark',
  className = '',
}: CircuitBackgroundProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <CircuitCluster
        tone={tone}
        prefersReduced={prefersReduced}
        className="absolute top-0 left-0 w-[180px] sm:w-[220px] md:w-[260px] h-auto"
      />
      <CircuitCluster
        tone={tone}
        prefersReduced={prefersReduced}
        mirror
        className="absolute bottom-0 right-0 w-[180px] sm:w-[220px] md:w-[260px] h-auto"
      />
    </div>
  );
}

/**
 * Horizontal SaaS data-flow connector pulse between pipeline nodes.
 */
export function FlowConnector({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative h-px w-full bg-white/15 overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#FB7185] to-transparent"
          initial={{ left: '-15%' }}
          animate={{ left: '110%' }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </div>
  );
}
