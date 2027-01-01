/**
 * @file src/sections/ServicesSection.tsx
 * @description Six additional advisory services band (numbered 01–06) linking straight into Contact.
 */

import {motion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Lightbulb,
  LineChart,
  Rocket,
  Users,
} from 'lucide-react';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {SpotlightCard} from '../components/motion/SpotlightCard';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {EXTRA_SERVICES} from '../config/services';
import {AppLink} from '../lib/router';
import type {ExtraServiceItem, Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface ServicesSectionProps {
  language: Language;
  copy: TranslationDictionary['services'];
  onInquireTopic?: (subjectIndex: number) => void;
  hideHeader?: boolean;
}

function ExtraServiceIcon({icon}: {icon: ExtraServiceItem['icon']}) {
  const cls = 'h-5 w-5 text-[#253B32] transition-transform duration-300 group-hover:scale-105';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'chart':
      return <LineChart className={cls} strokeWidth={1.5} aria-hidden="true" />;
  }
}

function getContactSubjectIndexForService(serviceId: string): number {
  switch (serviceId) {
    case 'business-plans':
    case 'startup-guidance':
    case 'kvk-registration':
      return 3;
    case 'payroll':
    case 'wbso-subsidies':
      return 4;
    case 'financial-reports':
      return 2;
    default:
      return 5;
  }
}

/**
 * Section B — "Meer dan alleen boekhouding"
 * Six client-approved additional advisory services in a refined Warm Cream card grid.
 */
export function ServicesSection({
  language,
  copy,
  onInquireTopic,
  hideHeader = false,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className={`bg-[#EAEDE5] scroll-mt-20 ${
        hideHeader
          ? 'py-14 sm:py-20 lg:py-24'
          : 'py-20 sm:py-26 lg:py-32 border-t border-[#91A58E]/28'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
        {!hideHeader && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 sm:pb-16">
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
                <h2 className="font-editorial text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.08] text-[#253B32]">
                  <MaskedText delay={0.05}>{copy.title}</MaskedText>
                </h2>
              </div>

              <motion.div
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.5, delay: 0.14, ease: ARCHITECTURAL_EASE}}
                className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5"
              >
                <p className="text-[15px] sm:text-[15.5px] leading-[1.7] text-[#4F5954] max-w-[48ch]">
                  {copy.intro}
                </p>
                <AppLink
                  to="/packages"
                  className="group inline-flex min-h-[40px] items-center gap-1.5 text-[13.5px] font-medium text-[#253B32] hover:text-[#526B57] transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="nav-link-underline">{copy.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </AppLink>
              </motion.div>
            </div>

            <DraftedRule className="h-px w-full bg-[#91A58E]/40" />
          </>
        )}

        <div className={`${hideHeader ? '' : 'mt-10 sm:mt-12'} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 xl:gap-7 items-stretch`}>
          {EXTRA_SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.52,
                delay: (index % 3) * 0.08,
                ease: ARCHITECTURAL_EASE,
              }}
              className="group relative min-w-0 h-full flex rounded-sm bg-[#FFFFFF] border border-[#91A58E]/30 overflow-hidden transition-all duration-350 hover:border-[#526B57]/60 hover:shadow-[0_18px_40px_-28px_rgba(37,59,50,0.28)]"
            >
              {/* Top olive rule draw on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-20 h-[2px] w-full origin-left scale-x-0 bg-[#526B57] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <SpotlightCard
                glowColor="rgba(197, 208, 192, 0.36)"
                radius={320}
                className="flex flex-col justify-between w-full h-full min-w-0 p-5 sm:p-7 xl:p-8"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-4 sm:mb-6">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-sm bg-[#EAEDE5] border border-[#C5D0C0] transition-colors duration-300 group-hover:bg-[#C5D0C0]/60">
                      <ExtraServiceIcon icon={service.icon} />
                    </div>
                    <span className="font-sans text-[12px] font-medium text-[#91A58E] tabular-nums transition-colors duration-200 group-hover:text-[#253B32]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[24px] sm:text-[25px] xl:text-[26px] font-semibold sm:font-medium leading-[1.18] sm:leading-[1.2] text-[#253B32] mb-2.5 sm:mb-3 break-words">
                    {service.title[language]}
                  </h3>

                  <p className="text-[14px] sm:text-[14.5px] leading-[1.64] sm:leading-[1.68] text-[#4F5954]">
                    {service.description[language]}
                  </p>
                </div>

                {onInquireTopic && (
                  <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#EAEDE5]">
                    <button
                      type="button"
                      onClick={() => onInquireTopic(getContactSubjectIndexForService(service.id))}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#526B57] hover:text-[#253B32] transition-colors cursor-pointer"
                    >
                      <span className="nav-link-underline">{copy.inquireLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                )}
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
