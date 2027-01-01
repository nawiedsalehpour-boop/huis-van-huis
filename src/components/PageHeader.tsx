/**
 * @file src/components/PageHeader.tsx
 * @description Full-viewport (100svh) editorial Hero banner for inner pages using responsive <picture>
 * art direction, tuned mobile/tablet/desktop gradient washes, subtle parallax, and a scroll cue.
 */

import {useRef, useState} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ArrowDown} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {DraftedRule} from './motion/DraftedRule';
import {ARCHITECTURAL_EASE, CURTAIN_EASE} from './motion/tokens';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accentNote?: string;
  imageSrc?: string;
  imageSrcSm?: string;
  imageAlt?: string;
  imagePosition?: string;
  mobileImagePosition?: string;
  scrollLabel?: string;
  desktopWidth?: number;
  desktopHeight?: number;
  mobileWidth?: number;
  mobileHeight?: number;
  tone?: 'light' | 'dark-edge';
  /** Subtle desktop accent stripe giving each page character inside the shared frosted card DNA */
  accentTone?: 'forest' | 'olive' | 'sage' | 'gold';
}

const DESKTOP_EYEBROW_ACCENTS: Record<
  NonNullable<PageHeaderProps['accentTone']>,
  {text: string; line: string; dot: string}
> = {
  forest: {text: 'lg:text-[#3E5847]', line: 'lg:bg-[#3E5847]', dot: 'bg-[#526B57]'},
  olive: {text: 'lg:text-[#465F4C]', line: 'lg:bg-[#465F4C]', dot: 'bg-[#526B57]'},
  sage: {text: 'lg:text-[#5B6B50]', line: 'lg:bg-[#5B6B50]', dot: 'bg-[#78866A]'},
  gold: {text: 'lg:text-[#6E5B32]', line: 'lg:bg-[#8B713D]', dot: 'bg-[#8B713D]'},
};

