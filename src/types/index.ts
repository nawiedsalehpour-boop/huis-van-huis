/**
 * @file src/types/index.ts
 * @description Shared TypeScript interfaces and types for languages, services, packages, and contact payloads.
 */

export type Language = 'nl' | 'en';

export interface CoreServiceCategory {
  id: string;
  number: string;
  icon: 'book' | 'tax' | 'file' | 'shield';
  title: Record<Language, string>;
  description: Record<Language, string>;
  items: Record<Language, string[]>;
  contactSubjectIndex: number;
}

export interface ExtraServiceItem {
  id: string;
  number: string;
  icon: 'compass' | 'rocket' | 'building' | 'users' | 'lightbulb' | 'chart';
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface PackageItem {
  id: 'basis' | 'compleet' | 'premium';
  tier: string;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  badge?: Record<Language, string>;
  featured?: boolean;
  description: Record<Language, string>;
  additionalDescription: Record<Language, string>;
  inheritsLabel?: Record<Language, string>;
  features: Record<Language, string[]>;
  ctaLabel: Record<Language, string>;
  /** Index into contact.form.subjectOptions for preselection */
  contactSubjectIndex: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  company?: string;
  quote: Record<Language, string>;
  rating?: number;
  date?: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  alt: Record<Language, string>;
}

export interface ContactPayload {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  preferredDate?: string;
  message: string;
  language: Language;
  /** Honeypot field — must remain empty for legitimate submissions */
  website?: string;
  /** Anti-bot math challenge answer entered by the visitor */
  captchaAnswer?: string;
  /** Stateless HMAC-signed token representing the issued math challenge */
  captchaToken?: string;
}

export interface ContactApiResponse {
  ok: boolean;
  code?:
    | 'SENT'
    | 'VALIDATION_ERROR'
    | 'RATE_LIMITED'
    | 'SPAM_DETECTED'
    | 'EMAIL_NOT_CONFIGURED'
    | 'SEND_FAILED'
    | 'METHOD_NOT_ALLOWED'
    | 'NETWORK_ERROR';
  message: string;
  fieldErrors?: Partial<Record<keyof ContactPayload, string>>;
}
