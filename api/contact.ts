import type {IncomingMessage, ServerResponse} from 'node:http';
import {processContactSubmission} from '../server/contactService.js';

interface ServerlessRequest extends IncomingMessage {
  method?: string;
  body?: unknown;
  headers: IncomingMessage['headers'];
}

interface ServerlessResponse extends ServerResponse {
  status?: (code: number) => ServerlessResponse;
  json?: (payload: unknown) => void;
}

function sendJson(res: ServerlessResponse, status: number, payload: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const next = res.status(status);
    if (typeof next.json === 'function') {
      next.json(payload);
      return;
    }
  }
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function resolveAllowedOrigin(origin: string | undefined): string | null {
  if (!origin) return null;
  const configured = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (configured.includes(origin)) {
    return origin;
  }
  return null;
}

/**
 * Serverless-ready handler for `POST /api/contact`.
 * Compatible with Vercel Functions and similar Node.js serverless platforms.
 */
export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  const allowedOrigin = resolveAllowedOrigin(
    typeof req.headers.origin === 'string' ? req.headers.origin : undefined,
  );

  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, {
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Only POST requests are supported.',
    });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  let parsedBody: unknown = req.body;
  if (!parsedBody) {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    try {
      parsedBody = raw ? JSON.parse(raw) : {};
    } catch {
      parsedBody = null;
    }
  }

  const result = await processContactSubmission(parsedBody, clientIp);
  sendJson(res, result.status, result.body);
}