/**
 * Full-Viewport Editorial Page Hero (100vw × 100svh) for inner routes (/about, /services, /packages, /contact):
 * - Mobile & Tablet (< 1024px): Exact 100svh flex column where the edge-to-edge photograph
 *   fills the flexible upper canvas behind the transparent header with its key subject framed
 *   unobstructed, feathering seamlessly into Warm Cream so title, copy, and cue fit cleanly
 *   with ZERO scrolling or clipping.
 * - Desktop (>= 1024px): Full-bleed photograph with a seamless warm-ivory left-to-right fade
 *   integrating the text directly onto the scene while keeping the right side sharp and detailed.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  accentNote,
  imageSrc,
  imageSrcSm,
  imageAlt = '',
  imagePosition = 'lg:object-[72%_52%] xl:object-center',
  mobileImagePosition = 'object-[78%_60%] sm:object-[74%_56%]',
  scrollLabel = 'Scroll',
  desktopWidth = 1376,
  desktopHeight = 768,
  mobileWidth,
  mobileHeight,
  tone = 'light',
  accentTone,
}: PageHeaderProps) {
  const resolvedAccent = accentTone ?? (tone === 'dark-edge' ? 'gold' : 'forest');
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  const handleScrollDown = () => {
    const el = sectionRef.current;
    if (!el) return;
    window.scrollTo({
      top: el.offsetTop + el.offsetHeight - 60,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="hero-viewport relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#EAEDE5] border-b border-[#91A58E]/25"
    >
      {/* Photographic Layer: flex-1 unobstructed top canvas on mobile; full-bleed inset-0 on desktop */}
      <div className="pointer-events-none relative flex-1 min-h-0 w-full overflow-hidden lg:absolute lg:inset-0 lg:z-0">
        {imageSrc && !imgError ? (
          <motion.picture
            style={prefersReduced ? undefined : {y: bgParallaxY, scale: bgScale}}
            initial={prefersReduced ? {opacity: 0} : {opacity: 0.9, scale: 1.025}}
            animate={prefersReduced ? {opacity: 1} : {opacity: 1, scale: 1}}
            transition={{duration: 0.85, ease: CURTAIN_EASE}}
            className="block h-full w-full will-change-transform"
          >
            {imageSrcSm && (
              <source
                media="(max-width: 1023px)"
                srcSet={imageSrcSm}
                type="image/webp"
                width={mobileWidth}
                height={mobileHeight}
              />
            )}
            <img
              src={imageSrc}
              width={desktopWidth}
              height={desktopHeight}
              alt={imageAlt}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`block h-full w-full object-cover ${mobileImagePosition} ${imagePosition}`}
            />
          </motion.picture>
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-[#C5D0C0]/40 text-[#253B32]/40"
            role={imageAlt ? 'img' : undefined}
            aria-label={imageAlt || undefined}
          >
            <BrandMark variant="dark" className="w-16 h-14 opacity-35" />
          </div>
        )}

        {/* Mobile & Tablet: Lighter seamless Warm Cream bottom feather so photos remain crisp */}
        <div
          aria-hidden="true"
          className="mobile-hero-wave lg:hidden absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-14 bg-gradient-to-t from-[#EAEDE5]/92 via-[#EAEDE5]/34 to-transparent md:from-[#EAEDE5]/80 md:via-[#EAEDE5]/18"
        />

        {/* Desktop: Smooth warm-ivory left fade preserving sharp right-side photography */}
        <div
          aria-hidden="true"
          className={
            tone === 'dark-edge'
              ? 'hidden lg:block absolute inset-0 hero-editorial-fade-dark'
              : 'hidden lg:block absolute inset-0 hero-editorial-fade'
          }
        />

        {/* Desktop whisper-light top edge tint for transparent Header */}
        <div
          aria-hidden="true"
          className={
            tone === 'dark-edge'
              ? 'hidden lg:block absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F3F1EB]/22 to-transparent'
              : 'hidden lg:block absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F3F1EB]/18 to-transparent'
          }
        />

        {/* Desktop whisper-light lower edge grounding */}
        <div
          aria-hidden="true"
          className={
            tone === 'dark-edge'
              ? 'hidden lg:block absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F3F1EB]/22 to-transparent'
              : 'hidden lg:block absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F3F1EB]/18 to-transparent'
          }
        />
      </div>

      {/* Foreground Content: shrink-0 on mobile so photo flexes & text NEVER overflows 100svh */}
      <div className="relative z-10 w-full shrink-0 bg-[#EAEDE5] px-5 min-[375px]:px-6 pt-1.5 pb-3 sm:pb-5 lg:bg-transparent lg:flex-1 lg:min-h-0 lg:flex lg:flex-col lg:justify-center lg:pt-[96px] lg:pb-4 lg:px-10 xl:px-12">
        <div className="mx-auto w-full max-w-[1480px]">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.48, ease: ARCHITECTURAL_EASE}}
            className="max-w-[560px] lg:max-w-[500px] xl:max-w-[540px]"
          >
            <motion.p
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, delay: 0.04, ease: ARCHITECTURAL_EASE}}
              className={`flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] lg:text-[11.5px] font-semibold lg:font-medium tracking-[0.14em] uppercase text-[#526B57] ${DESKTOP_EYEBROW_ACCENTS[resolvedAccent].text} mb-2 sm:mb-3 lg:mb-4`}
            >
              <span
                aria-hidden="true"
                className={`block h-[1.5px] lg:h-px w-5 sm:w-6 lg:w-7 bg-[#526B57] ${DESKTOP_EYEBROW_ACCENTS[resolvedAccent].line}`}
              />
              <span>{eyebrow}</span>
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.52, delay: 0.08, ease: ARCHITECTURAL_EASE}}
              className="font-editorial font-semibold lg:font-medium text-[#253B32] lg:text-[#173D30] leading-[1.04] tracking-[-0.02em] text-[clamp(1.85rem,min(8.2vw,5.0svh),3.05rem)] lg:text-[clamp(2.2rem,min(4.2vw,6.2svh),3.95rem)]"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.48, delay: 0.16, ease: ARCHITECTURAL_EASE}}
              className="mt-2.5 sm:mt-3.5 lg:mt-4 text-[clamp(0.86rem,min(3.6vw,2.1svh),0.98rem)] lg:text-[clamp(0.92rem,min(1.08vw,1.85svh),1.04rem)] leading-[1.52] sm:leading-[1.6] lg:leading-[1.62] text-[#1D2227]/92 lg:text-[#1D2227] max-w-[46ch]"
            >
              {description}
            </motion.p>

            {accentNote && (
              <motion.p
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: 0.42, delay: 0.24, ease: ARCHITECTURAL_EASE}}
                className="mt-2.5 sm:mt-3.5 lg:mt-4 inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold lg:font-medium tracking-[0.04em] text-[#253B32] lg:text-[#253B32]/90"
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${DESKTOP_EYEBROW_ACCENTS[resolvedAccent].dot}`}
                />
                <span>{accentNote}</span>
              </motion.p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom slim translucent floating information strip */}
      <div className="relative z-10 w-full shrink-0 bg-[#EAEDE5] lg:bg-transparent px-5 min-[375px]:px-6 lg:px-10 xl:px-12 pb-3 sm:pb-4 lg:pb-4">
        <div className="mx-auto w-full max-w-[1480px]">
          <DraftedRule immediate delay={0.28} className="h-px w-full bg-[#253B32]/16 lg:hidden" />
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.45, delay: 0.34, ease: ARCHITECTURAL_EASE}}
            className="pt-2 sm:pt-2.5 lg:pt-0 lg:h-[38px] flex items-center justify-between gap-4 text-[11.5px] sm:text-[12px] lg:text-[11.5px] text-[#253B32]/82 lg:text-[#253B32]/88 lg:rounded-[6px] lg:bg-[#F7F5F0]/[0.58] lg:backdrop-blur-md lg:border lg:border-[#253B32]/[0.09] lg:px-5 lg:shadow-[0_6px_22px_-12px_rgba(23,61,48,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]"
          >
            <span className="font-editorial italic text-[14px] sm:text-[15px] lg:text-[14.5px] leading-none text-[#253B32] lg:text-[#173D30]">
              Your Numbers. Our Care.
            </span>

            <div className="flex items-center gap-3.5 shrink-0">
              <span
                aria-hidden="true"
                className="hidden lg:block h-3 w-px bg-[#253B32]/20"
              />
              <button
                type="button"
                onClick={handleScrollDown}
                className="group inline-flex items-center gap-1.5 text-[10.5px] lg:text-[9.5px] font-medium lg:font-semibold tracking-[0.16em] uppercase leading-none text-[#253B32]/80 hover:text-[#173D30] transition-colors cursor-pointer"
              >
                <span>{scrollLabel}</span>
                <ArrowDown
                  className="h-3.5 w-3.5 lg:h-3 lg:w-3 transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
