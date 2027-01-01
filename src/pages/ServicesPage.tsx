/**
 * @file src/pages/ServicesPage.tsx
 * @description Services page (/services) presenting the four core accounting categories (accordion on
 * mobile, grid on desktop), six additional advisory services, and Promise callout.
 */

import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  FileSpreadsheet,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import {PageHeader} from '../components/PageHeader';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {CORE_SERVICE_CATEGORIES} from '../config/services';
import {SITE_CONFIG} from '../config/site';
import {AppLink, useRouter} from '../lib/router';
import {ServicesSection} from '../sections/ServicesSection';
import type {CoreServiceCategory, Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface ServicesPageProps {
  language: Language;
  copy: TranslationDictionary;
}

function CoreCategoryIcon({icon}: {icon: CoreServiceCategory['icon']}) {
  const cls = 'h-5 w-5 text-[#253B32]';
  switch (icon) {
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'tax':
      return <ReceiptText className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'file':
      return <FileSpreadsheet className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.55} aria-hidden="true" />;
  }
}

/**
 * Dedicated Services Page (/services):
 * 1. Four core accounting categories (Bookkeeping, Tax, Year-End Accounting, Financial Control)
 * 2. Six additional business-support services ("Meer dan alleen boekhouding")
 */
export function ServicesPage({language, copy}: ServicesPageProps) {
  const {navigate} = useRouter();
  const [openCategoryId, setOpenCategoryId] = useState<string>(
    CORE_SERVICE_CATEGORIES[0]?.id ?? '',
  );

  const handleInquireTopic = (subjectIndex: number) => {
    navigate('/contact', {state: {preselectedSubjectIndex: subjectIndex, token: Date.now()}});
  };

  return (
    <>
      <PageHeader
        eyebrow={copy.pageHeaders.services.eyebrow}
        title={copy.pageHeaders.services.title}
        description={copy.pageHeaders.services.description}
        imageSrc={SITE_CONFIG.assets.servicesHero}
        imageSrcSm={SITE_CONFIG.assets.servicesHeroSm}
        imageAlt={copy.pageHeaders.services.imageAlt}
        desktopWidth={1376}
        desktopHeight={768}
        mobileWidth={896}
        mobileHeight={1200}
        mobileImagePosition="object-[56%_48%] sm:object-[54%_46%]"
        imagePosition="lg:object-[62%_50%] xl:object-center"
        tone="light"
        scrollLabel={copy.pageHeaders.services.scrollLabel}
      />

      {/* 4 Core Accounting Service Categories */}
      <section className="bg-[#FFFFFF] py-16 sm:py-22 lg:py-26">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          <div className="max-w-3xl pb-10 sm:pb-14">
            <motion.p
              initial={{opacity: 0, y: 8}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
              className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5"
            >
              {copy.services.coreEyebrow}
            </motion.p>
            <h2 className="font-editorial text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.08] text-[#253B32]">
              <MaskedText delay={0.04}>{copy.services.coreTitle}</MaskedText>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4F5954] max-w-[58ch]">
              {copy.services.coreIntro}
            </p>
          </div>

          <DraftedRule className="h-px w-full bg-[#C5D0C0]" />

          {/* Mobile (< md): Calm interactive accordion so core services scan effortlessly */}
          <div className="mt-8 md:hidden divide-y divide-[#C5D0C0] border-b border-[#C5D0C0]">
            {CORE_SERVICE_CATEGORIES.map((category) => {
              const isOpen = openCategoryId === category.id;
              const panelId = `core-cat-panel-${category.id}`;

              return (
                <article key={category.id} className="min-w-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenCategoryId(isOpen ? '' : category.id)}
                    className="flex w-full min-h-[76px] items-center justify-between gap-3.5 py-5 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          isOpen
                            ? 'bg-[#253B32] border-[#253B32] text-[#FFFFFF]'
                            : 'bg-[#EAEDE5] border-[#C5D0C0] text-[#253B32]'
                        }`}
                      >
                        <span className={isOpen ? '[&_svg]:text-[#FFFFFF]' : ''}>
                          <CoreCategoryIcon icon={category.icon} />
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block font-sans text-[10.5px] font-semibold tracking-[0.12em] text-[#526B57] tabular-nums">
                          {category.number}
                        </span>
                        <h3 className="font-editorial text-[24px] font-semibold leading-[1.12] text-[#253B32] break-words">
                          {category.title[language]}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#526B57] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#253B32]' : ''
                      }`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{height: 0, opacity: 0}}
                        animate={{height: 'auto', opacity: 1}}
                        exit={{height: 0, opacity: 0}}
                        transition={{duration: 0.28, ease: ARCHITECTURAL_EASE}}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-1 sm:pl-[54px] pr-0 sm:pr-1">
                          <p className="text-[14.5px] leading-[1.64] text-[#4F5954]">
                            {category.description[language]}
                          </p>
                          <ul className="mt-4 pt-4 border-t border-[#C5D0C0]/80 space-y-2.5 text-[14px] leading-[1.52] text-[#1D2227]/92">
                            {category.items[language].map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <Check
                                  className="h-4 w-4 mt-0.5 text-[#526B57] shrink-0"
                                  strokeWidth={1.9}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => handleInquireTopic(category.contactSubjectIndex)}
                            className="mt-5 inline-flex min-h-[42px] items-center gap-1.5 text-[13.5px] font-semibold text-[#253B32] hover:text-[#526B57] transition-colors cursor-pointer"
                          >
                            <span className="nav-link-underline">{copy.services.inquireLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>

          {/* Tablet & Desktop (md+): Exact approved always-expanded 2-column grid */}
          <div className="hidden md:grid mt-10 sm:mt-12 grid-cols-2 gap-6 lg:gap-8">
            {CORE_SERVICE_CATEGORIES.map((category, index) => (
              <motion.article
                key={category.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.08,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="group min-w-0 h-full flex flex-col justify-between rounded-sm bg-[#EAEDE5]/65 border border-[#C5D0C0] p-6 sm:p-8 lg:p-9 transition-all duration-300 hover:bg-[#EAEDE5] hover:border-[#526B57]/60"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#FFFFFF] border border-[#C5D0C0]">
                      <CoreCategoryIcon icon={category.icon} />
                    </div>
                    <span className="font-sans text-[12px] font-semibold tracking-[0.1em] text-[#526B57] tabular-nums">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[25px] sm:text-[28px] font-medium leading-[1.16] text-[#253B32] break-words">
                    {category.title[language]}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#4F5954]">
                    {category.description[language]}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#91A58E]/30 space-y-2.5 text-[14px] leading-[1.55] text-[#1D2227]/90">
                    {category.items[language].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 mt-0.5 text-[#526B57] shrink-0"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4">
                  <button
                    type="button"
                    onClick={() => handleInquireTopic(category.contactSubjectIndex)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#253B32] hover:text-[#526B57] transition-colors cursor-pointer"
                  >
                    <span className="nav-link-underline">{copy.services.inquireLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Additional Business-Support Services */}
      <ServicesSection
        language={language}
        copy={copy.services}
        onInquireTopic={handleInquireTopic}
      />

      {/* Deep Forest Green Promise / Approach accent */}
      <section className="bg-[#253B32] text-[#FFFFFF] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#C5D0C0]">
              {copy.promise.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-[#FFFFFF]">
              {copy.promise.statement}
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#EAEDE5]/85">
              {copy.promise.paragraph1} {copy.promise.paragraph2}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <AppLink
              to="/packages"
              className="group btn-elevate inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center gap-2.5 px-7 py-3 text-[14px] font-medium bg-[#FFFFFF] text-[#253B32] hover:bg-[#EAEDE5] rounded-sm sm:whitespace-nowrap text-center"
            >
              <span>{copy.services.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-250 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </AppLink>
            <AppLink
              to="/contact"
              className="inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center px-6 py-3 text-[14px] font-medium text-[#FFFFFF] border border-[#91A58E]/60 rounded-sm hover:bg-[#526B57] hover:border-[#526B57] transition-colors sm:whitespace-nowrap text-center"
            >
              {copy.nav.cta}
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
