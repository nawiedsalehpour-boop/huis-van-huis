/**
 * @file src/sections/HeroSection.tsx
 * @description Home page full-viewport (100svh) Hero with separate mobile/desktop <picture> imagery,
 * refined mobile/tablet/desktop cream gradient washes, headline, dual CTAs, and tagline footer.
 */

import {useRef, useState} from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {BrandMark} from '../components/BrandMark';
import {DraftedRule} from '../components/motion/DraftedRule';
import {KineticLabel} from '../components/motion/KineticLabel';
import {MagneticButton} from '../components/motion/MagneticButton';
import {ARCHITECTURAL_EASE, CURTAIN_EASE} from '../components/motion/tokens';
import {SITE_CONFIG} from '../config/site';
import {AppLink} from '../lib/router';
import type {TranslationDictionary} from '../translations';

interface HeroSectionProps {
  copy: TranslationDictionary['hero'];
}

/**
 * Full-Viewport Editorial Hero (100vw × 100svh):
 * - Mobile & Tablet (< 1024px): Exact 100svh flex column where the edge-to-edge
 *   studio photograph fills the upper flexible space (flex-1 min-h-0) right behind
 *   the transparent header—keeping the desk, laptop, binders, olive vase, and arched
 *   window fully visible—then feathers seamlessly into the Warm Cream content block
 *   so 100% of the headline, description, CTAs, and caption fit with ZERO scrolling.
 * - Desktop (>= 1024px): Exact 100vw × 100svh full-bleed background photograph with
 *   feathered Warm Cream left-to-right wash and svh-aware typography so even compact
 *   laptop screens (1024×600, 1280×620) display every element with breathing room.
 */
