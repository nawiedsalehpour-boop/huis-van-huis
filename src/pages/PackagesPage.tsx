/**
 * @file src/pages/PackagesPage.tsx
 * @description Packages page (/packages) showcasing Basis, Compleet, and Premium plans alongside
 * a calm, grouped editorial comparison ledger tailored cleanly for mobile, tablet, and desktop.
 */

import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Check, Minus} from 'lucide-react';
import {PageHeader} from '../components/PageHeader';
import {ARCHITECTURAL_EASE} from '../components/motion/tokens';
import {PACKAGES} from '../config/services';
import {SITE_CONFIG} from '../config/site';
import {AppLink, useRouter} from '../lib/router';
import {PackagesSection} from '../sections/PackagesSection';
import type {Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface PackagesPageProps {
  language: Language;
  copy: TranslationDictionary;
}

type TierKey = 'basis' | 'compleet' | 'premium';

/**
 * Dedicated Packages Page (/packages) — Full details for Basis, Compleet & Premium
 * plus a refined, grouped comparison ledger built strictly from client-approved scope.
 */
export function PackagesPage({language, copy}: PackagesPageProps) {
  const {navigate} = useRouter();
  const [activeTier, setActiveTier] = useState<TierKey>('compleet');

  const handleSelectPackage = (subjectIndex: number) => {
    navigate('/contact', {state: {preselectedSubjectIndex: subjectIndex, token: Date.now()}});
  };

  const rows = copy.packageCompare.rows;
  const totalCount = rows.length;

  const tiers: Array<{
    key: TierKey;
    tierNumber: string;
    name: string;
    count: number;
    featured: boolean;
    ctaLabel: string;
    subjectIndex: number;
  }> = [
    {
      key: 'basis',
      tierNumber: PACKAGES[0].tier,
      name: PACKAGES[0].name[language],
      count: rows.filter((r) => r.basis).length,
      featured: false,
      ctaLabel: PACKAGES[0].ctaLabel[language],
      subjectIndex: PACKAGES[0].contactSubjectIndex,
    },
    {
      key: 'compleet',
      tierNumber: PACKAGES[1].tier,
      name: PACKAGES[1].name[language],
      count: rows.filter((r) => r.compleet).length,
      featured: true,
      ctaLabel: PACKAGES[1].ctaLabel[language],
      subjectIndex: PACKAGES[1].contactSubjectIndex,
    },
    {
      key: 'premium',
      tierNumber: PACKAGES[2].tier,
      name: PACKAGES[2].name[language],
      count: rows.filter((r) => r.premium).length,
      featured: false,
      ctaLabel: PACKAGES[2].ctaLabel[language],
      subjectIndex: PACKAGES[2].contactSubjectIndex,
    },
  ];

  // Partition rows into their natural cumulative stages directly from the data
  const groups = [
    {
      id: 'basis',
      number: '01',
      label: 'Basis',
      rows: rows.filter((r) => r.basis),
    },
    {
      id: 'compleet',
      number: '02',
      label: language === 'nl' ? 'Extra in Compleet' : 'Added in Compleet',
      rows: rows.filter((r) => !r.basis && r.compleet),
    },
    {
      id: 'premium',
      number: '03',
      label: language === 'nl' ? 'Extra in Premium' : 'Added in Premium',
      rows: rows.filter((r) => !r.compleet && r.premium),
    },
  ].filter((group) => group.rows.length > 0);

  const selectedTier = tiers.find((t) => t.key === activeTier) ?? tiers[1];

  const renderAvailabilityIcon = (included: boolean, emphasis = false) =>
    included ? (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
          emphasis
            ? 'bg-[#253B32] text-[#FFFFFF]'
            : 'bg-[#C5D0C0]/60 text-[#253B32]'
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2.3} aria-hidden="true" />
        <span className="sr-only">{copy.packageCompare.includedLabel}</span>
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center text-[#91A58E]/75">
        <Minus className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        <span className="sr-only">{copy.packageCompare.notIncludedLabel}</span>
      </span>
    );

  return (
    <>
      <PageHeader
        eyebrow={copy.pageHeaders.packages.eyebrow}
        title={copy.pageHeaders.packages.title}
        description={copy.pageHeaders.packages.description}
        imageSrc={SITE_CONFIG.assets.packagesHero}
        imageSrcSm={SITE_CONFIG.assets.packagesHeroSm}
        imageAlt={copy.pageHeaders.packages.imageAlt}
        desktopWidth={1376}
        desktopHeight={768}
        mobileWidth={896}
        mobileHeight={1200}
        mobileImagePosition="object-[54%_48%] sm:object-[52%_46%]"
        imagePosition="lg:object-[68%_50%] xl:object-center"
        tone="light"
        accentTone="sage"
        scrollLabel={copy.pageHeaders.packages.scrollLabel}
      />

      <PackagesSection
        language={language}
        copy={copy.packages}
        mobileUi={copy.mobileUi}
        onSelectPackage={handleSelectPackage}
        hideHeader
      />

      {/* Refined editorial comparison ledger — calm grouped view on mobile, framed matrix on md+ */}
      <section className="bg-[#FFFFFF] border-t border-[#C5D0C0]/70 py-16 sm:py-22 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
          {/* Header + quiet unboxed legend */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-3">
                {copy.packageCompare.eyebrow}
              </p>
              <h2 className="font-editorial text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-[#253B32]">
                {copy.packageCompare.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4F5954]">
                {copy.packageCompare.subtitle}
              </p>
            </div>

            <div className="hidden md:flex items-center gap-5 text-[12.5px] text-[#4F5954] shrink-0 pb-1">
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C5D0C0]/65 text-[#253B32]">
                  <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span>{copy.packageCompare.includedLabel}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center text-[#91A58E]">
                  <Minus className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>{copy.packageCompare.notIncludedLabel}</span>
              </span>
            </div>
          </div>

          {/* Mobile (< md): Clean interactive tier ledger — zero nested boxes, zero repeated tier labels */}
          <div className="md:hidden">
            {/* Segmented tier selector with quiet numeric counts */}
            <div
              role="tablist"
              aria-label={copy.packageCompare.title}
              className="grid grid-cols-3 gap-1 p-1 rounded-sm bg-[#EAEDE5] border border-[#C5D0C0]/80"
            >
              {tiers.map((tier) => {
                const isSelected = tier.key === activeTier;
                return (
                  <button
                    key={tier.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTier(tier.key)}
                    className={`min-w-0 min-h-[50px] px-2 py-2 rounded-sm transition-all duration-200 cursor-pointer flex flex-col items-center justify-center ${
                      isSelected
                        ? tier.featured
                          ? 'bg-[#253B32] text-[#FFFFFF] shadow-sm'
                          : 'bg-[#FFFFFF] text-[#253B32] shadow-sm border border-[#91A58E]/35'
                        : 'text-[#4F5954] hover:text-[#253B32]'
                    }`}
                  >
                    <span className="block text-[13.5px] font-semibold leading-tight truncate max-w-full">
                      {tier.name}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] font-medium tabular-nums leading-none ${
                        isSelected
                          ? tier.featured
                            ? 'text-[#C5D0C0]'
                            : 'text-[#526B57]'
                          : 'text-[#526B57]/80'
                      }`}
                    >
                      {tier.count}/{totalCount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Single calm hairline-ruled ledger grouped by package progression */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedTier.key}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -4}}
                transition={{duration: 0.2, ease: ARCHITECTURAL_EASE}}
                className="mt-6 border-y border-[#253B32]/20 divide-y divide-[#C5D0C0]/70"
              >
                {groups.map((group) => (
                  <div key={group.id} className="py-5 first:pt-4 last:pb-4">
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="text-[11.5px] font-semibold tracking-[0.11em] uppercase text-[#526B57]">
                        {group.number} · {group.label}
                      </h3>
                      <span className="text-[11.5px] font-medium text-[#4F5954] tabular-nums shrink-0">
                        {group.rows.filter((r) => r[selectedTier.key]).length}/{group.rows.length}
                      </span>
                    </div>

                    <ul className="divide-y divide-[#EAEDE5]">
                      {group.rows.map((row) => {
                        const included = row[selectedTier.key];
                        return (
                          <li
                            key={row.label}
                            className="flex items-center justify-between gap-4 py-3"
                          >
                            <span
                              className={`min-w-0 flex-1 text-[14.5px] leading-[1.45] break-words transition-colors ${
                                included
                                  ? 'text-[#1D2227] font-medium'
                                  : 'text-[#4F5954]/55 font-normal'
                              }`}
                            >
                              {row.label}
                            </span>
                            <span className="shrink-0">
                              {renderAvailabilityIcon(included, selectedTier.featured && included)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Clear single mobile conversion button synced to the active tier */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => handleSelectPackage(selectedTier.subjectIndex)}
                className="group inline-flex w-full min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#253B32] px-6 py-3.5 text-[14px] font-medium text-[#FFFFFF] active:bg-[#526B57] transition-colors cursor-pointer"
              >
                <span>{selectedTier.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Tablet & Desktop (md+): Framed editorial comparison matrix with grouped tiers & footer CTAs */}
          <div className="hidden md:block rounded-sm border border-[#C5D0C0]/80 bg-[#FFFFFF] overflow-hidden shadow-[0_18px_44px_-34px_rgba(37,59,50,0.22)]">
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[46%] lg:w-[49%]" />
                <col className="w-[18%] lg:w-[17%]" />
                <col className="w-[18%] lg:w-[17%]" />
                <col className="w-[18%] lg:w-[17%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-[#C5D0C0]">
                  <th
                    scope="col"
                    className="align-bottom py-6 pl-7 pr-6 lg:pl-8 text-[12px] font-semibold tracking-[0.1em] uppercase text-[#526B57]"
                  >
                    {copy.packageCompare.capabilityHeader}
                  </th>
                  {tiers.map((tier) => (
                    <th
                      key={tier.key}
                      scope="col"
                      className={`py-6 px-4 text-center align-bottom ${
                        tier.featured
                          ? 'bg-[#253B32] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#253B32]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-semibold tracking-[0.12em] tabular-nums mb-1 ${
                          tier.featured ? 'text-[#C5D0C0]' : 'text-[#526B57]'
                        }`}
                      >
                        {tier.tierNumber}
                      </span>
                      <span className="block font-editorial text-[26px] lg:text-[28px] font-medium leading-none">
                        {tier.name}
                      </span>
                      <span
                        className={`mt-2 block text-[11.5px] font-medium tabular-nums ${
                          tier.featured ? 'text-[#C5D0C0]' : 'text-[#4F5954]'
                        }`}
                      >
                        {tier.count}/{totalCount}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              {groups.map((group) => (
                <tbody key={group.id}>
                  <tr className="bg-[#F6F7F4] border-y border-[#C5D0C0]/60">
                    <th
                      scope="colgroup"
                      className="py-2.5 pl-7 pr-6 lg:pl-8 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#526B57]"
                    >
                      {group.number} · {group.label}
                    </th>
                    <td className="py-2.5 bg-[#F6F7F4]" />
                    <td className="py-2.5 bg-[#E3E8DE]/75" />
                    <td className="py-2.5 bg-[#F6F7F4]" />
                  </tr>
                  {group.rows.map((row) => (
                    <tr
                      key={row.label}
                      className="group border-b border-[#EAEDE5] last:border-b-0 transition-colors hover:bg-[#F9FAF7]"
                    >
                      <th
                        scope="row"
                        className="py-4 pl-7 pr-6 lg:pl-8 text-[14px] lg:text-[14.5px] font-normal leading-[1.45] text-[#1D2227] break-words"
                      >
                        {row.label}
                      </th>
                      <td className="py-4 px-4 text-center">
                        {renderAvailabilityIcon(row.basis)}
                      </td>
                      <td className="py-4 px-4 text-center bg-[#EAEDE5]/55 group-hover:bg-[#E1E7DC]/75 transition-colors">
                        {renderAvailabilityIcon(row.compleet, row.compleet)}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {renderAvailabilityIcon(row.premium)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}

              <tfoot>
                <tr className="border-t border-[#C5D0C0] bg-[#FAFBF8]">
                  <td className="py-5 pl-7 pr-6 lg:pl-8 text-[13px] text-[#4F5954]">
                    <AppLink
                      to="/contact"
                      className="text-[#253B32] underline decoration-[#91A58E] underline-offset-4 hover:text-[#526B57] transition-colors"
                    >
                      {copy.packages.compareNote}
                    </AppLink>
                  </td>
                  {tiers.map((tier) => (
                    <td
                      key={tier.key}
                      className={`py-5 px-3 lg:px-4 text-center ${
                        tier.featured ? 'bg-[#EAEDE5]/75' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectPackage(tier.subjectIndex)}
                        className={`group inline-flex w-full min-h-[42px] items-center justify-center gap-1.5 rounded-sm px-3 py-2 text-[12.5px] lg:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          tier.featured
                            ? 'bg-[#253B32] text-[#FFFFFF] hover:bg-[#526B57]'
                            : 'border border-[#526B57]/55 bg-[#FFFFFF] text-[#253B32] hover:bg-[#EAEDE5]'
                        }`}
                      >
                        <span className="truncate">{tier.name}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
