import type {PartnerItem} from '../types';

/**
 * Set to `true` once verified client or partner logos have been added below.
 * When `false` or when `PARTNERS` is empty, the section is automatically hidden.
 */
export const SHOW_PARTNERS_SECTION = false;

/**
 * Verified companies and partners Huis van Cijfers collaborates with.
 * Intentionally empty until approved partner names and logo files are supplied.
 */
export const PARTNERS: PartnerItem[] = [];
