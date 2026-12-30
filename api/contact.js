const TEAM_RECIPIENTS = [
  { email: 'suriyazerospace@gmail.com', name: 'Suriya' },
  { email: 'yuvaneshzerospace@gmail.com', name: 'Yuvanesh' },
  { email: 'karthizerospace@gmail.com', name: 'Karthikeyan' },
  { email: 'muralizerospace@gmail.com', name: 'Murali' },
];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendBrevoEmail(apiKey, payload) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'zerospaceprojects@gmail.com';

  if (!apiKey) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: 'Server email configuration missing (BREVO_API_KEY).',
      })
    );
    return;
  }

  let body = req.body;
  if (!body || typeof body === 'string') {
    try {
      body = body ? JSON.parse(body) : {};
    } catch {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Invalid JSON request body.' }));
      return;
    }
  }

  const {
    services = [],
    businessName = '',
    businessAbout = '',
    brief = '',
    timeline = '',
    name = '',
    email = '',
    phone = '',
  } = body;

  if (!name.trim() || !email.trim() || !businessName.trim()) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: 'Name, email, and business name are required.',
      })
    );
    return;
  }

  const serviceList = Array.isArray(services) && services.length > 0
    ? services.join(', ')
    : 'Not specified';

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #09090b; color: #fafafa; padding: 28px; border-radius: 14px; border: 1px solid #27272a;">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 16px; margin-bottom: 20px;">
        <span style="display: inline-block; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f97316; font-weight: bold;">ZERO SPACE STUDIO // NEW CLIENT INQUIRY</span>
        <h2 style="margin: 8px 0 0; font-size: 22px; color: #ffffff;">Project Request from ${escapeHtml(businessName)}</h2>
      </div>

      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa; width: 160px;"><strong>Client Name:</strong></td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;"><strong>Client Email:</strong></td>
          <td style="padding: 8px 0; color: #facc15;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;"><strong>Phone / WhatsApp:</strong></td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(phone || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;"><strong>Business / Brand:</strong></td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(businessName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;"><strong>Business Details:</strong></td>
          <td style="padding: 8px 0; color: #e4e4e7;">${escapeHtml(businessAbout || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;"><strong>Services Needed:</strong></td>
          <td style="padding: 8px 0; color: #f97316; font-weight: bold;">${escapeHtml(serviceList)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;"><strong>Target Timeline:</strong></td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(timeline || 'Flexible')}</td>
        </tr>
      </table>

      <div style="margin-top: 20px; padding: 16px; background: #141417; border-radius: 10px; border: 1px solid #27272a;">
        <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f97316; margin-bottom: 8px;">Project Vision &amp; Notes</div>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #e4e4e7; white-space: pre-wrap;">${escapeHtml(brief || 'No additional notes provided.')}</p>
      </div>
    </div>
  `;

  const clientAckHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #09090b; color: #fafafa; padding: 30px; border-radius: 14px; border: 1px solid #27272a;">
      <div style="border-bottom: 1px solid #27272a; padding-bottom: 16px; margin-bottom: 20px;">
        <span style="display: inline-block; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #f97316; font-weight: bold;">ZERO SPACE STUDIO</span>
        <h2 style="margin: 8px 0 0; font-size: 22px; color: #ffffff;">We Received Your Project Inquiry</h2>
      </div>

      <p style="font-size: 15px; line-height: 1.65; color: #e4e4e7; margin: 0 0 16px;">
        Hi <strong style="color: #ffffff;">${escapeHtml(name)}</strong>,
      </p>

      <p style="font-size: 14px; line-height: 1.65; color: #a1a1aa; margin: 0 0 20px;">
        Thank you for reaching out to <strong style="color: #facc15;">Zero Space</strong> regarding <strong style="color: #ffffff;">${escapeHtml(businessName)}</strong>. Our team has received your project brief and will review your requirements and get back to you within <strong style="color: #ffffff;">24 hours</strong>.
      </p>

      <div style="padding: 16px; background: #141417; border-radius: 10px; border: 1px solid #27272a; margin-bottom: 20px;">
        <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f97316; margin-bottom: 10px;">Your Inquiry Summary</div>
        <p style="margin: 0 0 6px; font-size: 13px; color: #e4e4e7;"><strong>Services:</strong> ${escapeHtml(serviceList)}</p>
        <p style="margin: 0 0 6px; font-size: 13px; color: #e4e4e7;"><strong>Target Timeline:</strong> ${escapeHtml(timeline || 'Flexible')}</p>
        <p style="margin: 0; font-size: 13px; color: #a1a1aa;"><strong>Project Notes:</strong> ${escapeHtml(brief || 'Provided in inquiry')}</p>
      </div>

      <p style="font-size: 13px; line-height: 1.6; color: #a1a1aa; margin: 0;">
        Need to add anything? Just reply directly to this email or write to <a href="mailto:zerospaceprojects@gmail.com" style="color: #facc15; text-decoration: none;">zerospaceprojects@gmail.com</a>.
      </p>

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #27272a; font-size: 12px; color: #71717a;">
        Warm regards,<br />
        <strong style="color: #ffffff;">Zero Space Studio Team</strong><br />
        Web Development • Web Management • UI Design • Brand Videos &amp; Ads
      </div>
    </div>
  `;

  try {
    // 1. Send detailed project inquiry to all 4 Zero Space team emails
    const teamResult = await sendBrevoEmail(apiKey, {
      sender: {
        name: 'Zero Space Studio',
        email: senderEmail,
      },
      replyTo: {
        email: email.trim(),
        name: name.trim(),
      },
      to: TEAM_RECIPIENTS,
      subject: `New Project Inquiry — ${businessName.trim()} (${serviceList})`,
      htmlContent,
    });

    if (!teamResult.ok) {
      res.statusCode = teamResult.status || 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          error: teamResult.data.message || 'Brevo failed to send the email.',
          details: teamResult.data,
        })
      );
      return;
    }

    // 2. Send acknowledgement confirmation email to the client
    const ackResult = await sendBrevoEmail(apiKey, {
      sender: {
        name: 'Zero Space Studio',
        email: senderEmail,
      },
      replyTo: {
        email: 'zerospaceprojects@gmail.com',
        name: 'Zero Space Studio',
      },
      to: [
        {
          email: email.trim(),
          name: name.trim(),
        },
      ],
      subject: `We received your inquiry for ${businessName.trim()} — Zero Space`,
      htmlContent: clientAckHtml,
    });

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        ok: true,
        messageId: teamResult.data.messageId || null,
        clientAckSent: ackResult.ok,
      })
    );
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: err?.message || 'Unexpected error sending email.',
      })
    );
  }
}
