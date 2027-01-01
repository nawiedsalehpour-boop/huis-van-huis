/**
 * @file src/translations/index.ts
 * @description Translation registry exporting Dutch (default) and English dictionaries plus shared types.
 */

import {nl} from './nl';
import {en} from './en';
import type {Language} from '../types';

export const TRANSLATIONS = {
  nl,
  en,
} as const;

export type TranslationDictionary = (typeof TRANSLATIONS)[Language];

export const DEFAULT_LANGUAGE: Language = 'nl';
export const LANGUAGE_STORAGE_KEY = 'huis_van_cijfers_lang';
