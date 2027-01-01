/**
 * @file src/layouts/Header.tsx
 * @description Fixed responsive Header featuring a two-state floating mobile bar, animated BrandMark,
 * primary navigation, NL/EN switcher, desktop CTA, and slide-in mobile navigation drawer.
 */

import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useScroll, useSpring} from 'motion/react';
import {ArrowUpRight, Phone} from 'lucide-react';
import {BrandMark} from '../components/BrandMark';
import {DraftedRule} from '../components/motion/DraftedRule';
import {ARCHITECTURAL_EASE, CURTAIN_EASE, LEDGER_SPRING} from '../components/motion/tokens';
import {SITE_CONFIG} from '../config/site';
import {AppLink, useRouter, type AppRoute} from '../lib/router';
import type {Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  copy: TranslationDictionary['nav'];
}

/**
 * Smart Fixed Header:
 * - Mobile (< 1024px) State A (scrollY <= 28): Transparent outer bar revealing the full-bleed
 *   Hero photograph; logo and hamburger button rest inside matching floating Warm Cream
 *   translucent surfaces (~88% opacity, soft blur, hairline border, subtle shadow).
 * - Mobile (< 1024px) State B (scrollY > 28): Unified full-width Warm Cream bar; floating
 *   logo surface seamlessly dissolves in place with zero shift or flicker.
 * - Desktop (>= 1024px): Unchanged transparent-to-cream header.
 */
