import fs from 'node:fs/promises';
import path from 'node:path';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * @param {unknown} body
 * @returns {string | null}
 */
export function validateEnquiryPayload(body) {
  if (!body || typeof body !== 'object') {
    return 'Invalid request payload.';
  }

  const record = /** @type {Record<string, unknown>} */ (body);
  const fullName = String(record.fullName || '').trim();
  const email = String(record.email || '').trim();
  const phone = String(record.phone || '').replace(/[\s\-()+]/g, '');
  const service = String(record.service || '').trim();
  const description = String(record.description || '').trim();

  if (fullName.length < 2) return 'Full name must be at least 2 characters.';
  if (!EMAIL_REGEX.test(email)) return 'Please provide a valid email address.';
  if (!/^\d{10,15}$/.test(phone)) return 'Please provide a valid 10 to 15 digit phone number.';
  if (!service) return 'Please specify the required service.';
  if (description.length < 15) return 'Project description must be at least 15 characters.';

  return null;
}

/**
 * @param {import('node:http').ServerResponse} res
 * @param {number} status
 * @param {unknown} data
 */
export function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify(data));
}

/**
 * @param {{ fullName: string; email: string; phone: string; service: string; description: string }} payload
 * @param {Record<string, string | undefined>} [env]
 * @returns {Promise<{ provider: string } | null>}
 */
export async function deliverEnquiry(payload, env = process.env) {
  const resendKey = env.RESEND_API_KEY;
  const recipientEmail = env.CONTACT_RECIPIENT_EMAIL;
  const fromEmail = env.CONTACT_FROM_EMAIL || 'Web Tech Solutions <onboarding@resend.dev>';

  if (resendKey && recipientEmail) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: payload.email,
        subject: `New Project Enquiry: ${payload.service} — ${payload.fullName}`,
        text: [
          'New Enquiry — WEB TECH SOLUTIONS',
          `Name: ${payload.fullName}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone}`,
          `Service: ${payload.service}`,
          '',
          'Description:',
          payload.description,
        ].join('\n'),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Resend API error (${response.status}): ${errorText}`);
    }

    return { provider: 'Resend Email API' };
  }

  const webhookUrl = env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'web-tech-solutions-website',
        receivedAt: new Date().toISOString(),
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with HTTP ${response.status}`);
    }

    return { provider: 'Enquiry Webhook' };
  }

  if (env.SAVE_LOCAL_ENQUIRIES === 'true') {
    const logDir = path.resolve(process.cwd(), 'data');
    await fs.mkdir(logDir, { recursive: true });
    const record = {
      id: `wts_${Date.now()}`,
      receivedAt: new Date().toISOString(),
      ...payload,
    };
    await fs.appendFile(path.join(logDir, 'enquiries.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');
    return { provider: 'Local Enquiry Store' };
  }

  return null;
}

/**
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 * @param {Record<string, string | undefined>} [env]
 * @returns {Promise<boolean>}
 */
export async function handleContactRequest(req, res, env = process.env) {
  if (req.method === 'GET' && req.url === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'web-tech-solutions-contact-api' });
    return true;
  }

  if (req.method === 'POST' && req.url === '/api/contact') {
    let rawBody = '';
    for await (const chunk of req) {
      rawBody += chunk;
      if (rawBody.length > 64 * 1024) {
        sendJson(res, 413, { ok: false, error: 'Payload too large.' });
        return true;
      }
    }

    /** @type {unknown} */
    let parsed;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      sendJson(res, 400, { ok: false, code: 'INVALID_JSON', error: 'Invalid JSON body.' });
      return true;
    }

    const validationError = validateEnquiryPayload(parsed);
    if (validationError) {
      sendJson(res, 400, { ok: false, code: 'VALIDATION_ERROR', error: validationError });
      return true;
    }

    const bodyRecord = /** @type {Record<string, unknown>} */ (parsed);
    const cleanPayload = {
      fullName: String(bodyRecord.fullName).trim(),
      email: String(bodyRecord.email).trim(),
      phone: String(bodyRecord.phone).trim(),
      service: String(bodyRecord.service).trim(),
      description: String(bodyRecord.description).trim(),
    };

    try {
      const delivered = await deliverEnquiry(cleanPayload, env);
      if (!delivered) {
        sendJson(res, 503, {
          ok: false,
          code: 'DELIVERY_NOT_CONFIGURED',
          error:
            'Enquiry delivery credentials are not configured yet (set RESEND_API_KEY + CONTACT_RECIPIENT_EMAIL, ENQUIRY_WEBHOOK_URL, or EmailJS keys). Please send your enquiry via WhatsApp instead.',
        });
        return true;
      }

      sendJson(res, 200, {
        ok: true,
        provider: delivered.provider,
        message: 'Thank you! Your enquiry has been delivered. Our founders will respond soon.',
      });
      return true;
    } catch (error) {
      sendJson(res, 502, {
        ok: false,
        code: 'DELIVERY_FAILED',
        error: error instanceof Error ? error.message : 'Failed to deliver enquiry.',
      });
      return true;
    }
  }

  return false;
}
