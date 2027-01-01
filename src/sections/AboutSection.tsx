/**
 * @file src/sections/AboutSection.tsx
 * @description Founder biography section displaying the client-supplied portrait, Tilburg caption,
 * LinkedIn profile link, vertical mobile timeline / desktop ledger, and story paragraphs.
 */

import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {LinkedInIcon} from '../components/LinkedInIcon';
import {CurtainImage} from '../components/motion/CurtainImage';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {SITE_CONFIG} from '../config/site';
import type {TranslationDictionary} from '../translations';

interface AboutSectionProps {
  copy: TranslationDictionary['about'];
  hideHeader?: boolean;
}

/**
 * Founder story: "Over mij – Shaghayegh Safari"
 * Uses a calm architectural studio photograph — never an invented founder portrait.
 */
export function AboutSection({copy, hideHeader = false}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#FFFFFF] scroll-mt-20 py-20 sm:py-26 lg:py-32 border-t border-[#C5D0C0]/65"
    >
      <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-16">
          {/* Left column: Architectural studio visual + career milestones ledger */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="space-y-3">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -left-3 -bottom-3 right-6 top-6 rounded-sm bg-[#C5D0C0]/45 z-0"
                />
                <CurtainImage
                  src="/assets/founder-portrait.png"
                  alt={copy.imageAlt}
                  parallax
                  parallaxDistance={16}
                  imgClassName="w-full h-full object-cover object-[50%_20%]"
                  className="relative z-10 w-full rounded-sm aspect-[3/2] shadow-[0_24px_54px_-30px_rgba(37,59,50,0.28)]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-2">
                <p className="text-[12px] text-[#4F5954] tracking-[0.02em]">
                  {copy.studioCaption}
                </p>
                {SITE_CONFIG.contact.linkedin && (
                  <a
                    href={SITE_CONFIG.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={copy.linkedinLabel}
                    className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#526B57] hover:text-[#253B32] transition-colors"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="nav-link-underline">LinkedIn</span>
                    <ArrowUpRight
                      className="h-3 w-3 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </div>

            {/* Mobile & Tablet (< lg): True vertical architectural timeline */}
            <div className="lg:hidden rounded-sm bg-[#EAEDE5] border border-[#C5D0C0] p-5 sm:p-6">
              <div className="relative pl-6 space-y-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[5px] top-2 bottom-2 w-px bg-[#91A58E]/75"
                />
                {copy.milestones.map((milestone, idx) => (
                  <motion.div
                    key={milestone.period}
                    initial={{opacity: 0, y: 10}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.42,
                      delay: 0.06 + idx * 0.06,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 top-1.5 h-[11px] w-[11px] rounded-full border-2 ${
                        idx === copy.milestones.length - 1
                          ? 'bg-[#253B32] border-[#253B32]'
                          : 'bg-[#EAEDE5] border-[#526B57]'
                      }`}
                    />
                    <span className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#526B57] tabular-nums">
                      {milestone.period}
                    </span>
                    <p className="mt-0.5 font-editorial text-[22px] font-semibold text-[#253B32] leading-[1.15]">
                      {milestone.title}
                    </p>
                    <p className="text-[13.5px] text-[#4F5954] leading-[1.5] mt-0.5">
                      {milestone.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Desktop (lg+): Exact approved milestone ledger */}
            <div className="hidden lg:block rounded-sm bg-[#EAEDE5] border border-[#C5D0C0] p-6 sm:p-7">
              <div className="space-y-4">
                {copy.milestones.map((milestone, idx) => (
                  <motion.div
                    key={milestone.period}
                    initial={{opacity: 0, y: 10}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.07,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className={`grid grid-cols-12 gap-3 items-baseline ${
                      idx > 0 ? 'pt-4 border-t border-[#91A58E]/30' : ''
                    }`}
                  >
                    <span className="col-span-4 text-[12px] font-semibold tracking-[0.04em] text-[#526B57] tabular-nums">
                      {milestone.period}
                    </span>
                    <div className="col-span-8">
                      <p className="text-[14px] font-semibold text-[#253B32] leading-snug">
                        {milestone.title}
                      </p>
                      <p className="text-[13px] text-[#4F5954] leading-snug mt-0.5">
                        {milestone.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Full authentic founder story broken into calm readable paragraphs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {!hideHeader && (
              <>
                <motion.p
                  initial={{opacity: 0, y: 8}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
                  className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5"
                >
                  {copy.eyebrow}
                </motion.p>

                <h2 className="font-editorial text-[clamp(2.15rem,4.1vw,3.35rem)] font-medium leading-[1.08] text-[#253B32]">
                  <MaskedText delay={0.05}>{copy.title}</MaskedText>
                </h2>

                <motion.p
                  initial={{opacity: 0, y: 8}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, delay: 0.12, ease: ARCHITECTURAL_EASE}}
                  className="mt-3 text-[14px] font-medium text-[#526B57]"
                >
                  {copy.roleLabel}
                </motion.p>

                <DraftedRule delay={0.14} className="my-7 h-px w-full bg-[#C5D0C0]" />
              </>
            )}

            <div className="space-y-4.5 sm:space-y-5 text-[15.5px] sm:text-[16px] leading-[1.74] sm:leading-[1.78] text-[#1D2227]/90 max-w-[62ch]">
              {copy.paragraphs.map((paragraph, index) => {
                const isLead = index === 0;
                const isClosing = index === copy.paragraphs.length - 1;
                const isFinovion = paragraph.includes('Finovion');

                return (
                  <motion.p
                    key={index}
                    initial={{opacity: 0, y: 12}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.48,
                      delay: 0.06 + index * 0.05,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className={
                      isLead
                        ? 'font-editorial text-[23px] sm:text-[25px] leading-[1.35] text-[#253B32]'
                        : isFinovion
                          ? 'pl-5 border-l-2 border-[#91A58E] bg-[#EAEDE5]/65 py-4 pr-5 rounded-r-sm text-[#1D2227]'
                          : isClosing
                            ? 'pt-2 text-[#253B32] font-medium'
                            : 'text-[#4F5954]'
                    }
                  >
                    {paragraph}
                  </motion.p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