export function Header({language, onLanguageChange, copy}: HeaderProps) {
  const {route} = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > 28 : false,
  );
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const next = window.scrollY > 28;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Re-evaluate header transparency whenever route changes
  useEffect(() => {
    setIsScrolled(window.scrollY > 28);
    setMobileOpen(false);
    setHoveredNav(null);
  }, [route]);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const navItems: Array<{to: AppRoute; label: string}> = [
    {to: '/', label: copy.home},
    {to: '/about', label: copy.about},
    {to: '/services', label: copy.services},
    {to: '/packages', label: copy.packages},
    {to: '/contact', label: copy.contact},
  ];

  const isHomeTop = route === '/' && !isScrolled;

  return (
    <>
      <header
        data-scrolled={isScrolled ? 'true' : 'false'}
        className={`fixed top-0 left-0 right-0 z-40 w-full pt-[env(safe-area-inset-top)] lg:pt-0 transition-[background-color,border-color,box-shadow,backdrop-filter,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'bg-[#EAEDE5]/95 backdrop-blur-md border-b border-[#91A58E]/35 shadow-[0_10px_32px_-22px_rgba(37,59,50,0.22)]'
            : 'bg-transparent border-b border-transparent shadow-none lg:px-6 xl:px-8 lg:pt-3.5'
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#253B32] focus:text-[#FFFFFF] focus:px-4 focus:py-2 focus:text-sm focus:rounded-sm"
        >
          {copy.skipToContent}
        </a>

        <div
          className={`mx-auto flex w-full max-w-[1480px] items-center justify-between gap-2.5 min-[375px]:gap-3 lg:gap-4 px-3.5 min-[375px]:px-5 sm:px-6 transition-[height,background-color,border-color,box-shadow,backdrop-filter,border-radius,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'h-[62px] sm:h-[64px] lg:h-[68px] lg:px-10 xl:px-12 lg:rounded-none lg:bg-transparent lg:backdrop-blur-none lg:border lg:border-transparent lg:shadow-none'
              : 'h-[68px] sm:h-[74px] lg:h-[72px] lg:px-7 xl:px-9 lg:rounded-[14px] lg:bg-[#EAEDE5]/[0.82] lg:backdrop-blur-xl lg:border lg:border-[#FFFFFF]/70 lg:shadow-[0_16px_40px_-18px_rgba(23,61,48,0.34),0_2px_10px_-2px_rgba(23,61,48,0.10)]'
          }`}
        >
          {/* Left cluster: Logo (floating translucent surface on mobile State A) + primary desktop nav */}
          <div className="flex items-center gap-7 xl:gap-10 min-w-0">
            <AppLink
              to="/"
              className={`group inline-flex items-center gap-2 min-[375px]:gap-2.5 sm:gap-3 text-[#253B32] whitespace-nowrap shrink-0 min-h-[44px] px-2.5 min-[375px]:px-3 py-1.5 rounded-[10px] border transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:p-0 lg:rounded-none lg:border-transparent lg:bg-transparent lg:backdrop-blur-none lg:shadow-none ${
                isScrolled
                  ? 'bg-transparent border-transparent shadow-none backdrop-blur-none'
                  : 'bg-[#EAEDE5]/[0.88] border-[#253B32]/12 shadow-[0_8px_22px_-14px_rgba(37,59,50,0.30)] backdrop-blur-md'
              }`}
              aria-label={SITE_CONFIG.displayName}
            >
              <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[1px] group-hover:scale-[1.04]">
                <BrandMark
                  animate
                  variant="dark"
                  className="w-6 h-5 min-[375px]:w-7 min-[375px]:h-6 sm:w-8 sm:h-7 shrink-0"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-editorial text-[15px] min-[375px]:text-[17px] sm:text-[20px] font-semibold tracking-[0.05em] min-[375px]:tracking-[0.06em] uppercase text-[#173D30]">
                  {SITE_CONFIG.brandName}
                </span>
                <span
                  className={`mt-0.5 text-[7px] min-[375px]:text-[7.5px] sm:text-[8.5px] font-medium tracking-[0.13em] min-[375px]:tracking-[0.15em] sm:tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isHomeTop ? 'text-[#253B32]/82 lg:text-[#3E5847]' : 'text-[#526B57]'
                  }`}
                >
                  {SITE_CONFIG.category}
                </span>
              </span>
            </AppLink>

            {/* Primary navigation placed on the left beside the logo */}
            <nav
              aria-label="Primary"
              onMouseLeave={() => setHoveredNav(null)}
              className={`hidden lg:flex items-center gap-1 xl:gap-1.5 text-[14px] font-medium pl-6 xl:pl-8 transition-colors duration-300 border-l ${
                isScrolled ? 'border-[#91A58E]/35' : 'border-[#253B32]/20'
              }`}
            >
              {navItems.map((item) => {
                const isActive = route === item.to;
                const isHovered = hoveredNav === item.to;
                return (
                  <AppLink
                    key={item.to}
                    to={item.to}
                    onMouseEnter={() => setHoveredNav(item.to)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-1.5 rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#173D30] font-semibold'
                        : 'text-[#173D30]/85 hover:text-[#173D30]'
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="header-nav-hover"
                        transition={LEDGER_SPRING}
                        className={`absolute inset-0 rounded-md ${
                          isScrolled
                            ? 'bg-[#C5D0C0]/45'
                            : 'bg-[#FFFFFF]/82 shadow-[0_2px_10px_-4px_rgba(23,61,48,0.18)]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-indicator"
                        transition={LEDGER_SPRING}
                        className="absolute left-3.5 right-3.5 bottom-0 h-[1.5px] bg-[#173D30] z-10"
                        aria-hidden="true"
                      />
                    )}
                  </AppLink>
                );
              })}
            </nav>
          </div>

          {/* Right cluster: Language switcher + Olive Green CTA */}
          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            <div
              className={`inline-flex items-center gap-0.5 rounded-md p-0.5 text-[12px] font-medium transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#FFFFFF]/85 border border-[#91A58E]/35'
                  : 'bg-[#FFFFFF]/82 border border-[#253B32]/15 shadow-[0_4px_14px_-8px_rgba(23,61,48,0.22)]'
              }`}
              role="group"
              aria-label={copy.languageLabel}
            >
              {(['nl', 'en'] as const).map((lang) => {
                const isSelected = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onLanguageChange(lang)}
                    aria-pressed={isSelected}
                    className={`relative cursor-pointer transition-colors whitespace-nowrap shrink-0 px-2.5 py-1 uppercase rounded-[4px] ${
                      isSelected
                        ? 'text-[#FFFFFF]'
                        : 'text-[#173D30]/85 hover:text-[#173D30]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="header-lang-pill"
                        transition={LEDGER_SPRING}
                        className="absolute inset-0 rounded-[4px] bg-[#173D30]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{lang.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>

            <AppLink
              to="/contact"
              className="group btn-tonal inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold tracking-[0.02em] bg-[#253B32] hover:bg-[#173D30] text-[#FFFFFF] rounded-md whitespace-nowrap shrink-0 shadow-[0_10px_24px_-10px_rgba(23,61,48,0.52)]"
            >
              <span>{copy.cta}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </AppLink>
          </div>

          {/* Mobile menu trigger: coordinated floating Warm Cream control in State A */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className={`relative inline-flex lg:hidden h-11 w-11 items-center justify-center text-[#253B32] active:scale-[0.96] transition-[background-color,border-color,box-shadow,border-radius,backdrop-filter,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer shrink-0 ${
              isScrolled
                ? 'rounded-sm border border-[#91A58E]/40 bg-[#FFFFFF]/70 shadow-none backdrop-blur-none hover:bg-[#C5D0C0]/45'
                : 'rounded-[10px] border border-[#253B32]/12 bg-[#EAEDE5]/[0.88] backdrop-blur-md shadow-[0_8px_22px_-14px_rgba(37,59,50,0.30)] hover:bg-[#EAEDE5]'
            }`}
          >
            <span className="sr-only">{mobileOpen ? copy.closeMenu : copy.openMenu}</span>
            <span className="relative block h-3 w-5" aria-hidden="true">
              <motion.span
                animate={mobileOpen ? {rotate: 45, y: 5.25} : {rotate: 0, y: 0}}
                transition={{duration: 0.24, ease: ARCHITECTURAL_EASE}}
                className="absolute left-0 top-0 block h-[1.5px] w-full bg-[#253B32] origin-center"
              />
              <motion.span
                animate={mobileOpen ? {rotate: -45, y: -5.25} : {rotate: 0, y: 0}}
                transition={{duration: 0.24, ease: ARCHITECTURAL_EASE}}
                className="absolute left-0 bottom-0 block h-[1.5px] w-full bg-[#253B32] origin-center"
              />
            </span>
          </button>
        </div>

        {/* Hairline scroll progress indicator — hidden at scrollY = 0 so top state is spotless */}
        <motion.div
          style={{scaleX: smoothProgress}}
          className={`h-[2px] w-full origin-left bg-[#526B57]/75 pointer-events-none transition-opacity duration-300 ${
            isScrolled ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
      </header>

      {/* Mobile navigation drawer with curtain wipe */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25, ease: ARCHITECTURAL_EASE}}
            className="fixed inset-0 z-50 lg:hidden bg-[#253B32]/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile"
              initial={{clipPath: 'inset(0 0 0 100%)'}}
              animate={{clipPath: 'inset(0 0 0 0%)'}}
              exit={{clipPath: 'inset(0 0 0 100%)'}}
              transition={{duration: 0.42, ease: CURTAIN_EASE}}
              onClick={(event) => event.stopPropagation()}
              className="ml-auto flex h-full w-full sm:max-w-[400px] flex-col justify-between bg-[#EAEDE5] text-[#1D2227] border-l border-[#91A58E]/35 overflow-y-auto shadow-[-24px_0_48px_-24px_rgba(37,59,50,0.28)]"
            >
              <div>
                <div className="flex h-[74px] items-center justify-between gap-4 px-5 sm:px-6 bg-[#253B32] text-[#FFFFFF]">
                  <span className="inline-flex items-center gap-2.5 text-[#FFFFFF] whitespace-nowrap">
                    <BrandMark animate variant="light" className="w-7 h-6 shrink-0" />
                    <span className="flex flex-col leading-none">
                      <span className="font-editorial text-[18px] font-semibold tracking-[0.06em] uppercase">
                        {SITE_CONFIG.brandName}
                      </span>
                      <span className="mt-0.5 text-[7.5px] font-medium tracking-[0.16em] uppercase text-[#C5D0C0]">
                        {SITE_CONFIG.category}
                      </span>
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={copy.closeMenu}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#FFFFFF] border border-[#FFFFFF]/24 hover:bg-[#526B57] transition-colors cursor-pointer"
                  >
                    <span className="relative block h-3 w-5" aria-hidden="true">
                      <span className="absolute left-0 top-[5.25px] block h-[1.5px] w-full rotate-45 bg-[#FFFFFF]" />
                      <span className="absolute left-0 top-[5.25px] block h-[1.5px] w-full -rotate-45 bg-[#FFFFFF]" />
                    </span>
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="px-6 py-6">
                  {navItems.map((item, index) => {
                    const isActive = route === item.to;
                    return (
                      <div key={item.to}>
                        <motion.div
                          initial={{opacity: 0, x: 18}}
                          animate={{opacity: 1, x: 0}}
                          transition={{
                            duration: 0.34,
                            delay: 0.1 + index * 0.045,
                            ease: ARCHITECTURAL_EASE,
                          }}
                        >
                          <AppLink
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`group relative flex items-center justify-between min-h-[60px] transition-colors ${
                              isActive
                                ? 'text-[#253B32] pl-3.5 before:content-[""] before:absolute before:left-0 before:top-3.5 before:bottom-3.5 before:w-[2.5px] before:bg-[#526B57]'
                                : 'text-[#4F5954] hover:text-[#253B32]'
                            }`}
                          >
                            <span className="flex items-baseline gap-3.5">
                              <span className="font-editorial text-[15px] font-semibold text-[#526B57] tabular-nums">
                                0{index + 1}.
                              </span>
                              <span
                                className={`font-editorial text-[28px] leading-none transition-transform duration-200 group-hover:translate-x-1 ${
                                  isActive ? 'font-semibold' : 'font-medium'
                                }`}
                              >
                                {item.label}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 text-[#526B57] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.65}
                              aria-hidden="true"
                            />
                          </AppLink>
                        </motion.div>
                        <DraftedRule
                          immediate
                          delay={0.12 + index * 0.04}
                          className="h-px w-full bg-[#91A58E]/35"
                        />
                      </div>
                    );
                  })}
                </nav>
              </div>

              <div className="px-6 pt-6 pb-8 border-t border-[#91A58E]/30 bg-[#FFFFFF]/70 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-[#4F5954]">
                    {copy.languageLabel}
                  </span>
                  <div
                    className="inline-flex items-center gap-1 rounded-sm bg-[#EAEDE5] p-1 border border-[#91A58E]/35"
                    role="group"
                    aria-label={copy.languageLabel}
                  >
                    <button
                      type="button"
                      onClick={() => onLanguageChange('nl')}
                      aria-pressed={language === 'nl'}
                      className={`min-h-[36px] min-w-[44px] px-3 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                        language === 'nl'
                          ? 'bg-[#253B32] text-[#FFFFFF]'
                          : 'text-[#4F5954] hover:text-[#253B32]'
                      }`}
                    >
                      NL
                    </button>
                    <button
                      type="button"
                      onClick={() => onLanguageChange('en')}
                      aria-pressed={language === 'en'}
                      className={`min-h-[36px] min-w-[44px] px-3 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                        language === 'en'
                          ? 'bg-[#253B32] text-[#FFFFFF]'
                          : 'text-[#4F5954] hover:text-[#253B32]'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>

                <AppLink
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="group btn-tonal inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-6 text-[14px] font-medium bg-[#526B57] text-[#FFFFFF] rounded-sm"
                >
                  <span>{copy.cta}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </AppLink>

                <div className="space-y-1.5 text-center text-[13px] text-[#4F5954]">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="block font-medium text-[#253B32] hover:text-[#526B57] transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  {SITE_CONFIG.contact.phone && (
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 tabular-nums hover:text-[#253B32] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#526B57]" strokeWidth={1.75} aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
