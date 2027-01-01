/**
 * @file src/pages/HomePage.tsx
 * @description Landing page (/) combining the full-bleed Hero, Intro overview, Services preview,
 * founder About preview, Packages summary, Promise statement, and next-step CTA band.
 */

import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Lightbulb,
  LineChart,
  Rocket,
  Users,
} from 'lucide-react';
import {CurtainImage} from '../components/motion/CurtainImage';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {EXTRA_SERVICES, PACKAGES} from '../config/services';
import {SITE_CONFIG} from '../config/site';
import {AppLink} from '../lib/router';
import {HeroSection} from '../sections/HeroSection';
import {IntroSection} from '../sections/IntroSection';
import {PromiseSection} from '../sections/PromiseSection';
import type {ExtraServiceItem, Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface HomePageProps {
  language: Language;
  copy: TranslationDictionary;
}

function ServicePreviewIcon({icon}: {icon: ExtraServiceItem['icon']}) {
  const cls = 'h-5 w-5 text-[#253B32] transition-transform duration-300 group-hover:scale-105';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} strokeWidth={1.55} aria-hidden="true" />;
    case 'chart':
      return <LineChart className={cls} strokeWidth={1.55} aria-hidden="true" />;
  }
}

/**
 * Homepage (/) — Full-screen Hero followed by balanced, equal-height responsive previews
 * guiding visitors cleanly to /services, /about, /packages, and /contact.
 */
