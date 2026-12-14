import { motion, useReducedMotion } from 'motion/react';

interface CelebrationEffectsProps {
  active: boolean;
}

const SPARKLES = [
  { id: 's1', top: '6%', right: '8%', size: 18, delay: 0 },
  { id: 's2', top: '14%', left: '10%', size: 15, delay: 0.4 },
  { id: 's3', top: '38%', right: '3%', size: 16, delay: 0.8 },
  { id: 's4', top: '44%', left: '4%', size: 19, delay: 0.2 },
  { id: 's5', top: '76%', right: '6%', size: 16, delay: 0.6 },
  { id: 's6', top: '82%', left: '7%', size: 14, delay: 1.0 },
];

const LEAVES = [
  { id: 'l1', top: '-4%', right: '14%', delay: 0, rotate: -12 },
  { id: 'l2', top: '-2%', left: '16%', delay: 1.2, rotate: 24 },
  { id: 'l3', top: '12%', right: '2%', delay: 2.1, rotate: -28 },
  { id: 'l4', top: '18%', left: '3%', delay: 0.8, rotate: 18 },
];

export function CelebrationEffects({ active }: CelebrationEffectsProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {SPARKLES.map((sparkle) => (
        <motion.svg
          key={sparkle.id}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: sparkle.delay * 0.3 }}
          style={{
            top: sparkle.top,
            right: sparkle.right,
            left: sparkle.left,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: `${sparkle.delay}s`,
          }}
          className={`absolute ${prefersReducedMotion ? '' : 'animate-gold-sparkle'}`}
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
            fill="#E2B44C"
          />
        </motion.svg>
      ))}

      {!prefersReducedMotion &&
        LEAVES.map((leaf) => (
          <svg
            key={leaf.id}
            style={{
              top: leaf.top,
              right: leaf.right,
              left: leaf.left,
              animationDelay: `${leaf.delay}s`,
              transform: `rotate(${leaf.rotate}deg)`,
            }}
            className="absolute w-6 h-6 animate-float-leaf opacity-0"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M27 5C17 5 9 11 6 22C17 22 25 15 27 5Z"
              fill="#6BA368"
              fillOpacity="0.72"
            />
            <path
              d="M6 22C12 16 19 11 26 6"
              stroke="#2F6B3F"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        ))}
    </div>
  );
}
