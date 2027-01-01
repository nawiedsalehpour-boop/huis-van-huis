/**
 * @file src/components/motion/MaskedText.tsx
 * @description Smooth vertical mask reveal wrapper for editorial display headings.
 */

import type {ReactNode} from 'react';
import {motion} from 'motion/react';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from './tokens';

interface MaskedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Editorial overflow-masked line reveal: text rises cleanly from behind an
 * invisible horizontal baseline rather than simply fading in mid-air.
 */
export function MaskedText({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: MaskedTextProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      {immediate ? (
        <motion.span
          className="block"
          initial={{y: '104%', opacity: 0.001}}
          animate={{y: '0%', opacity: 1}}
          transition={{duration: 0.68, delay, ease: ARCHITECTURAL_EASE}}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block"
          initial={{y: '104%', opacity: 0.001}}
          whileInView={{y: '0%', opacity: 1}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.66, delay, ease: ARCHITECTURAL_EASE}}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}
