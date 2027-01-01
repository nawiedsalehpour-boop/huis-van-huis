/**
 * Shared server-side contact form processor for Huis van Cijfers.
 * Used by both Express (`server.ts`) and serverless deployments (`api/contact.ts`).
 *
 * Environment variables required for real email delivery (server-side only):
 *   RESEND_API_KEY
 *   CONTACT_TO_EMAIL
 *   CONTACT_FROM_EMAIL
 */

import crypto from 'node:crypto';

export interface CaptchaChallenge {
  a: number;
  b: number;
  token: string;
}

export interface ContactRequestResult {
  status: number;
  body: {
    ok: boolean;
    code:
      | 'SENT'
      | 'VALIDATION_ERROR'
      | 'RATE_LIMITED'
      | 'SPAM_DETECTED'
      | 'EMAIL_NOT_CONFIGURED'
      | 'SEND_FAILED'
      | 'METHOD_NOT_ALLOWED';
    message: string;
    fieldErrors?: Record<string, string>;
  };
}

interface ValidatedContact {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  preferredDate: string;
  message: string;
  language: 'nl' | 'en';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const CHALLENGE_TTL_MS = 15 * 60 * 1000;

// In-memory fallback prevents hardcoded secrets while keeping stateless verification working
const CHALLENGE_SECRET =
  process.env.CONTACT_CHALLENGE_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const ipBuckets = new Map<string, number[]>();

function signChallengePayload(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', CHALLENGE_SECRET)
    .update(encodedPayload)
    .digest('base64url');
}

export function createCaptchaChallenge(): CaptchaChallenge {
  const a = crypto.randomInt(1, 13);
  const b = crypto.randomInt(1, 10);
  const exp = Date.now() + CHALLENGE_TTL_MS;
  const nonce = crypto.randomBytes(8).toString('base64url');
  const encoded = Buffer.from(JSON.stringify({sum: a + b, exp, nonce})).toString('base64url');
  const signature = signChallengePayload(encoded);
  return {a, b, token: `${encoded}.${signature}`};
}

function verifyCaptchaChallenge(token: string, rawAnswer: string): boolean {
  if (!token || !rawAnswer) return false;
  const trimmedAnswer = rawAnswer.trim();
  if (!/^\d{1,3}$/.test(trimmedAnswer)) return false;

  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx === token.length - 1) return false;

  const encoded = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  const expectedSig = signChallengePayload(encoded);

  const aBuf = Buffer.from(providedSig);
  const bBuf = Buffer.from(expectedSig);
  if (aBuf.length !== bBuf.length || !crypto.timingSafeEqual(aBuf, bBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      sum?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.sum !== 'number' || typeof parsed.exp !== 'number') return false;
    if (Date.now() > parsed.exp) return false;
    return Number(trimmedAnswer) === parsed.sum;
  } catch {
    return false;
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipBuckets.set(ip, timestamps);

  // Opportunistic cleanup to keep memory bounded
  if (ipBuckets.size > 500) {
    for (const [key, list] of ipBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        ipBuckets.delete(key);
      } else {
        ipBuckets.set(key, fresh);
      }
    }
  }

