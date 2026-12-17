import nodemailer from 'nodemailer';

function getNormalizedPass() {
  return (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
}

/**
 * Returns true when Gmail SMTP credentials are configured in environment variables.
 */
export function isMailerConfigured() {
  return Boolean(process.env.GMAIL_USER && getNormalizedPass());
}

/**
 * Creates a Nodemailer transporter using Gmail SMTP + App Password.
 */
export function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: getNormalizedPass(),
    },
  });
}
