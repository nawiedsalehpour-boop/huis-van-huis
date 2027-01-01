/**
 * @file src/components/motion/CurtainImage.tsx
 * @description Editorial image wrapper with clip-path reveal animation, optional scroll parallax,
 * and graceful brand-tinted error fallback.
 */

import {useRef, useState} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {BrandMark} from '../BrandMark';
import {CURTAIN_EASE, VIEWPORT_ONCE} from './tokens';

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  immediate?: boolean;
  delay?: number;
  /** Enables subtle scroll-linked inner parallax on fine-pointer/desktop viewports */
  parallax?: boolean;
  parallaxDistance?: number;
}

/**
 * Editorial photograph frame combining:
 * 1. Architectural curtain wipe (`clip-path`) + inner scale settle (`1.06 → 1.0`)
 * 2. Optional subtle scroll-linked parallax inside fixed bounds
 * 3. Zero-broken-image fallback aligned with the Huis van Cijfers palette
 */
export function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  immediate = false,
  delay = 0,
  parallax = false,
  parallaxDistance = 22,
}: CurtainImageProps) {
  const [hasError, setHasError] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [-parallaxDistance, parallaxDistance],
  );

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#C5D0C0]/45 text-[#253B32]/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandMark variant="dark" className="w-12 h-10 opacity-50" />
      </div>
    );
  }

  const revealInitial = prefersReduced
    ? {opacity: 0}
    : {clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.45};
  const revealTarget = prefersReduced
    ? {opacity: 1}
    : {clipPath: 'inset(0% 0% 0% 0%)', opacity: 1};

  return (
    <motion.div
      ref={frameRef}
      initial={revealInitial}
      {...(immediate
        ? {animate: revealTarget}
        : {whileInView: revealTarget, viewport: VIEWPORT_ONCE})}
      transition={{duration: prefersReduced ? 0.25 : 0.85, delay, ease: CURTAIN_EASE}}
      className={`relative overflow-hidden bg-[#C5D0C0]/30 group ${className}`}
    >
      <motion.div
        className="w-full h-full will-change-transform"
        style={parallax && !prefersReduced ? {y: parallaxY, scale: 1.07} : undefined}
        initial={prefersReduced ? undefined : {scale: 1.06}}
        {...(immediate
          ? {animate: prefersReduced ? undefined : {scale: parallax ? 1.07 : 1}}
          : {
              whileInView: prefersReduced ? undefined : {scale: parallax ? 1.07 : 1},
              viewport: VIEWPORT_ONCE,
            })}
        transition={{duration: 1.05, delay, ease: CURTAIN_EASE}}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`editorial-image ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
