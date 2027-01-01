/**
 * @file src/components/BrandMark.tsx
 * @description Crisp vector brand emblem (minimalist house framing three ascending chart bars)
 * with an optional periodic wave animation for the Header logo.
 */

import {motion} from 'motion/react';
import {ARCHITECTURAL_EASE} from './motion/tokens';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
  /** Draws the geometric roofline and grows the three ascending bars once */
  animate?: boolean;
}

/**
 * Vector-faithful geometric house-and-bars emblem matching the official
 * HUIS VAN CIJFERS identity mark, harmonised with the approved Sage Green palette.
 */
export function BrandMark({
  variant = 'dark',
  className = 'w-8 h-7',
  animate = false,
}: BrandMarkProps) {
  const strokeColor = variant === 'dark' ? '#253B32' : '#FFFFFF';
  const mainBarColor = variant === 'dark' ? '#253B32' : '#EAEDE5';
  const accentBarColor = variant === 'dark' ? '#91A58E' : '#C5D0C0';

  if (!animate) {
    return (
      <svg
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M5 24.5L32 4.5L59 24.5"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M11 21V46M53 21V46M5 46H59"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="square"
        />
        <rect x="18" y="34" width="6.5" height="12" fill={accentBarColor} />
        <rect x="28.75" y="27" width="6.5" height="19" fill={mainBarColor} />
        <rect x="39.5" y="19.5" width="6.5" height="26.5" fill={mainBarColor} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M5 24.5L32 4.5L59 24.5"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={{pathLength: 0, opacity: 0.4}}
        animate={{pathLength: 1, opacity: 1}}
        transition={{duration: 0.72, ease: ARCHITECTURAL_EASE}}
      />
      <motion.path
        d="M11 21V46M53 21V46M5 46H59"
        stroke={strokeColor}
        strokeWidth="2.8"
        strokeLinecap="square"
        initial={{pathLength: 0, opacity: 0.4}}
        animate={{pathLength: 1, opacity: 1}}
        transition={{duration: 0.65, delay: 0.12, ease: ARCHITECTURAL_EASE}}
      />
      <g className="brand-bar-pulse-1">
        <motion.rect
          x="18"
          y="34"
          width="6.5"
          height="12"
          fill={accentBarColor}
          style={{transformOrigin: '21.25px 46px'}}
          initial={{scaleY: 0}}
          animate={{scaleY: 1}}
          transition={{duration: 0.42, delay: 0.28, ease: ARCHITECTURAL_EASE}}
        />
      </g>
      <g className="brand-bar-pulse-2">
        <motion.rect
          x="28.75"
          y="27"
          width="6.5"
          height="19"
          fill={mainBarColor}
          style={{transformOrigin: '32px 46px'}}
          initial={{scaleY: 0}}
          animate={{scaleY: 1}}
          transition={{duration: 0.48, delay: 0.36, ease: ARCHITECTURAL_EASE}}
        />
      </g>
      <g className="brand-bar-pulse-3">
        <motion.rect
          x="39.5"
          y="19.5"
          width="6.5"
          height="26.5"
          fill={mainBarColor}
          style={{transformOrigin: '42.75px 46px'}}
          initial={{scaleY: 0}}
          animate={{scaleY: 1}}
          transition={{duration: 0.54, delay: 0.44, ease: ARCHITECTURAL_EASE}}
        />
      </g>
    </svg>
  );
}
