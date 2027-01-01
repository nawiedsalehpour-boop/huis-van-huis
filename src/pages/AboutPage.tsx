/**
 * @file src/pages/AboutPage.tsx
 * @description About page (/about) pairing the full-bleed branded Hero with Shaghayegh Safari’s story,
 * studio portrait, milestone timeline, and next-step navigation band.
 */

import {ArrowRight} from 'lucide-react';
import {PageHeader} from '../components/PageHeader';
import {SITE_CONFIG} from '../config/site';
import {AppLink} from '../lib/router';
import {AboutSection} from '../sections/AboutSection';
import type {TranslationDictionary} from '../translations';

interface AboutPageProps {
  copy: TranslationDictionary;
}

/**
 * Dedicated About Page (/about) — "Over mij – Shaghayegh Safari"
 */
export function AboutPage({copy}: AboutPageProps) {
  return (
    <>
      <PageHeader
        eyebrow={copy.pageHeaders.about.eyebrow}
        title={copy.pageHeaders.about.title}
        description={copy.pageHeaders.about.description}
        accentNote={copy.about.roleLabel}
        imageSrc={SITE_CONFIG.assets.aboutHero}
        imageSrcSm={SITE_CONFIG.assets.aboutHeroSm}
        imageAlt={copy.pageHeaders.about.imageAlt}
        desktopWidth={1376}
        desktopHeight={768}
        mobileWidth={896}
        mobileHeight={1200}
        mobileImagePosition="object-[52%_62%] sm:object-[52%_58%]"
        imagePosition="lg:object-[64%_50%] xl:object-center"
        tone="light"
        accentTone="olive"
        scrollLabel={copy.pageHeaders.about.scrollLabel}
      />

      <AboutSection copy={copy.about} hideHeader />

      {/* Calm next-step CTA strip */}
      <section className="bg-[#C5D0C0]/50 border-t border-[#91A58E]/35 py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#526B57] mb-2.5">
              {copy.ctaBand.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.1] text-[#253B32]">
              {copy.ctaBand.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#1D2227]/88">
              {copy.ctaBand.line1} {copy.ctaBand.line2}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <AppLink
              to="/contact"
              className="group btn-elevate inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#253B32] text-[#FFFFFF] hover:bg-[#526B57] rounded-sm sm:whitespace-nowrap text-center"
            >
              <span>{copy.nav.cta}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-250 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </AppLink>
            <AppLink
              to="/packages"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center px-6 py-3 text-[14px] font-medium text-[#253B32] bg-[#FFFFFF]/80 border border-[#91A58E]/60 rounded-sm hover:bg-[#FFFFFF] hover:border-[#253B32] transition-colors sm:whitespace-nowrap text-center"
            >
              {copy.services.ctaLabel}
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