export function HeroSection({copy}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-viewport relative isolate flex w-full flex-col justify-between overflow-hidden bg-[#EAEDE5]"
    >
      {/* Photographic Layer: flex-1 unobstructed top canvas on mobile; full-bleed inset-0 on desktop */}
      <div className="pointer-events-none relative flex-1 min-h-0 w-full overflow-hidden lg:absolute lg:inset-0 lg:z-0">
        {imgError ? (
          <div
            className="flex h-full w-full items-center justify-center bg-[#C5D0C0]/45 text-[#253B32]/50"
            role="img"
            aria-label={copy.imageAlt}
          >
            <BrandMark variant="dark" className="w-16 h-14 opacity-45" />
          </div>
        ) : (
          <motion.picture
            style={prefersReduced ? undefined : {y: bgParallaxY, scale: bgScale}}
            initial={prefersReduced ? {opacity: 0} : {opacity: 0.92, scale: 1.02}}
            animate={prefersReduced ? {opacity: 1} : {opacity: 1, scale: 1}}
            transition={{duration: 0.85, ease: CURTAIN_EASE}}
            className="block h-full w-full will-change-transform"
          >
            <source
              media="(max-width: 1023px)"
              srcSet={SITE_CONFIG.assets.heroWorkspaceSm}
              type="image/webp"
              width={896}
              height={1200}
            />
            <img
              src={SITE_CONFIG.assets.heroWorkspace}
              width={1376}
              height={768}
              alt={copy.imageAlt}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="block h-full w-full object-cover object-[50%_54%] sm:object-[50%_50%] lg:object-[68%_50%] xl:object-center"
            />
          </motion.picture>
        )}

        {/* Mobile & Tablet: Lighter seamless Warm Cream bottom feather so photos remain crisp */}
        <div
          aria-hidden="true"
          className="mobile-hero-wave lg:hidden absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-14 bg-gradient-to-t from-[#EAEDE5]/92 via-[#EAEDE5]/34 to-transparent md:from-[#EAEDE5]/80 md:via-[#EAEDE5]/18"
        />

        {/* Desktop: Smooth warm-ivory left fade preserving sharp right-side photography */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 hero-editorial-fade"
        />

        {/* Desktop whisper-light top edge tint for transparent Header */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F3F1EB]/18 to-transparent"
        />

        {/* Desktop whisper-light lower edge grounding */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F3F1EB]/18 to-transparent"
        />
      </div>

      {/* Main Hero Content: shrink-0 on mobile so photo flexes & text NEVER overflows 100svh */}
      <div className="relative z-10 w-full shrink-0 bg-[#EAEDE5] px-5 min-[375px]:px-6 pt-1 pb-2.5 sm:pb-4 lg:bg-transparent lg:flex-1 lg:min-h-0 lg:flex lg:flex-col lg:justify-center lg:pt-[96px] lg:pb-3 lg:px-10 xl:px-12">
        <div className="mx-auto w-full max-w-[1480px]">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.48, ease: ARCHITECTURAL_EASE}}
            className="max-w-[540px] lg:max-w-[500px] xl:max-w-[540px]"
          >
            <motion.p
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, delay: 0.04, ease: ARCHITECTURAL_EASE}}
              className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] lg:text-[11.5px] font-semibold lg:font-medium tracking-[0.14em] uppercase text-[#526B57] lg:text-[#3E5847] mb-1.5 sm:mb-2.5 lg:mb-4"
            >
              <span aria-hidden="true" className="block h-[1.5px] lg:h-px w-5 sm:w-6 lg:w-7 bg-[#526B57] lg:bg-[#3E5847]" />
              <span>{copy.eyebrow}</span>
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.52, delay: 0.08, ease: ARCHITECTURAL_EASE}}
              className="font-editorial font-semibold lg:font-medium text-[#253B32] lg:text-[#173D30] leading-[1.03] tracking-[-0.02em] text-[clamp(1.65rem,min(7.8vw,4.6svh),2.75rem)] lg:text-[clamp(2.2rem,min(4.2vw,6.2svh),3.95rem)]"
            >
              <span className="block">{copy.headlineLine1}</span>
              <span className="block">{copy.headlineLine2}</span>
              <span className="block italic font-medium lg:font-normal text-[#526B57] lg:text-[#3E5847] text-[0.86em] leading-[1.08] mt-0.5 lg:mt-1">
                {copy.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.48, delay: 0.16, ease: ARCHITECTURAL_EASE}}
              className="mt-2 sm:mt-3 lg:mt-4 text-[clamp(0.84rem,min(3.5vw,2.0svh),0.97rem)] lg:text-[clamp(0.92rem,min(1.08vw,1.85svh),1.04rem)] leading-[1.46] sm:leading-[1.56] lg:leading-[1.6] text-[#1D2227]/92 lg:text-[#1D2227] max-w-[44ch]"
            >
              {copy.description}
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.46, delay: 0.24, ease: ARCHITECTURAL_EASE}}
              className="mt-3 sm:mt-4 lg:mt-6 flex flex-col min-[430px]:flex-row min-[430px]:items-center gap-2 sm:gap-3 lg:gap-4"
            >
              <MagneticButton className="w-full min-[430px]:w-auto">
                <AppLink
                  to="/services"
                  className="group btn-ink-sweep inline-flex w-full min-[430px]:w-auto min-h-[44px] sm:min-h-[48px] items-center justify-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 text-[13.5px] sm:text-[14px] font-semibold lg:font-medium bg-[#253B32] lg:bg-[#173D30] text-[#FFFFFF] rounded-sm active:scale-[0.985] transition-transform whitespace-nowrap shrink-0 shadow-[0_14px_28px_-14px_rgba(23,61,48,0.52)]"
                >
                  <KineticLabel>{copy.primaryCta}</KineticLabel>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </AppLink>
              </MagneticButton>

              <AppLink
                to="/contact"
                className="group inline-flex w-full min-[430px]:w-auto min-h-[42px] sm:min-h-[48px] items-center justify-center gap-2 px-5 sm:px-6 py-2 sm:py-3 text-[13.5px] sm:text-[14px] font-medium text-[#253B32] lg:text-[#173D30] bg-[#FFFFFF]/90 lg:bg-[#FFFFFF]/65 backdrop-blur-sm border border-[#253B32]/26 lg:border-[#173D30]/24 rounded-sm hover:border-[#173D30] hover:bg-[#FFFFFF]/95 hover:shadow-[0_10px_22px_-16px_rgba(23,61,48,0.32)] transition-all duration-250 whitespace-nowrap shrink-0"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </AppLink>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom slim translucent floating information strip */}
      <div className="relative z-10 w-full shrink-0 bg-[#EAEDE5] lg:bg-transparent px-5 min-[375px]:px-6 lg:px-10 xl:px-12 pb-2.5 sm:pb-4 lg:pb-4">
        <div className="mx-auto w-full max-w-[1480px]">
          <DraftedRule immediate delay={0.32} className="h-px w-full bg-[#253B32]/16 lg:hidden" />
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.45, delay: 0.36, ease: ARCHITECTURAL_EASE}}
            className="pt-2 sm:pt-2.5 lg:pt-0 lg:h-[38px] flex items-center justify-between gap-3 lg:gap-6 text-[11px] sm:text-[12px] lg:text-[11.5px] text-[#253B32]/84 lg:text-[#253B32]/88 lg:rounded-[6px] lg:bg-[#F7F5F0]/[0.58] lg:backdrop-blur-md lg:border lg:border-[#253B32]/[0.09] lg:px-5 lg:shadow-[0_6px_22px_-12px_rgba(23,61,48,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]"
          >
            <span className="truncate lg:overflow-visible lg:font-normal lg:tracking-[0.01em]">{copy.audienceNote}</span>
            <div className="flex items-center gap-3.5 shrink-0">
              <span className="font-editorial italic text-[13.5px] sm:text-[14.5px] lg:text-[14.5px] leading-none text-[#253B32] lg:text-[#173D30]">
                {copy.tagline}
              </span>
              <span
                aria-hidden="true"
                className="hidden lg:block h-3 w-px bg-[#253B32]/20"
              />
              <span
                aria-hidden="true"
                className="hidden lg:inline-flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.16em] uppercase leading-none text-[#253B32]/80"
              >
                <span>Scroll</span>
                <span className="relative block h-3 w-px overflow-hidden bg-[#253B32]/22">
                  <span className="animate-scroll-cue block h-1.5 w-full bg-[#173D30]" />
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
