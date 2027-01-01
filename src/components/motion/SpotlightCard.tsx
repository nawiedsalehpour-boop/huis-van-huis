/**
 * @file src/components/motion/SpotlightCard.tsx
 * @description Card surface with a soft cursor-following radial highlight for editorial depth.
 */

import {useRef, useState, type MouseEvent, type ReactNode} from 'react';
import {useReducedMotion} from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Subtle warm neutral spotlight tint matching official palette */
  glowColor?: string;
  radius?: number;
}

/**
 * Tactile linen-surface card with a gentle pointer-tracked daylight wash.
 * Strictly inert on coarse-pointer (touch) devices and reduced motion.
 */
export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(200, 190, 181, 0.32)',
  radius = 360,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<{x: number; y: number; active: boolean}>({
    x: 0,
    y: 0,
    active: false,
  });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({...prev, active: false}));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(${radius}px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}
