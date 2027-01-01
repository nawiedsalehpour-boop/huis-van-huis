/**
 * @file src/components/motion/KineticLabel.tsx
 * @description Interactive label micro-motion effect for primary call-to-action buttons.
 */

import type {ReactNode} from 'react';

interface KineticLabelProps {
  children: ReactNode;
  className?: string;
}

/**
 * Dual-layer vertical slot-roll label for premium editorial buttons and links.
 * Pure GPU compositor transform with zero layout shift.
 */
export function KineticLabel({children, className = ''}: KineticLabelProps) {
  return (
    <span className={`relative inline-grid overflow-hidden align-top ${className}`}>
      <span className="col-start-1 row-start-1 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[115%]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 translate-y-[115%] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}
