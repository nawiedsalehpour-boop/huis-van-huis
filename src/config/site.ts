/**
 * Central site configuration and static asset registry for Huis van Cijfers.
 * Edit business details, links, and brand image references here.
 */
import heroWorkspaceUrl from '../assets/images/heroes/home-desktop.webp';
import heroWorkspaceSmUrl from '../assets/images/heroes/home-mobile.webp';
import aboutHeroUrl from '../assets/images/heroes/about-desktop.webp';
import aboutHeroSmUrl from '../assets/images/heroes/about-mobile.webp';
import servicesHeroUrl from '../assets/images/heroes/services-desktop.webp';
import servicesHeroSmUrl from '../assets/images/heroes/services-mobile.webp';
import packagesHeroUrl from '../assets/images/heroes/packages-desktop.webp';
import packagesHeroSmUrl from '../assets/images/heroes/packages-mobile.webp';
import contactHeroUrl from '../assets/images/heroes/contact-desktop.webp';
import contactHeroSmUrl from '../assets/images/heroes/contact-mobile.webp';
import aboutStudioUrl from '../assets/images/sections/about-sage-studio.webp';
import promiseStillLifeUrl from '../assets/images/sections/promise-sage-stilllife.webp';

/**
 * Central site configuration for HUIS VAN CIJFERS.
 * Update contact details, assets, and optional legal registration fields here.
 * Do NOT invent phone numbers, addresses, or registration numbers.
 */

export const SITE_CONFIG = {
  brandName: 'HUIS VAN CIJFERS',
  displayName: 'Huis van Cijfers',
  category: 'Administratie kantoor',
  tagline: 'Your Numbers. Our Care.',
  ownerName: 'Shaghayegh Safari',
  domain: 'https://huisvancijfers.nl',
  contact: {
    email: 'info@huisvancijfers.nl',
    /** Verified client-supplied number. Set to '' to hide phone lines. */
    phone: '+31 6 45968633',
    phoneHref: 'tel:+31645968633',
    city: 'Tilburg',
    country: {
      nl: 'Nederland',
      en: 'The Netherlands',
    },
    linkedin: 'https://www.linkedin.com/in/safariv2',
    /** Leave empty until an official street address or KvK/BTW number is supplied. */
    streetAddress: '',
    kvkNumber: '',
    btwNumber: '',
  },
  assets: {
    heroWorkspace: heroWorkspaceUrl,
    heroWorkspaceSm: heroWorkspaceSmUrl,
    aboutHero: aboutHeroUrl,
    aboutHeroSm: aboutHeroSmUrl,
    servicesHero: servicesHeroUrl,
    servicesHeroSm: servicesHeroSmUrl,
    packagesHero: packagesHeroUrl,
    packagesHeroSm: packagesHeroSmUrl,
    contactHero: contactHeroUrl,
    contactHeroSm: contactHeroSmUrl,
    aboutStudio: aboutStudioUrl,
    promiseStillLife: promiseStillLifeUrl,
  },
  api: {
    contactEndpoint: '/api/contact',
  },
} as const;
