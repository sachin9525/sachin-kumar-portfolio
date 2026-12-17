const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Escapes HTML special characters to prevent HTML injection in email templates.
 */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates and normalizes incoming contact form payload.
 */
export function validateContactPayload(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return { valid: false, error: 'Please enter a valid name (2–100 characters).' };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (message.length < 10 || message.length > 3000) {
    return { valid: false, error: 'Message must be between 10 and 3000 characters.' };
  }

  return {
    valid: true,
    data: { name, email, message },
  };
}
