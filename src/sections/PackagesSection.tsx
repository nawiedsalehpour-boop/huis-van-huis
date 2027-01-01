/**
 * @file src/sections/PackagesSection.tsx
 * @description Interactive display of Basis, Compleet, and Premium packages with expandable scope lists.
 */

import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Check} from 'lucide-react';
import {DraftedRule} from '../components/motion/DraftedRule';
import {MaskedText} from '../components/motion/MaskedText';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {PACKAGES} from '../config/services';
import {AppLink} from '../lib/router';
import type {Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface PackagesSectionProps {
  language: Language;
  copy: TranslationDictionary['packages'];
  mobileUi?: TranslationDictionary['mobileUi'];
  onSelectPackage: (subjectIndex: number) => void;
  hideHeader?: boolean;
}

/**
 * Commercial Packages section: Basis, Compleet (highlighted as "Populaire keuze"), and Premium.
 * Strictly zero invented prices, discounts, or unverified guarantees.
 */
export function PackagesSection({
  language,
  copy,
  onSelectPackage,
  hideHeader = false,
}: PackagesSectionProps) {
  const defaultFeaturedId =
    PACKAGES.find((pkg) => pkg.featured)?.id ?? PACKAGES[0]?.id ?? '';
  const [activeMobileId, setActiveMobileId] = useState<string>(defaultFeaturedId);
  const activeMobilePackage =
    PACKAGES.find((pkg) => pkg.id === activeMobileId) ?? PACKAGES[0];

  return (
    <section
      id="packages"
      className={`bg-[#EAEDE5] scroll-mt-20 ${
        hideHeader
          ? 'py-14 sm:py-20 lg:py-24'
          : 'py-20 sm:py-26 lg:py-32 border-t border-[#91A58E]/30'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
        {!hideHeader && (
          <div className="max-w-3xl pb-12 sm:pb-16">
            <motion.p
              initial={{opacity: 0, y: 8}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.45, ease: ARCHITECTURAL_EASE}}
              className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3.5"
            >
              {copy.eyebrow}
            </motion.p>

            <h2 className="font-editorial text-[clamp(2.15rem,4.2vw,3.4rem)] font-medium leading-[1.08] text-[#253B32]">
              <MaskedText delay={0.05}>{copy.title}</MaskedText>
            </h2>

            <motion.p
              initial={{opacity: 0, y: 10}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, delay: 0.14, ease: ARCHITECTURAL_EASE}}
              className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.7] text-[#4F5954] max-w-[58ch]"
            >
              {copy.intro}
            </motion.p>
          </div>
        )}

        {/* Mobile & Tablet (< lg): Clean interactive tab switcher matching the Home page showcase */}
        <div className="lg:hidden">
          <div
            role="tablist"
            aria-label={copy.title}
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
                  aria-controls={`pkg-panel-${pkg.id}`}
                  onClick={() => setActiveMobileId(pkg.id)}
                  className={`min-h-[44px] min-w-0 px-2 py-2 text-[13px] sm:text-[13.5px] font-semibold rounded-sm truncate transition-all duration-250 cursor-pointer ${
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
              const allFeatures = pkg.features[language];

              return (
                <motion.article
                  id={`pkg-panel-${pkg.id}`}
                  key={pkg.id}
                  role="tabpanel"
                  aria-label={pkg.name[language]}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.24, ease: ARCHITECTURAL_EASE}}
                  className={`flex flex-col justify-between rounded-sm p-5 min-[375px]:p-6 sm:p-7 ${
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
                      className={`font-editorial text-[32px] sm:text-[36px] font-semibold leading-[1.04] break-words ${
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
                      className={`mt-4 text-[14.5px] sm:text-[15px] font-medium leading-[1.58] ${
                        isFeatured ? 'text-[#FFFFFF]' : 'text-[#1D2227]'
                      }`}
                    >
                      {pkg.description[language]}
                    </p>
                    <p
                      className={`mt-2 text-[13.5px] leading-[1.6] ${
                        isFeatured ? 'text-[#EAEDE5]/84' : 'text-[#4F5954]'
                      }`}
                    >
                      {pkg.additionalDescription[language]}
                    </p>

                    <div
                      className={`mt-5 pt-4 border-t ${
                        isFeatured ? 'border-[#FFFFFF]/18' : 'border-[#C5D0C0]/80'
                      }`}
                    >
                      {pkg.inheritsLabel && (
                        <p
                          className={`mb-3 text-[12.5px] font-semibold tracking-[0.02em] ${
                            isFeatured ? 'text-[#C5D0C0]' : 'text-[#253B32]'
                          }`}
                        >
                          {pkg.inheritsLabel[language]}
                        </p>
                      )}

                      <ul
                        className={`space-y-2.5 text-[13.5px] sm:text-[14px] leading-[1.5] ${
                          isFeatured ? 'text-[#EAEDE5]/92' : 'text-[#1D2227]/92'
                        }`}
                      >
                        {allFeatures.map((feature) => (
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
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.contactSubjectIndex)}
                      className={`group inline-flex w-full min-h-[48px] items-center justify-center gap-2 px-5 py-3 text-[14px] font-semibold rounded-sm cursor-pointer transition-colors ${
                        isFeatured
                          ? 'bg-[#FFFFFF] text-[#253B32] active:bg-[#EAEDE5]'
                          : 'bg-[#253B32] text-[#FFFFFF] active:bg-[#526B57]'
                      }`}
                    >
                      <span>{pkg.ctaLabel[language]}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })()}
          </AnimatePresence>
        </div>

        {/* Desktop (lg+): Exact approved 3 side-by-side package cards */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
          {PACKAGES.map((pkg, index) => {
            const isFeatured = Boolean(pkg.featured);
            const allFeatures = pkg.features[language];

            return (
              <motion.article
                id={`pkg-${pkg.id}`}
                key={pkg.id}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: ARCHITECTURAL_EASE,
                }}
                className={`scroll-mt-24 group relative min-w-0 h-full flex flex-col justify-between rounded-sm p-6 sm:p-8 lg:p-7 xl:p-9 transition-all duration-350 ${
                  isFeatured
                    ? 'bg-[#253B32] text-[#FFFFFF] border border-[#253B32] shadow-[0_28px_60px_-28px_rgba(37,59,50,0.48)] lg:-translate-y-2'
                    : 'bg-[#FFFFFF] text-[#1D2227] border border-[#91A58E]/40 hover:border-[#526B57]/70 hover:shadow-[0_20px_44px_-30px_rgba(37,59,50,0.28)]'
                }`}
              >
                <div className="min-w-0">
                  {/* Top row: Tier number + official badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-6">
                    <span
                      className={`text-[12px] font-semibold tracking-[0.12em] tabular-nums ${
                        isFeatured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                      }`}
                    >
                      {pkg.tier}
                    </span>

                    {pkg.badge && (
                      <span
                        className={`inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-medium tracking-[0.03em] ${
                          isFeatured
                            ? 'bg-[#526B57] text-[#FFFFFF]'
                            : 'bg-[#EAEDE5] text-[#253B32] border border-[#C5D0C0]'
                        }`}
                      >
                        {pkg.badge[language]}
                      </span>
                    )}
                  </div>

                  {/* Package Name & Subtitle */}
                  <h3
                    className={`font-editorial text-[32px] sm:text-[36px] xl:text-[38px] font-medium leading-[1.06] break-words ${
                      isFeatured ? 'text-[#FFFFFF]' : 'text-[#253B32]'
                    }`}
                  >
                    {pkg.name[language]}
                  </h3>
                  <p
                    className={`mt-1.5 text-[13.5px] font-medium tracking-[0.02em] ${
                      isFeatured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                    }`}
                  >
                    {pkg.subtitle[language]}
                  </p>

                  <DraftedRule
                    delay={0.08}
                    className={`my-6 h-px w-full ${
                      isFeatured ? 'bg-[#FFFFFF]/18' : 'bg-[#C5D0C0]'
                    }`}
                  />

                  {/* Descriptions */}
                  <p
                    className={`text-[15px] font-medium leading-[1.6] ${
                      isFeatured ? 'text-[#FFFFFF]' : 'text-[#1D2227]'
                    }`}
                  >
                    {pkg.description[language]}
                  </p>
                  <p
                    className={`mt-2.5 text-[13.5px] leading-[1.65] ${
                      isFeatured ? 'text-[#EAEDE5]/80' : 'text-[#4F5954]'
                    }`}
                  >
                    {pkg.additionalDescription[language]}
                  </p>

                  {/* Inheritance line */}
                  {pkg.inheritsLabel && (
                    <p
                      className={`mt-6 text-[12.5px] font-semibold tracking-[0.02em] ${
                        isFeatured ? 'text-[#C5D0C0]' : 'text-[#253B32]'
                      }`}
                    >
                      {pkg.inheritsLabel[language]}
                    </p>
                  )}

                  {/* Included services list */}
                  <ul
                    className={`mt-4 space-y-2.5 text-[13.5px] leading-[1.52] ${
                      isFeatured ? 'text-[#EAEDE5]/92' : 'text-[#1D2227]/90'
                    }`}
                  >
                    {allFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`h-4 w-4 mt-0.5 shrink-0 ${
                            isFeatured ? 'text-[#91A58E]' : 'text-[#526B57]'
                          }`}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Package Inquiry CTA */}
                <div
                  className={`mt-8 pt-6 border-t ${
                    isFeatured ? 'border-[#FFFFFF]/18' : 'border-[#C5D0C0]/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.contactSubjectIndex)}
                    className={`group inline-flex w-full min-h-[48px] items-center justify-center gap-2.5 px-6 py-3 text-[13.5px] font-medium rounded-sm cursor-pointer ${
                      isFeatured
                        ? 'bg-[#FFFFFF] text-[#253B32] hover:bg-[#EAEDE5] hover:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.42)] transition-all duration-250'
                        : 'btn-outline-fill bg-transparent border border-[#526B57]/75 text-[#253B32]'
                    }`}
                  >
                    <span>{pkg.ctaLabel[language]}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Honest transparent pricing note */}
        <motion.div
          initial={{opacity: 0, y: 10}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.48, delay: 0.14, ease: ARCHITECTURAL_EASE}}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px] text-[#4F5954] border-t border-[#91A58E]/35 pt-6"
        >
          <p>{copy.priceNote}</p>
          <AppLink
            to="/contact"
            className="text-[#253B32] font-medium underline underline-offset-4 hover:text-[#526B57] transition-colors sm:whitespace-nowrap self-start sm:self-auto"
          >
            {copy.compareNote}
          </AppLink>
        </motion.div>
      </div>
    </section>
  );
}
