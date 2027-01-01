/**
 * @file src/lib/prefetch.ts
 * @description Route chunk and breakpoint-aware hero image prefetcher triggered on hover, focus, touch, or idle time.
 */

import {SITE_CONFIG} from '../config/site';
import type {AppRoute} from './router';

const prefetchedRoutes = new Set<string>();
const prefetchedImages = new Set<string>();

type RouteImporter = () => Promise<unknown>;

const ROUTE_IMPORTERS: Partial<Record<AppRoute, RouteImporter>> = {
  '/about': () => import('../pages/AboutPage'),
  '/services': () => import('../pages/ServicesPage'),
  '/packages': () => import('../pages/PackagesPage'),
  '/contact': () => import('../pages/ContactPage'),
};

const ROUTE_HERO_IMAGES: Record<AppRoute, {desktop: string; mobile: string}> = {
  '/': {
    desktop: SITE_CONFIG.assets.heroWorkspace,
    mobile: SITE_CONFIG.assets.heroWorkspaceSm,
  },
  '/about': {
    desktop: SITE_CONFIG.assets.aboutHero,
    mobile: SITE_CONFIG.assets.aboutHeroSm,
  },
  '/services': {
    desktop: SITE_CONFIG.assets.servicesHero,
    mobile: SITE_CONFIG.assets.servicesHeroSm,
  },
  '/packages': {
    desktop: SITE_CONFIG.assets.packagesHero,
    mobile: SITE_CONFIG.assets.packagesHeroSm,
  },
  '/contact': {
    desktop: SITE_CONFIG.assets.contactHero,
    mobile: SITE_CONFIG.assets.contactHeroSm,
  },
};

function preloadImageUrl(url: string) {
  if (typeof window === 'undefined' || prefetchedImages.has(url)) return;
  prefetchedImages.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.fetchPriority = 'low';
  img.src = url;
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {
      // Ignore decode rejections for off-screen speculative warmups
    });
  }
}

/**
 * Prefetches a route's lazy JS chunk and the exact breakpoint-matched WebP hero image
 * (matching <picture media="(max-width: 1023px)">) so navigation renders instantaneously.
 */
export function prefetchRoute(route: AppRoute) {
  if (typeof window === 'undefined') return;

  if (!prefetchedRoutes.has(route)) {
    prefetchedRoutes.add(route);
    const importer = ROUTE_IMPORTERS[route];
    if (importer) {
      importer().catch(() => {
        prefetchedRoutes.delete(route);
      });
    }
  }

  const hero = ROUTE_HERO_IMAGES[route];
  if (hero) {
    const isMobileOrTablet = window.matchMedia('(max-width: 1023px)').matches;
    preloadImageUrl(isMobileOrTablet ? hero.mobile : hero.desktop);
  }
}

/**
 * Rapidly warms all inner route chunks, hero WebP assets, and key home section imagery
 * right after the initial frame renders, respecting Save-Data preferences.
 */
export function scheduleIdlePrefetch(currentRoute: AppRoute | null) {
  if (typeof window === 'undefined') return;
  const conn = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection;
  if (conn?.saveData) return;

  const targets: AppRoute[] = ['/about', '/services', '/packages', '/contact', '/'].filter(
    (r): r is AppRoute => r !== currentRoute,
  );

  let cancelled = false;

  const run = () => {
    if (cancelled) return;
    // Kick off all route JS chunk imports in parallel immediately for instant 0ms switching
    for (const route of targets) {
      prefetchRoute(route);
    }
    // Also warm key Home section WebP photography so scrolling is silky smooth
    preloadImageUrl(SITE_CONFIG.assets.aboutStudio);
    preloadImageUrl(SITE_CONFIG.assets.promiseStillLife);
  };

  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, {timeout: 350});
    return () => {
      cancelled = true;
      window.cancelIdleCallback(id);
    };
  }

  const timer = globalThis.setTimeout(run, 180);
  return () => {
    cancelled = true;
    globalThis.clearTimeout(timer);
  };
}
