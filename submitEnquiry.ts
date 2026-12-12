import emailjs from '@emailjs/browser';

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

export interface EnquiryErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

export interface SubmissionResult {
  ok: boolean;
  provider?: string;
  message: string;
  code?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[\s\-()+]/g, '');
}

export function validateEnquiry(payload: EnquiryPayload): EnquiryErrors {
  const errors: EnquiryErrors = {};

  const fullName = payload.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters long.';
  }

  const email = payload.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  const rawPhone = payload.phone.trim();
  const digits = normalizePhoneDigits(rawPhone);
  if (!rawPhone) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (!/^\d{10,15}$/.test(digits)) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  } else if (digits.length === 10 && !/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!payload.service.trim()) {
    errors.service = 'Please select the service you are looking for.';
  }

  const description = payload.description.trim();
  if (!description) {
    errors.description = 'Please share a brief description of your project or idea.';
  } else if (description.length < 15) {
    errors.description = 'Please provide at least 15 characters so we understand your requirements.';
  }

  return errors;
}

export function buildWhatsAppEnquiryUrl(phoneNumber: string, payload: Partial<EnquiryPayload>): string {
  const cleanDigits = normalizePhoneDigits(phoneNumber);
  const fullIntl = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
  const lines = [
    'Hello Web Tech Solutions,',
    '',
    'I would like to enquire about a digital project:',
    payload.fullName ? `Name: ${payload.fullName.trim()}` : null,
    payload.email ? `Email: ${payload.email.trim()}` : null,
    payload.phone ? `Phone: ${payload.phone.trim()}` : null,
    payload.service ? `Service: ${payload.service.trim()}` : null,
    payload.description ? `Project Details: ${payload.description.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${fullIntl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmissionResult> {
  const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (emailJsService && emailJsTemplate && emailJsPublicKey) {
    try {
      await emailjs.send(
        emailJsService,
        emailJsTemplate,
        {
          from_name: payload.fullName.trim(),
          from_email: payload.email.trim(),
          phone: payload.phone.trim(),
          service: payload.service.trim(),
          message: payload.description.trim(),
        },
        { publicKey: emailJsPublicKey }
      );

      return {
        ok: true,
        provider: 'EmailJS',
        message:
          'Thank you! Your enquiry has been sent successfully. One of our founders will reach out shortly.',
      };
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'EmailJS request failed.';
      return {
        ok: false,
        code: 'EMAILJS_ERROR',
        message: `Could not send enquiry via EmailJS (${detail}). Please try WhatsApp below.`,
      };
    }
  }

  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        return {
          ok: false,
          code: 'FORMSPREE_ERROR',
          message:
            'The enquiry service returned an error. Please try again or contact us directly via WhatsApp.',
        };
      }

      return {
        ok: true,
        provider: 'Formspree',
        message:
          'Thank you! Your enquiry has been received. Our team will get back to you within 24 hours.',
      };
    } catch {
      return {
        ok: false,
        code: 'NETWORK_ERROR',
        message:
          'Network error while sending your enquiry. Please check your connection or use WhatsApp below.',
      };
    }
  }

  const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL || '/api/contact';
  try {
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : null;

    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        code: 'STATIC_HOST_NO_API',
        message:
          'Enquiry email service is not active yet on this static deployment (configure EmailJS/Formspree env vars or deploy as a Node Web Service). Please send your details directly via WhatsApp below.',
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        code: data?.code || `HTTP_${response.status}`,
        message:
          data?.error ||
          'Enquiry delivery backend is not configured or unreachable right now. Please connect EmailJS / SMTP credentials or send your details directly via WhatsApp.',
      };
    }

    if (!data?.ok) {
      return {
        ok: false,
        code: data?.code || 'INVALID_RESPONSE',
        message:
          data?.error ||
          'The server did not confirm delivery. Please reach out directly via WhatsApp.',
      };
    }

    return {
      ok: true,
      provider: data.provider || 'Backend API',
      message:
        data.message ||
        'Thank you! Your enquiry has been submitted successfully. Our founders will connect with you soon.',
    };
  } catch {
    return {
      ok: false,
      code: 'BACKEND_UNREACHABLE',
      message:
        'Unable to reach the enquiry server right now (configure EmailJS, Formspree, or run the Node enquiry server). You can send these exact details directly via WhatsApp below.',
    };
  }
}
