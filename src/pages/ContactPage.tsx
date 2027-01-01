/**
 * @file src/pages/ContactPage.tsx
 * @description Contact page (/contact) pairing the walnut desk Hero with ContactSection and handling
 * preselected package/topic navigation state from other pages.
 */

import {PageHeader} from '../components/PageHeader';
import {SITE_CONFIG} from '../config/site';
import {useRouter} from '../lib/router';
import {ContactSection} from '../sections/ContactSection';
import type {Language} from '../types';
import type {TranslationDictionary} from '../translations';

interface ContactPageProps {
  language: Language;
  copy: TranslationDictionary;
  onOpenPrivacy: () => void;
}

/**
 * Dedicated Contact Page (/contact) preserving verified contact details
 * and real POST /api/contact integration.
 */
export function ContactPage({language, copy, onOpenPrivacy}: ContactPageProps) {
  const {state} = useRouter();
  const preselectedSubject =
    typeof state?.preselectedSubjectIndex === 'number'
      ? {index: state.preselectedSubjectIndex, token: state.token ?? 0}
      : null;
  const focusFormToken = state?.focusForm ? state.token ?? Date.now() : null;

  return (
    <>
      <PageHeader
        eyebrow={copy.pageHeaders.contact.eyebrow}
        title={copy.pageHeaders.contact.title}
        description={copy.pageHeaders.contact.description}
        imageSrc={SITE_CONFIG.assets.contactHero}
        imageSrcSm={SITE_CONFIG.assets.contactHeroSm}
        imageAlt={copy.pageHeaders.contact.imageAlt}
        desktopWidth={1376}
        desktopHeight={768}
        mobileWidth={896}
        mobileHeight={1200}
        mobileImagePosition="object-[52%_62%] sm:object-[52%_58%]"
        imagePosition="lg:object-[68%_54%] xl:object-center"
        tone="dark-edge"
        scrollLabel={copy.pageHeaders.contact.scrollLabel}
      />

      <ContactSection
        language={language}
        copy={copy.contact}
        mobileUi={copy.mobileUi}
        onOpenPrivacy={onOpenPrivacy}
        preselectedSubject={preselectedSubject}
        focusFormToken={focusFormToken}
        hideHeader
      />
    </>
  );
}
