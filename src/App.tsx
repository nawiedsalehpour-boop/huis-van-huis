/**
 * @file src/App.tsx
 * @description Top-level application shell managing language persistence (NL/EN), route-based
 * lazy page loading, SEO document metadata updates, shared Header/Footer chrome, and PrivacyModal.
 */

import {lazy, Suspense, useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Header} from './layouts/Header';
import {Footer} from './layouts/Footer';
import {PrivacyModal} from './components/PrivacyModal';
import {ScrollProgressButton} from './components/motion/ScrollProgressButton';
import {PageHeader} from './components/PageHeader';
import {SITE_CONFIG} from './config/site';
import {scheduleIdlePrefetch} from './lib/prefetch';
import {AppLink, RouterProvider, useRouter, type AppRoute} from './lib/router';
import {HomePage} from './pages/HomePage';
import {DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, TRANSLATIONS} from './translations';
import type {Language} from './types';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({default: m.AboutPage})),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({default: m.ServicesPage})),
);
const PackagesPage = lazy(() =>
  import('./pages/PackagesPage').then((m) => ({default: m.PackagesPage})),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({default: m.ContactPage})),
);

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'nl' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return DEFAULT_LANGUAGE;
}

function getRouteSeoKey(route: AppRoute | null): keyof (typeof TRANSLATIONS)['nl']['routeSeo'] {
  switch (route) {
    case '/about':
      return 'about';
    case '/services':
      return 'services';
    case '/packages':
      return 'packages';
    case '/contact':
      return 'contact';
    default:
      return 'home';
  }
}

function updateDocumentSeo(language: Language, route: AppRoute | null) {
  const seo = TRANSLATIONS[language].routeSeo[getRouteSeoKey(route)];
  document.documentElement.lang = language;
  document.title = seo.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', seo.description);
  setMeta('meta[property="og:title"]', seo.title);
  setMeta('meta[property="og:description"]', seo.description);
  setMeta('meta[property="og:locale"]', language === 'nl' ? 'nl_NL' : 'en_GB');
  setMeta('meta[name="twitter:title"]', seo.title);
  setMeta('meta[name="twitter:description"]', seo.description);
}

function AppShell() {
  const {route} = useRouter();
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    updateDocumentSeo(language, route);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, route]);

  useEffect(() => {
    return scheduleIdlePrefetch(route);
  }, [route]);

  const copy = TRANSLATIONS[language];

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage language={language} copy={copy} />;
      case '/about':
        return <AboutPage copy={copy} />;
      case '/services':
        return <ServicesPage language={language} copy={copy} />;
      case '/packages':
        return <PackagesPage language={language} copy={copy} />;
      case '/contact':
        return (
          <ContactPage
            language={language}
            copy={copy}
            onOpenPrivacy={() => setPrivacyOpen(true)}
          />
        );
      default:
        return (
          <>
            <PageHeader
              eyebrow={copy.notFound.eyebrow}
              title={copy.notFound.title}
              description={copy.notFound.description}
              imageSrc={SITE_CONFIG.assets.heroWorkspace}
              imageSrcSm={SITE_CONFIG.assets.heroWorkspaceSm}
              imageAlt={copy.hero.imageAlt}
              scrollLabel={copy.pageHeaders.about.scrollLabel}
            />
            <section className="bg-[#FFFFFF] py-16 sm:py-24">
              <div className="mx-auto max-w-7xl px-5 min-[375px]:px-6 lg:px-10">
                <AppLink
                  to="/"
                  className="btn-tonal inline-flex min-h-[48px] items-center justify-center px-7 py-3 text-[14px] font-medium bg-[#526B57] text-[#FFFFFF] rounded-sm"
                >
                  {copy.notFound.cta}
                </AppLink>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#EAEDE5] text-[#1D2227]">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        copy={copy.nav}
      />

      <main id="main-content" className="flex-1 w-full min-w-0">
        <Suspense fallback={<div className="hero-viewport w-full bg-[#EAEDE5]" aria-hidden="true" />}>
          {renderPage()}
        </Suspense>
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        copy={copy.footer}
        navCopy={copy.nav}
      />

      <PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        copy={copy.privacyModal}
      />

      <ScrollProgressButton label={copy.footer.floatingContact} />

      {/* Ultra-subtle linen grain texture over the canvas */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.022]"
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </MotionConfig>
  );
}
