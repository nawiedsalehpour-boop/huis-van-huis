/**
 * @file src/sections/PromiseSection.tsx
 * @description Deep forest-green brand promise statement paired with the minimalist linen ledger still-life.
 */

import {motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {CurtainImage} from '../components/motion/CurtainImage';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {SITE_CONFIG} from '../config/site';
import {AppLink} from '../lib/router';
import type {TranslationDictionary} from '../translations';

interface PromiseSectionProps {
  promiseCopy: TranslationDictionary['promise'];
  ctaCopy: TranslationDictionary['ctaBand'];
}

/**
 * Section C ("Onze belofte aan jou") in Deep Forest Green #253B32, paired with
 * Section D ("Klaar voor een zorgeloze administratie?") in Soft Sage #C5D0C0.
 */
export function PromiseSection({promiseCopy, ctaCopy}: PromiseSectionProps) {
  return (
    <>
      {/* Deep Forest Green Promise Band */}
      <section className="bg-[#253B32] text-[#FFFFFF] py-20 sm:py-26 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-6">
              <motion.p
                initial={{opacity: 0, y: 8}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
                className="flex items-center gap-3 text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#C5D0C0]"
              >
                <span aria-hidden="true" className="block h-px w-8 bg-[#91A58E]" />
                <span>{promiseCopy.eyebrow}</span>
              </motion.p>

              <h2 className="font-editorial text-[clamp(2.25rem,4.5vw,3.65rem)] font-medium leading-[1.06] text-[#FFFFFF]">
                <MaskedText delay={0.05}>{promiseCopy.statement}</MaskedText>
              </h2>

              <motion.div
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.52, delay: 0.16, ease: ARCHITECTURAL_EASE}}
                className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.75] text-[#EAEDE5]/88 max-w-[54ch]"
              >
                <p>{promiseCopy.paragraph1}</p>
                <p className="text-[#C5D0C0]">{promiseCopy.paragraph2}</p>
              </motion.div>
            </div>

            <div className="lg:col-span-6">
              <CurtainImage
                src={SITE_CONFIG.assets.promiseStillLife}
                alt={promiseCopy.imageAlt}
                parallax
                parallaxDistance={18}
                className="w-full rounded-sm aspect-[16/9] sm:aspect-[16/10] shadow-[0_26px_54px_-24px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Soft Sage Call-to-Action Band */}
      <section className="bg-[#C5D0C0]/55 border-y border-[#91A58E]/35 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3">
                {ctaCopy.eyebrow}
              </p>
              <h2 className="font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] text-[#253B32]">
                <MaskedText delay={0.04}>{ctaCopy.title}</MaskedText>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#1D2227]/88">
                {ctaCopy.line1} {ctaCopy.line2}
              </p>
            </div>

            <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-2.5 w-full lg:w-auto shrink-0">
              <AppLink
                to="/contact"
                className="group btn-elevate inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium text-center bg-[#253B32] text-[#FFFFFF] hover:bg-[#526B57] rounded-sm sm:whitespace-nowrap shadow-[0_10px_22px_-14px_rgba(37,59,50,0.4)]"
              >
                <span>{ctaCopy.buttonLabel}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </AppLink>
              <span className="text-[12.5px] text-[#4F5954] text-center sm:text-left lg:text-right">
                {ctaCopy.subNote}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
