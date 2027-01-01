/**
 * @file src/components/motion/MagneticButton.tsx
 * @description Subtle pointer-following wrapper for desktop primary buttons (respects reduced motion).
 */

import {useRef, type MouseEvent, type ReactNode} from 'react';
import {motion, useMotionValue, useReducedMotion, useSpring} from 'motion/react';
import {MAGNETIC_SPRING} from './tokens';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic pull reserved strictly for focal primary CTAs.
 * Automatically inert on coarse-pointer (touch) devices and reduced motion.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(Math.max(-9, Math.min(9, offsetX * strength)));
    rawY.set(Math.max(-6, Math.min(6, offsetY * strength)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      <motion.div style={prefersReduced ? undefined : {x, y}}>
        {children}
      </motion.div>
    </div>
  );
}
