import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import twilio from 'twilio';

export const runtime = 'nodejs';

const MAX_MESSAGE_LENGTH = 5000;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });

const normalize = (value: unknown) =>
  typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim() : '';

const pickField = (data: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = normalize(data[key]);
    if (value) return value;
  }
  return '';
};

const parseBody = async (req: Request): Promise<Record<string, unknown>> => {
  const contentType = req.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const json = await req.json();
    if (json && typeof json === 'object') {
      return json as Record<string, unknown>;
    }
    return {};
  }

  const form = await req.formData();
  const data: Record<string, unknown> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === 'string') {
      data[key] = value;
    }
  }
  return data;
};

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await parseBody(req);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // SPAM PROTECTION - Tier 1: Honeypots, Time Validation, Content Filtering

  // 1. Honeypot checks - multiple trap fields bots commonly fill
  const honeypotFields = ['website', 'company_url', 'fax', 'address2'];
  for (const field of honeypotFields) {
    if (pickField(data, [field])) {
      // Silently succeed to not alert bot operators
      return NextResponse.json({ ok: true }, { status: 200 });
    }
  }

  // 2. Time-based validation - reject submissions under 3 seconds
  const formTimestamp = pickField(data, ['_ts']);
  if (formTimestamp) {
    const submissionTime = parseInt(formTimestamp, 10);
    const timeDiff = Date.now() - submissionTime;
    const MIN_SUBMISSION_TIME_MS = 3000; // 3 seconds
    if (!isNaN(submissionTime) && timeDiff < MIN_SUBMISSION_TIME_MS) {
      // Too fast - likely a bot
      return NextResponse.json({ ok: true }, { status: 200 });
    }
  }

  const name = pickField(data, ['name', 'fullName', 'fullname']);
  const phone = pickField(data, ['phone', 'phoneNumber', 'phone_number', 'tel']);
  const email = pickField(data, ['email', 'emailAddress', 'email_address']);
  const address = pickField(data, ['address', 'zip', 'zipCode', 'zip_code']);
  const message = pickField(data, ['message', 'details', 'notes']);
  const company = pickField(data, ['company', 'companyName', 'company_name']);
  const service = pickField(data, ['service', 'serviceNeeded', 'service_needed']);
  const page = pickField(data, ['page', 'pageUrl', 'page_url']);
  const site = pickField(data, ['site', 'siteUrl', 'site_url']);

  if (!name || !phone || !service) {
    return NextResponse.json(
      { ok: false, error: 'Please provide your name, phone, and service needed.' },
      { status: 400 }
    );
  }

  // Input format validation (mirrors frontend patterns)
  const namePattern = /^[A-Za-z\s\-']{2,50}$/;
  if (!namePattern.test(name)) {
    return NextResponse.json(
      { ok: false, error: 'Name should contain only letters, spaces, and hyphens (2-50 characters).' },
      { status: 400 }
    );
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid 10-digit phone number.' },
      { status: 400 }
    );
  }

  if (email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
  }

  if (message && message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { ok: false, error: 'Message is too long. Please keep it under 5000 characters.' },
      { status: 400 }
    );
  }

  // 3. Content filtering - detect spam patterns
  const combinedText = `${name} ${email} ${message}`.toLowerCase();

  // 3a. Check for excessive URLs (more than 2 is suspicious)
  const urlPattern = /https?:\/\/|www\./gi;
  const urlCount = (combinedText.match(urlPattern) || []).length;
  if (urlCount > 2) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // 3b. Check for spam keywords
  const spamKeywords = [
    'crypto', 'bitcoin', 'ethereum', 'nft',
    'casino', 'poker', 'gambling', 'bet ',
    'viagra', 'cialis', 'pharmacy',
    'seo services', 'backlinks', 'web traffic',
    'nigerian prince', 'lottery winner', 'congratulations you won',
    'click here now', 'act now', 'limited time',
    'work from home', 'make money fast', 'earn $$',
  ];
  if (spamKeywords.some(keyword => combinedText.includes(keyword))) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // 3c. Check for all-caps messages (spam indicator)
  if (message && message.length > 20) {
    const upperCount = (message.match(/[A-Z]/g) || []).length;
    const letterCount = (message.match(/[a-zA-Z]/g) || []).length;
    if (letterCount > 0 && upperCount / letterCount > 0.7) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
  }

  // 3.4 Check for non-ASCII character overload (foreign spam)
  const nonAsciiPattern = /[^\x00-\x7F]/g;
  const nonAsciiCount = (combinedText.match(nonAsciiPattern) || []).length;
  if (combinedText.length > 0 && nonAsciiCount / combinedText.length > 0.3) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // END SPAM PROTECTION


  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_TO_EMAIL;
  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      { ok: false, error: 'Server misconfigured. Missing RESEND_API_KEY or LEAD_TO_EMAIL.' },
      { status: 500 }
    );
  }

  const timestamp = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).format(new Date());
  const safeName = name || 'Website Form';
  const safeService = service || 'Website Form';
  const subject = `New Lead | ${safeService} | ${safeName}`;

  const pageUrlIsDev =
    !!page &&
    (/localhost/i.test(page) || /127\.0\.0\.1/.test(page) || /0\.0\.0\.0/.test(page));
  const pageUrlDisplay = page ? (pageUrlIsDev ? `${page} (dev link)` : page) : '';
  const phoneLink = (() => {
    if (!phone) return '';
    if (phone.trim().startsWith('+')) {
      return phone.replace(/[^\d+]/g, '');
    }
    const digits = phone.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length === 10) return `+1${digits}`;
    if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
    return digits;
  })();

  const textLines = [
    `Timestamp: ${timestamp}`,
    name ? `Name: ${name}` : '',
    phone ? `Phone: ${phone}` : '',
    email ? `Email: ${email}` : '',
    address ? `Address: ${address}` : '',
    company ? `Company: ${company}` : '',
    service ? `Service: ${service}` : '',
    pageUrlDisplay ? `Page: ${pageUrlDisplay}` : '',
    site ? `Site: ${site}` : '',
    `Message:\n${message || '(none)'}`,
  ].filter(Boolean);

  const text = textLines.join('\n');
  const escapedMessage = message ? escapeHtml(message).replace(/\n/g, '<br />') : '';
  const html = `
  <div style="background-color:#0f172a;margin:0;padding:24px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f8fafc;">
    <span style="display:none!important;visibility:hidden;opacity:0;color:transparent;height:0;width:0;overflow:hidden;">
      New quote request from ${escapeHtml(safeName)} - tap to call now.
    </span>
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#1e293b;border:1px solid #334155;border-radius:16px;box-shadow:0 10px 25px rgba(0,0,0,0.3);overflow:hidden;">
      <tr>
        <td style="background:#1e293b;color:#f8fafc;padding:24px 24px;border-top:6px solid #f97316;border-bottom:1px solid #334155;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="font-size:20px;font-weight:800;letter-spacing:-0.5px;color:#f8fafc;">Jimenez Junk Removal</td>
              <td align="right">
                <span style="display:inline-block;background:#f97316;color:#0f172a;font-weight:800;font-size:11px;padding:6px 12px;border-radius:99px;letter-spacing:1px;">NEW LEAD</span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 24px 16px;">
          <div style="font-size:28px;font-weight:800;margin:0 0 8px;color:#f8fafc;">${escapeHtml(safeName)}</div>
          <div style="font-size:18px;color:#cbd5e1;font-weight:600;margin:0 0 6px;">${escapeHtml(safeService)}</div>
          <div style="font-size:13px;color:#94a3b8;">${escapeHtml(timestamp)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="padding:0 0 12px;">
                <a href="tel:${escapeHtml(phoneLink || phone)}" style="display:block;background:#f97316;color:#0f172a;text-decoration:none;font-weight:800;font-size:16px;text-align:center;padding:16px 20px;border-radius:12px;box-shadow:0 4px 6px rgba(249, 115, 22, 0.2);">
                  Hold to Call Lead
                </a>
              </td>
            </tr>
            ${email ? `<tr>
              <td style="padding:0 0 12px;">
                <a href="mailto:${escapeHtml(email)}" style="display:block;background:#334155;color:#f8fafc;text-decoration:none;font-weight:700;font-size:15px;text-align:center;padding:14px 18px;border-radius:12px;border:1px solid #475569;">Email Lead</a>
              </td>
            </tr>` : ''}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #334155;border-radius:12px;overflow:hidden;background:#0f172a;">
            <tr>
              <td style="background:#1e293b;padding:14px 20px;font-weight:700;border-bottom:1px solid #334155;color:#f8fafc;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Lead Details</td>
            </tr>
            <tr>
              <td style="padding:8px 20px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="font-size:15px;">
                  <tr><td style="padding:12px 0;color:#94a3b8;width:100px;border-bottom:1px solid #1e293b;">Name</td><td style="padding:12px 0;color:#f8fafc;font-weight:600;border-bottom:1px solid #1e293b;">${escapeHtml(safeName)}</td></tr>
                  <tr><td style="padding:12px 0;color:#94a3b8;border-bottom:1px solid #1e293b;">Phone</td><td style="padding:12px 0;border-bottom:1px solid #1e293b;"><a href="tel:${escapeHtml(phoneLink || phone)}" style="color:#f97316;text-decoration:none;font-weight:700;">${escapeHtml(phone)}</a></td></tr>
                  ${email ? `<tr><td style="padding:12px 0;color:#94a3b8;border-bottom:1px solid #1e293b;">Email</td><td style="padding:12px 0;border-bottom:1px solid #1e293b;"><a href="mailto:${escapeHtml(email)}" style="color:#f8fafc;text-decoration:none;">${escapeHtml(email)}</a></td></tr>` : ''}
                  ${address ? `<tr><td style="padding:12px 0;color:#94a3b8;border-bottom:1px solid #1e293b;">Address</td><td style="padding:12px 0;color:#f8fafc;">${escapeHtml(address)}</td></tr>` : ''}
                  <tr><td style="padding:12px 0;color:#94a3b8;border-bottom:1px solid #1e293b;">Service</td><td style="padding:12px 0;color:#f8fafc;">${escapeHtml(safeService)}</td></tr>
                  ${company ? `<tr><td style="padding:12px 0;color:#94a3b8;border-bottom:1px solid #1e293b;">Company</td><td style="padding:12px 0;color:#f8fafc;">${escapeHtml(company)}</td></tr>` : ''}
                  <tr>
                    <td style="padding:12px 0;color:#94a3b8;vertical-align:top;">Message</td>
                    <td style="padding:12px 0;color:#f8fafc;">
                      ${escapedMessage ? `<div style="font-weight:400;line-height:1.5;">${escapedMessage}</div>` : `<div style="font-style:italic;color:#64748b;">No message provided.</div>`}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 32px;">
          <div style="text-align:center;font-size:12px;color:#64748b;">
            <p style="margin:0;">Jimenez Junk Removal Website Lead</p>
            <p style="margin:4px 0 0;color:#475569;">${escapeHtml(timestamp)}</p>
          </div>
        </td>
      </tr>
    </table>
  </div>
  `;

  const resend = new Resend(resendApiKey);
  const bcc = process.env.LEADS_BCC_EMAIL
    ? process.env.LEADS_BCC_EMAIL.split(',').map((entry) => entry.trim()).filter(Boolean)
    : undefined;

  const { error } = await resend.emails.send({
    from: 'Jimenez Junk Removal | New Lead <leads@quicklaunchweb.us>',
    to: [toEmail],
    bcc,
    replyTo: email || undefined,
    subject,
    text,
    html,
  });

  if (error) {
    return NextResponse.json({ ok: false, error: 'Failed to send email.' }, { status: 500 });
  }

  // Twilio SMS notifications (non-blocking — failures don't affect response)
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioFrom = process.env.TWILIO_PHONE_NUMBER;
  const businessPhone = process.env.BUSINESS_PHONE;

  if (twilioSid && twilioToken && twilioFrom) {
    const twilioClient = twilio(twilioSid, twilioToken);

    const smsPromises: Promise<unknown>[] = [];

    // SMS to business owner
    if (businessPhone) {
      const ownerMsg = `New Lead! ${name} - ${service}. Phone: ${phone}.${address ? ` Address: ${address}.` : ''} Details: ${message || '(none)'}. Reply STOP to opt out.`;
      smsPromises.push(
        twilioClient.messages.create({
          to: businessPhone,
          from: twilioFrom,
          body: ownerMsg.slice(0, 1600),
        })
      );
    }

    // SMS to the lead
    if (phoneLink) {
      const leadMsg = `Thanks ${name}! Jimenez Junk Removal received your quote request. We'll get back to you shortly. Call (281) 924-7955 for immediate service.`;
      smsPromises.push(
        twilioClient.messages.create({
          to: phoneLink,
          from: twilioFrom,
          body: leadMsg,
        })
      );
    }

    if (smsPromises.length > 0) {
      Promise.allSettled(smsPromises).then((results) => {
        for (const result of results) {
          if (result.status === 'rejected') {
            console.error('Twilio SMS error:', result.reason);
          }
        }
      });
    }
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

