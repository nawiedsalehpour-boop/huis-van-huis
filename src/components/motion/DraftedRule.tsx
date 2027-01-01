/**
 * @file src/components/motion/DraftedRule.tsx
 * @description Horizontal architectural hairline divider that draws in cleanly from left to right.
 */

import {motion} from 'motion/react';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from './tokens';

interface DraftedRuleProps {
  className?: string;
  delay?: number;
  immediate?: boolean;
  origin?: 'left' | 'center' | 'right';
}

/**
 * Architectural hairline rule that draws itself along its axis like an ink pen
 * establishing a ledger baseline. GPU compositor-only (`scaleX`).
 */
export function DraftedRule({
  className = 'h-px w-full bg-[#ACA9A4]/45',
  delay = 0,
  immediate = false,
  origin = 'left',
}: DraftedRuleProps) {
  const originClass =
    origin === 'center' ? 'origin-center' : origin === 'right' ? 'origin-right' : 'origin-left';

  if (immediate) {
    return (
      <motion.div
        aria-hidden="true"
        initial={{scaleX: 0}}
        animate={{scaleX: 1}}
        transition={{duration: 0.72, delay, ease: ARCHITECTURAL_EASE}}
        className={`${originClass} ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{scaleX: 0}}
      whileInView={{scaleX: 1}}
      viewport={VIEWPORT_ONCE}
      transition={{duration: 0.78, delay, ease: ARCHITECTURAL_EASE}}
      className={`${originClass} ${className}`}
    />
  );
}
