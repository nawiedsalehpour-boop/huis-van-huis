/**
 * @file src/services/contactApi.ts
 * @description Client API wrapper sending validated contact form submissions to POST /api/contact.
 */

import {SITE_CONFIG} from '../config/site';
import type {ContactApiResponse, ContactPayload} from '../types';

export interface CaptchaChallengeData {
  a: number;
  b: number;
  token: string;
}

/**
 * Fetches a fresh server-signed math anti-bot challenge for the contact form.
 */
export async function fetchCaptchaChallenge(): Promise<CaptchaChallengeData | null> {
  try {
    const response = await fetch(`${SITE_CONFIG.api.contactEndpoint}/challenge`, {
      method: 'GET',
      cache: 'no-store',
      headers: {Accept: 'application/json'},
    });
    if (!response.ok) return null;
    const data = (await response.json()) as Partial<CaptchaChallengeData>;
    if (
      typeof data.a === 'number' &&
      typeof data.b === 'number' &&
      typeof data.token === 'string' &&
      data.token.length > 0
    ) {
      return {a: data.a, b: data.b, token: data.token};
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Submits a contact / consultation inquiry to the configured server-side endpoint.
 * Never simulates success when the API is unavailable or unconfigured.
 */
export async function submitContactForm(payload: ContactPayload): Promise<ContactApiResponse> {
  try {
    const response = await fetch(SITE_CONFIG.api.contactEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message: 'Email endpoint is not available in this static environment.',
      };
    }

    const data = (await response.json()) as ContactApiResponse;

    if (!response.ok) {
      return {
        ok: false,
        code: data.code ?? (response.status === 429 ? 'RATE_LIMITED' : 'SEND_FAILED'),
        message: data.message || 'Unable to send message.',
        fieldErrors: data.fieldErrors,
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      message: 'Network error occurred while contacting the server.',
    };
  }
}
