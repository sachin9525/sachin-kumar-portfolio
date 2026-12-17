import { createTransporter, isMailerConfigured } from '../config/mailer.js';
import { escapeHtml, validateContactPayload } from '../utils/validateContact.js';

const DEFAULT_RECEIVER = 'sachinkumar952577@gmail.com';

/**
 * Shared handler used by both local Express (`server/index.js`) and Vercel (`api/contact.js`).
 */
export async function handleContactSubmission(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const validation = validateContactPayload(req.body);
  if (!validation.valid) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  if (!isMailerConfigured()) {
    return res.status(503).json({
      ok: false,
      code: 'MAILER_UNCONFIGURED',
      error: 'Email service is not configured yet. Please add GMAIL_USER and GMAIL_APP_PASSWORD.',
    });
  }

  const { name, email, message } = validation.data;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: receiver,
      replyTo: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e4e4e7;border-radius:12px;">
          <h2 style="margin:0 0 16px;color:#09090b;">New Portfolio Message</h2>
          <p style="margin:4px 0;color:#3f3f46;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin:4px 0 16px;color:#3f3f46;"><strong>Email:</strong> ${safeEmail}</p>
          <div style="padding:16px;background:#f4f4f5;border-radius:8px;color:#18181b;line-height:1.6;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    return res.status(200).json({ ok: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('Nodemailer send error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Failed to send email. Please try again or email directly.',
    });
  }
}
