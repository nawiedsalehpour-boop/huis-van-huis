/**
 * @file src/sections/IntroSection.tsx
 * @description Three-pillar editorial introduction band highlighting overview, personal care, and growth.
 */

import {motion} from 'motion/react';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import type {TranslationDictionary} from '../translations';

interface IntroSectionProps {
  copy: TranslationDictionary['intro'];
}

/**
 * Section A — Introduction: "Alles voor jouw onderneming op één adres"
 * Clean white editorial band grounding the transition into services.
 */
export function IntroSection({copy}: IntroSectionProps) {
  return (
    <section
      id="intro"
      className="bg-[#FFFFFF] border-t border-[#C5D0C0]/60 py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-12 sm:pb-16">
          <div className="lg:col-span-6">
            <motion.p
              initial={{opacity: 0, y: 8}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
              className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5"
            >
              {copy.eyebrow}
            </motion.p>
            <h2 className="font-editorial text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.08] text-[#253B32]">
              <MaskedText delay={0.05}>{copy.title}</MaskedText>
            </h2>
          </div>

          <motion.div
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.52, delay: 0.14, ease: ARCHITECTURAL_EASE}}
            className="lg:col-span-6 space-y-3 text-[15.5px] leading-[1.72] text-[#4F5954] max-w-[58ch]"
          >
            <p className="text-[#1D2227] font-medium">{copy.description}</p>
            <p>{copy.supporting}</p>
          </motion.div>
        </div>

        <DraftedRule className="h-px w-full bg-[#C5D0C0]" />

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y divide-[#C5D0C0] md:divide-y-0 md:gap-8 lg:gap-12 pt-2 md:pt-12">
          {copy.highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.5,
                delay: 0.08 + index * 0.09,
                ease: ARCHITECTURAL_EASE,
              }}
              className="group relative pl-5 py-6 md:pl-0 md:py-0"
            >
              {/* Mobile architectural left sage hairline accent */}
              <span
                aria-hidden="true"
                className="md:hidden absolute left-0 top-6 bottom-6 w-[2px] bg-[#91A58E]/75"
              />
              <span className="inline-flex items-center font-sans text-[11.5px] font-semibold tracking-[0.12em] text-[#526B57] tabular-nums mb-2 md:mb-3">
                {item.label}
              </span>
              <h3 className="font-editorial text-[26px] font-semibold md:font-medium leading-tight text-[#253B32] mb-1.5 md:mb-2 transition-transform duration-300 group-hover:translate-x-0.5">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.66] md:leading-[1.68] text-[#4F5954] max-w-[44ch] md:max-w-[36ch]">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