export function HomePage({language, copy}: HomePageProps) {
  const defaultFeatured = PACKAGES.find((pkg) => pkg.featured)?.id ?? PACKAGES[0]?.id ?? '';
  const [mobilePackageId, setMobilePackageId] = useState<string>(defaultFeatured);
  const activeMobilePackage =
    PACKAGES.find((pkg) => pkg.id === mobilePackageId) ?? PACKAGES[0];

  return (
    <>
      <HeroSection copy={copy.hero} />

      <IntroSection copy={copy.intro} />

      {/* Key Services Overview (01–06) — Fixed uniform responsive card grid → /services */}
      <section className="bg-[#EAEDE5] border-t border-[#91A58E]/30 py-18 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12">
            <div className="max-w-2xl min-w-0">
              <motion.p
                initial={{opacity: 0, y: 8}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
                className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5"
              >
                {copy.services.eyebrow}
              </motion.p>
              <h2 className="font-editorial text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#253B32]">
                <MaskedText delay={0.05}>{copy.services.title}</MaskedText>
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#4F5954] max-w-[54ch]">
                {copy.services.intro}
              </p>
            </div>

            <AppLink
              to="/services"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#253B32] hover:text-[#526B57] transition-colors sm:whitespace-nowrap self-start lg:self-end"
            >
              <span className="nav-link-underline">{copy.homePreview.servicesCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </AppLink>
          </div>

          <DraftedRule className="h-px w-full bg-[#91A58E]/40" />

          {/* Mobile (< md): Refined numbered editorial index list */}
          <div className="md:hidden divide-y divide-[#91A58E]/30 border-b border-[#91A58E]/30">
            {EXTRA_SERVICES.map((service) => (
              <AppLink
                key={service.id}
                to="/services"
                className="group flex items-start gap-4 py-5 transition-colors active:bg-[#C5D0C0]/25"
              >
                <span className="flex h-10 w-10 mt-0.5 items-center justify-center rounded-sm bg-[#FFFFFF] border border-[#C5D0C0] shrink-0">
                  <ServicePreviewIcon icon={service.icon} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#526B57] tabular-nums">
                      {service.number}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#526B57] shrink-0 transition-transform duration-250 group-active:translate-x-0.5 group-active:-translate-y-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-editorial text-[24px] font-semibold leading-[1.15] text-[#253B32] break-words">
                    {service.title[language]}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.58] text-[#4F5954]">
                    {service.description[language]}
                  </p>
                </div>
              </AppLink>
            ))}
          </div>

          {/* Tablet & Desktop (md+): Exact approved equal-height 2 → 3 card grid */}
          <div className="hidden md:grid mt-8 sm:mt-10 grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {EXTRA_SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="flex min-w-0"
              >
                <AppLink
                  to="/services"
                  className="group relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-sm bg-[#FFFFFF] border border-[#91A58E]/32 p-6 sm:p-7 transition-all duration-300 hover:border-[#526B57]/70 hover:shadow-[0_18px_36px_-26px_rgba(37,59,50,0.30)]"
                >
                  {/* Top Olive hairline reveal on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-[#526B57] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#EAEDE5] border border-[#C5D0C0] shrink-0 transition-colors duration-300 group-hover:bg-[#C5D0C0]/55">
                        <ServicePreviewIcon icon={service.icon} />
                      </span>
                      <span className="font-sans text-[12px] font-semibold tracking-[0.1em] text-[#526B57] tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-editorial text-[23px] sm:text-[24px] font-medium leading-[1.2] text-[#253B32] group-hover:text-[#526B57] transition-colors break-words">
                      {service.title[language]}
                    </h3>

                    <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.64] text-[#4F5954]">
                      {service.description[language]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAEDE5] flex items-center justify-between gap-3 text-[13px] font-medium text-[#526B57] group-hover:text-[#253B32] transition-colors">
                    <span className="nav-link-underline">
                      {copy.homePreview.servicesCta}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                  </div>
                </AppLink>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Concise Founder Preview → /about */}
      <section className="bg-[#FFFFFF] border-t border-[#C5D0C0]/60 py-18 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14 xl:gap-16">
            <div className="lg:col-span-5 min-w-0">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -left-3 -bottom-3 right-6 top-6 rounded-sm bg-[#C5D0C0]/40 z-0"
                />
                <CurtainImage
                  src={SITE_CONFIG.assets.aboutStudio}
                  alt={copy.about.imageAlt}
                  parallax
                  parallaxDistance={14}
                  className="relative z-10 w-full rounded-sm aspect-[4/3] shadow-[0_22px_48px_-28px_rgba(37,59,50,0.28)]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 space-y-5">
              <motion.p
                initial={{opacity: 0, y: 8}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
                className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57]"
              >
                {copy.homePreview.aboutEyebrow}
              </motion.p>

              <h2 className="font-editorial text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.08] text-[#253B32]">
                <MaskedText delay={0.05}>{copy.homePreview.aboutTitle}</MaskedText>
              </h2>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#4F5954] max-w-[54ch]">
                {copy.homePreview.aboutSummary}
              </p>

              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 pt-4 pb-4 border-y border-[#C5D0C0]/70">
                {copy.about.milestones.map((item) => (
                  <div
                    key={item.period}
                    className="min-w-0 rounded-sm bg-[#EAEDE5]/55 border border-[#C5D0C0]/70 px-3.5 py-3 xl:rounded-none xl:bg-transparent xl:border-0 xl:p-0"
                  >
                    <span className="block text-[11.5px] sm:text-[12px] font-semibold text-[#526B57] tabular-nums">
                      {item.period}
                    </span>
                    <span className="block text-[13px] sm:text-[13.5px] font-semibold xl:font-medium text-[#253B32] mt-0.5 leading-snug break-words">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <AppLink
                  to="/about"
                  className="group btn-sage-slide inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 px-6 py-3 text-[14px] font-medium text-center text-[#253B32] bg-[#EAEDE5] border border-[#91A58E]/65 rounded-sm sm:whitespace-nowrap"
                >
                  <span>{copy.homePreview.aboutCta}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concise Packages Preview → /packages */}
      <section className="bg-[#EAEDE5] border-t border-[#91A58E]/30 py-18 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14">
            <div className="max-w-2xl min-w-0">
              <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5">
                {copy.homePreview.packagesEyebrow}
              </p>
              <h2 className="font-editorial text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] text-[#253B32]">
                <MaskedText delay={0.05}>{copy.homePreview.packagesTitle}</MaskedText>
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#4F5954] max-w-[56ch]">
                {copy.homePreview.packagesIntro}
              </p>
            </div>

            <AppLink
              to="/packages"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#253B32] hover:text-[#526B57] transition-colors sm:whitespace-nowrap self-start lg:self-end"
            >
              <span className="nav-link-underline">{copy.homePreview.packagesCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </AppLink>
          </div>

          {/* Mobile & Tablet (< lg): Clean interactive package switcher showing one crisp showcase card */}
          <div className="lg:hidden">
            <div
              role="tablist"
              aria-label={copy.homePreview.packagesTitle}
              className="grid grid-cols-3 gap-1.5 p-1 mb-5 rounded-sm bg-[#C5D0C0]/40 border border-[#91A58E]/35"
            >
              {PACKAGES.map((pkg) => {
                const isSelected = pkg.id === activeMobilePackage.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setMobilePackageId(pkg.id)}
                    className={`min-w-0 min-h-[44px] truncate px-2 py-2 text-[13.5px] font-semibold rounded-sm transition-all duration-250 cursor-pointer ${
                      isSelected
                        ? pkg.featured
                          ? 'bg-[#253B32] text-[#FFFFFF] shadow-sm'
                          : 'bg-[#FFFFFF] text-[#253B32] shadow-sm border border-[#91A58E]/40'
                        : 'text-[#4F5954] hover:text-[#253B32]'
                    }`}
                  >
                    {pkg.name[language]}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {(() => {
                const pkg = activeMobilePackage;
                const isFeatured = Boolean(pkg.featured);
                const previewItems = pkg.features[language].slice(0, 4);

                return (
                  <motion.article
                    key={pkg.id}
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.24, ease: ARCHITECTURAL_EASE}}
                    className={`flex flex-col justify-between rounded-sm p-6 sm:p-7 ${
                      isFeatured
                        ? 'bg-[#253B32] text-[#FFFFFF] border border-[#253B32] shadow-[0_22px_48px_-26px_rgba(37,59,50,0.45)]'
                        : 'bg-[#FFFFFF] text-[#1D2227] border border-[#91A58E]/45 shadow-[0_14px_34px_-26px_rgba(37,59,50,0.22)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span
                          className={`text-[12px] font-semibold tracking-[0.12em] tabular-nums ${
                            isFeatured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                          }`}
                        >
                          {pkg.tier}
                        </span>
                        {pkg.badge && (
                          <span
                            className={`inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-medium ${
                              isFeatured
                                ? 'bg-[#526B57] text-[#FFFFFF]'
                                : 'bg-[#EAEDE5] text-[#253B32] border border-[#C5D0C0]'
                            }`}
                          >
                            {pkg.badge[language]}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`font-editorial text-[34px] font-semibold leading-[1.04] ${
                          isFeatured ? 'text-[#FFFFFF]' : 'text-[#253B32]'
                        }`}
                      >
                        {pkg.name[language]}
                      </h3>
                      <p
                        className={`mt-1 text-[13.5px] font-medium ${
                          isFeatured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                        }`}
                      >
                        {pkg.subtitle[language]}
                      </p>
                      <p
                        className={`mt-3.5 text-[14.5px] leading-[1.62] ${
                          isFeatured ? 'text-[#EAEDE5]/92' : 'text-[#4F5954]'
                        }`}
                      >
                        {pkg.description[language]}
                      </p>

                      <ul
                        className={`mt-5 pt-4 border-t space-y-2.5 text-[14px] ${
                          isFeatured
                            ? 'border-[#FFFFFF]/18 text-[#EAEDE5]/92'
                            : 'border-[#C5D0C0]/80 text-[#1D2227]/92'
                        }`}
                      >
                        {previewItems.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className={`h-4 w-4 mt-0.5 shrink-0 ${
                                isFeatured ? 'text-[#91A58E]' : 'text-[#526B57]'
                              }`}
                              strokeWidth={1.9}
                              aria-hidden="true"
                            />
                            <span className="min-w-0 break-words">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <AppLink
                        to="/packages"
                        className={`group inline-flex w-full min-h-[48px] items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium rounded-sm ${
                          isFeatured
                            ? 'bg-[#FFFFFF] text-[#253B32] active:bg-[#EAEDE5]'
                            : 'bg-[#253B32] text-[#FFFFFF] active:bg-[#526B57]'
                        }`}
                      >
                        <span>{copy.homePreview.packagesCta}</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                      </AppLink>
                    </div>
                  </motion.article>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Desktop (lg+): Exact approved 3 side-by-side package cards */}
          <div className="hidden lg:grid grid-cols-3 gap-5 xl:gap-8 items-stretch">
            {PACKAGES.map((pkg, index) => {
              const isFeatured = Boolean(pkg.featured);
              const previewItems = pkg.features[language].slice(0, 3);

              return (
                <motion.article
                  key={pkg.id}
                  initial={{opacity: 0, y: 18}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className={`flex h-full min-w-0 flex-col justify-between rounded-sm p-6 sm:p-8 ${
                    isFeatured
                      ? 'bg-[#253B32] text-[#FFFFFF] border border-[#253B32] shadow-[0_24px_54px_-26px_rgba(37,59,50,0.45)]'
                      : 'bg-[#FFFFFF] text-[#1D2227] border border-[#91A58E]/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <span
                        className={`text-[12px] font-semibold tracking-[0.12em] tabular-nums ${
                          isFeatured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                        }`}
                      >
                        {pkg.tier}
                      </span>
                      {pkg.badge && (
                        <span
                          className={`inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-medium ${
                            isFeatured
                              ? 'bg-[#526B57] text-[#FFFFFF]'
                              : 'bg-[#EAEDE5] text-[#253B32] border border-[#C5D0C0]'
                          }`}
                        >
                          {pkg.badge[language]}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-editorial text-[32px] sm:text-[34px] font-medium leading-[1.06] ${
                        isFeatured ? 'text-[#FFFFFF]' : 'text-[#253B32]'
                      }`}
                    >
                      {pkg.name[language]}
                    </h3>
                    <p
                      className={`mt-1 text-[13.5px] font-medium ${
                        isFeatured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                      }`}
                    >
                      {pkg.subtitle[language]}
                    </p>
                    <p
                      className={`mt-4 text-[14.5px] leading-[1.65] ${
                        isFeatured ? 'text-[#EAEDE5]/90' : 'text-[#4F5954]'
                      }`}
                    >
                      {pkg.description[language]}
                    </p>

                    <ul
                      className={`mt-5 pt-5 border-t space-y-2 text-[13.5px] ${
                        isFeatured
                          ? 'border-[#FFFFFF]/18 text-[#EAEDE5]/90'
                          : 'border-[#C5D0C0]/80 text-[#1D2227]/90'
                      }`}
                    >
                      {previewItems.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check
                            className={`h-4 w-4 mt-0.5 shrink-0 ${
                              isFeatured ? 'text-[#91A58E]' : 'text-[#526B57]'
                            }`}
                            strokeWidth={1.85}
                            aria-hidden="true"
                          />
                          <span className="min-w-0 break-words">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center gap-3">
                    <AppLink
                      to="/packages"
                      className={`group inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 text-[13.5px] font-medium rounded-sm ${
                        isFeatured
                          ? 'bg-[#FFFFFF] text-[#253B32] hover:bg-[#EAEDE5] hover:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.4)] transition-all duration-250'
                          : 'btn-outline-fill bg-transparent border border-[#526B57]/70 text-[#253B32]'
                      }`}
                    >
                      <span>{copy.homePreview.packagesCta}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-1"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </AppLink>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <PromiseSection promiseCopy={copy.promise} ctaCopy={copy.ctaBand} />
    </>
  );
}