  return false;
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asBoundedString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function buildEmailHtml(data: ValidatedContact): string {
  const rows: Array<[string, string]> = [
    ['Naam / Name', data.fullName],
    ['E-mail / Email', data.email],
    ['Telefoon / Phone', data.phone || '—'],
    ['Onderwerp / Subject', data.subject],
    ['Voorkeursdatum / Preferred date', data.preferredDate || '—'],
    ['Taal / Language', data.language === 'nl' ? 'Nederlands (NL)' : 'English (EN)'],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px 10px 0;color:#737476;font-size:13px;vertical-align:top;border-bottom:1px solid #E2E1E4;">${escapeHtml(label)}</td>
          <td style="padding:10px 0;color:#141414;font-size:14px;border-bottom:1px solid #E2E1E4;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${data.language}">
  <body style="margin:0;padding:24px;background-color:#E2E1E4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background-color:#F2F0ED;padding:32px;border:1px solid #ACA9A4;">
      <p style="margin:0 0 8px 0;font-size:12px;letter-spacing:0.08em;color:#737476;text-transform:uppercase;">Huis van Cijfers</p>
      <h1 style="margin:0 0 24px 0;font-size:22px;font-weight:500;color:#141414;">Nieuwe contactaanvraag</h1>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        ${rowsHtml}
      </table>
      <p style="margin:0 0 8px 0;font-size:13px;color:#737476;">Bericht / Message</p>
      <div style="padding:16px;background-color:#FFFFFF;border:1px solid #E2E1E4;color:#141414;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  </body>
</html>`;
}

function buildEmailText(data: ValidatedContact): string {
  return [
    'Huis van Cijfers — Nieuwe contactaanvraag',
    '-----------------------------------------',
    `Naam: ${data.fullName}`,
    `E-mail: ${data.email}`,
    `Telefoon: ${data.phone || '—'}`,
    `Onderwerp: ${data.subject}`,
    `Voorkeursdatum: ${data.preferredDate || '—'}`,
    `Taal: ${data.language.toUpperCase()}`,
    '',
    'Bericht:',
    data.message,
  ].join('\n');
}

export async function processContactSubmission(
  rawBody: unknown,
  clientIp: string,
): Promise<ContactRequestResult> {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Invalid request payload.',
      },
    };
  }

  const body = rawBody as Record<string, unknown>;

  // Honeypot spam protection — reject silently without sending email
  const honeypot = asBoundedString(body.website, 200);
  if (honeypot.length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'SPAM_DETECTED',
        message: 'Submission rejected.',
      },
    };
  }

  if (isRateLimited(clientIp || 'unknown')) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests. Please try again later.',
      },
    };
  }

  const language: 'nl' | 'en' = body.language === 'en' ? 'en' : 'nl';
  const fullName = stripHeaderControls(asBoundedString(body.fullName, 120));
  const email = stripHeaderControls(asBoundedString(body.email, 254));
  const phone = stripHeaderControls(asBoundedString(body.phone, 40));
  const subject = stripHeaderControls(asBoundedString(body.subject, 160));
  const rawDate = asBoundedString(body.preferredDate, 20);
  const message = asBoundedString(body.message, 4000);

  const fieldErrors: Record<string, string> = {};

  if (!fullName) {
    fieldErrors.fullName =
      language === 'nl'
        ? 'Vul alstublieft uw volledige naam in.'
        : 'Please enter your full name.';
  }

  if (!email) {
    fieldErrors.email =
      language === 'nl'
        ? 'Vul alstublieft uw e-mailadres in.'
        : 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email =
      language === 'nl'
        ? 'Vul een geldig e-mailadres in.'
        : 'Please enter a valid email address.';
  }

  if (!subject) {
    fieldErrors.subject =
      language === 'nl'
        ? 'Selecteer of vul een onderwerp in.'
        : 'Please select a subject.';
  }

  if (!message) {
    fieldErrors.message =
      language === 'nl'
        ? 'Schrijf een kort bericht.'
        : 'Please enter a brief message.';
  } else if (message.length < 10) {
    fieldErrors.message =
      language === 'nl'
        ? 'Uw bericht moet minimaal 10 tekens bevatten.'
        : 'Please include at least 10 characters in your message.';
  }

  const captchaToken = asBoundedString(body.captchaToken, 512);
  const captchaAnswer = asBoundedString(body.captchaAnswer, 10);
  if (!verifyCaptchaChallenge(captchaToken, captchaAnswer)) {
    fieldErrors.captchaAnswer =
      language === 'nl'
        ? 'Vul het juiste antwoord op de optelsom in.'
        : 'Please enter the correct answer to the sum.';
  }

  const preferredDate = rawDate && DATE_PATTERN.test(rawDate) ? rawDate : '';

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        message:
          language === 'nl'
            ? 'Controleer de gemarkeerde velden.'
            : 'Please check the highlighted fields.',
        fieldErrors,
      },
    };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  // Honest unconfigured behavior — never simulate email delivery
  if (!apiKey || !toEmail || !fromEmail) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          language === 'nl'
            ? 'De e-mailservice is nog niet geconfigureerd op deze server.'
            : 'The email service is not yet configured on this server.',
      },
    };
  }

  const validated: ValidatedContact = {
    fullName,
    email,
    phone,
    subject,
    preferredDate,
    message,
    language,
  };

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Huis van Cijfers] ${subject} — ${fullName}`,
        html: buildEmailHtml(validated),
        text: buildEmailText(validated),
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend API rejected contact request:', resendResponse.status, errorText);
      return {
        status: 502,
        body: {
          ok: false,
          code: 'SEND_FAILED',
          message:
            language === 'nl'
              ? 'Verzenden via de e-mailprovider is mislukt.'
              : 'Sending via the email provider failed.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        code: 'SENT',
        message:
          language === 'nl'
            ? 'Uw bericht is succesvol verzonden.'
            : 'Your message has been sent successfully.',
      },
    };
  } catch (error) {
    console.error('Unexpected error sending contact email:', error);
    return {
      status: 502,
      body: {
        ok: false,
        code: 'SEND_FAILED',
        message:
          language === 'nl'
            ? 'Er is een netwerkfout opgetreden bij het verzenden.'
            : 'A network error occurred while sending.',
      },
    };
  }
}
