/**
 * @file src/layouts/Footer.tsx
 * @description Global deep forest-green Footer with brand mark, navigation links, verified contact
 * details (email, international +31 phone with icon, LinkedIn), privacy modal trigger, and language toggle.
 */

import {motion} from 'motion/react';
import {ArrowUp, ArrowUpRight, Phone} from 'lucide-react';
import {BrandMark} from '../components/BrandMark';
import {LinkedInIcon} from '../components/LinkedInIcon';
import {DraftedRule} from '../components/motion/DraftedRule';
import {ARCHITECTURAL_EASE, VIEWPORT_ONCE} from '../components/motion/tokens';
import {SITE_CONFIG} from '../config/site';
import {AppLink, type AppRoute} from '../lib/router';
import type {Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface FooterProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  onOpenPrivacy: () => void;
  copy: TranslationDictionary['footer'];
  navCopy: TranslationDictionary['nav'];
}

export function Footer({
  language,
  onLanguageChange,
  onOpenPrivacy,
  copy,
  navCopy,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const phoneHref = SITE_CONFIG.contact.phoneHref;

  return (
    <footer className="bg-[#253B32] text-[#EAEDE5]">
      <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10 pt-14 pb-10 sm:pt-18 sm:pb-12">
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.55, ease: ARCHITECTURAL_EASE}}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 pb-12"
        >
          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <AppLink
              to="/"
              className="group inline-flex items-center gap-3 text-[#FFFFFF]"
              aria-label={SITE_CONFIG.displayName}
            >
              <BrandMark variant="light" className="w-8 h-7 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <span className="flex flex-col leading-none">
                <span className="font-editorial text-[21px] font-semibold tracking-[0.06em] uppercase text-[#FFFFFF]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="mt-0.5 text-[9px] font-medium tracking-[0.16em] uppercase text-[#C5D0C0]">
                  {copy.descriptor}
                </span>
              </span>
            </AppLink>

            <p className="font-editorial italic text-[22px] text-[#C5D0C0]">
              {copy.statement}
            </p>

            <p className="text-[13px] text-[#C5D0C0]/80">
              {SITE_CONFIG.ownerName} · {SITE_CONFIG.contact.city},{' '}
              {SITE_CONFIG.contact.country[language]}
            </p>
          </div>

          {/* Navigation */}
          <div className="pt-7 border-t border-[#FFFFFF]/12 sm:pt-0 sm:border-t-0 md:col-span-3">
            <h3 className="font-sans text-[11.5px] sm:text-[12px] font-semibold tracking-[0.12em] uppercase text-[#91A58E] mb-3.5 sm:mb-4">
              {copy.navigationTitle}
            </h3>
            <ul className="grid grid-cols-2 sm:block gap-x-4 gap-y-1 sm:space-y-1.5 text-[14.5px]">
              {(
                [
                  {to: '/', label: navCopy.home},
                  {to: '/about', label: navCopy.about},
                  {to: '/services', label: navCopy.services},
                  {to: '/packages', label: navCopy.packages},
                  {to: '/contact', label: navCopy.contact},
                ] as Array<{to: AppRoute; label: string}>
              ).map((link) => (
                <li key={link.to}>
                  <AppLink
                    to={link.to}
                    className="nav-link-underline inline-flex min-h-[38px] sm:min-h-[34px] items-center text-[#EAEDE5]/88 hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact summary */}
          <div className="pt-7 border-t border-[#FFFFFF]/12 sm:pt-0 sm:border-t-0 md:col-span-4">
            <h3 className="font-sans text-[11.5px] sm:text-[12px] font-semibold tracking-[0.12em] uppercase text-[#91A58E] mb-3.5 sm:mb-4">
              {copy.contactTitle}
            </h3>
            <ul className="space-y-2.5 sm:space-y-2 text-[14.5px] text-[#EAEDE5]/88">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#FFFFFF] transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              {SITE_CONFIG.contact.phone && (
                <li>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2 hover:text-[#FFFFFF] transition-colors tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#91A58E]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.phone}</span>
                  </a>
                </li>
              )}
              {SITE_CONFIG.contact.linkedin && (
                <li className="pt-1">
                  <a
                    href={SITE_CONFIG.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={copy.linkedinAria}
                    className="group inline-flex items-center gap-2 text-[#C5D0C0] hover:text-[#FFFFFF] transition-colors"
                  >
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-[#91A58E] transition-colors group-hover:text-[#FFFFFF]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )}
              {SITE_CONFIG.contact.kvkNumber && (
                <li className="text-[13px] text-[#C5D0C0] tabular-nums pt-1">
                  KvK: {SITE_CONFIG.contact.kvkNumber}
                </li>
              )}
              {SITE_CONFIG.contact.btwNumber && (
                <li className="text-[13px] text-[#C5D0C0] tabular-nums">
                  BTW: {SITE_CONFIG.contact.btwNumber}
                </li>
              )}
            </ul>
          </div>
        </motion.div>

        <DraftedRule className="h-px w-full bg-[#FFFFFF]/16" />

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#C5D0C0]">
          <p>
            © {currentYear} {SITE_CONFIG.displayName}. {copy.rights}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#FFFFFF] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {copy.privacyLink}
            </button>

            <div className="flex items-center gap-2" role="group" aria-label={navCopy.languageLabel}>
              <button
                type="button"
                onClick={() => onLanguageChange('nl')}
                aria-pressed={language === 'nl'}
                className={`px-1 cursor-pointer transition-colors ${
                  language === 'nl'
                    ? 'text-[#FFFFFF] font-medium underline underline-offset-4'
                    : 'text-[#C5D0C0] hover:text-[#FFFFFF]'
                }`}
              >
                NL
              </button>
              <span aria-hidden="true" className="text-[#91A58E]">
                /
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`px-1 cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'text-[#FFFFFF] font-medium underline underline-offset-4'
                    : 'text-[#C5D0C0] hover:text-[#FFFFFF]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              className="group inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="nav-link-underline">{copy.backToTop}</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
