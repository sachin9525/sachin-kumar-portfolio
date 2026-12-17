import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_API_ENDPOINT, PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Magnetic } from './motion/Magnetic';
import { Reveal } from './motion/Reveal';
import { DURATIONS, EASINGS, buttonTap } from '../motion/motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

const CONFETTI_PARTICLES = Array.from({ length: 10 }, (_, idx) => {
  const angle = (idx / 10) * Math.PI * 2;
  return {
    id: idx,
    x: Math.cos(angle) * (42 + (idx % 3) * 14),
    y: Math.sin(angle) * (34 + (idx % 2) * 14),
  };
});

function FloatingField({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  autoComplete,
  textarea = false,
}) {
  const [focused, setFocused] = useState(false);
  const Tag = textarea ? 'textarea' : 'input';
  const hasValue = Boolean(value);

  return (
    <div className="relative pt-2">
      <Tag
        id={id}
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 4 : undefined}
        required
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder=" "
        className={`peer w-full px-3.5 pt-5 pb-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-950/70 text-sm text-zinc-950 dark:text-white focus:outline-none transition-colors ${
          textarea ? 'resize-y min-h-[120px]' : ''
        }`}
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-3.5 transition-all duration-200 font-mono ${
          focused || hasValue
            ? 'top-3 text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400'
            : 'top-5 text-xs text-zinc-500 dark:text-zinc-400'
        }`}
      >
        {label}
      </label>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 1 : 0 }}
        transition={{ duration: DURATIONS.micro, ease: EASINGS.entrance }}
        className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] origin-center rounded-full bg-emerald-500"
      />
    </div>
  );
}

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [ripples, setRipples] = useState([]);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const handleCopyEmail = async (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      {
        id,
        x: event.clientX ? event.clientX - rect.left : rect.width / 2,
        y: event.clientY ? event.clientY - rect.top : rect.height / 2,
      },
    ]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 650);

    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(CONTACT_API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json().catch(() => ({}));

      if (response.status === 503 && payload.code === 'MAILER_UNCONFIGURED') {
        setStatus('unconfigured');
        return;
      }

      if (!response.ok) {
        setStatus('error');
        setErrorMessage(
          payload.error || 'Could not send message. Please check your input and try again.',
        );
        return;
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('unconfigured');
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`,
  )}&body=${encodeURIComponent(formData.message || '')}`;

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
                05 / Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">
                Let&apos;s build something{' '}
                <span className="animate-gradient-text bg-gradient-to-r from-emerald-700 via-teal-500 to-emerald-600 dark:from-emerald-300 dark:via-teal-300 dark:to-emerald-400 bg-clip-text text-transparent">
                  dependable.
                </span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Open to MERN stack roles, backend-focused engineering opportunities, and full-stack product collaborations.
              </p>
            </div>

            <div className="space-y-3">
              {/* Magnetic email card with click ripple */}
              <Magnetic className="w-full">
                <div className="relative overflow-hidden flex items-center justify-between gap-2 p-3.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60 hover:border-emerald-500/35 transition-colors">
                  {!prefersReducedMotion &&
                    ripples.map((ripple) => (
                      <motion.span
                        key={ripple.id}
                        aria-hidden="true"
                        initial={{ scale: 0, opacity: 0.45 }}
                        animate={{ scale: 10, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASINGS.entrance }}
                        style={{ left: ripple.x, top: ripple.y }}
                        className="pointer-events-none absolute w-8 h-8 -ml-4 -mt-4 rounded-full bg-emerald-500/30"
                      />
                    ))}

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="relative z-10 inline-flex items-center gap-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 truncate"
                  >
                    <Mail
                      className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="relative z-10 shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </motion.button>
                </div>
              </Magnetic>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2.5 p-3.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:border-emerald-500/35 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Magnetic>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={buttonTap}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-medium text-zinc-900 dark:text-zinc-100 transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </motion.a>
              </Magnetic>
              <Magnetic>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={buttonTap}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-medium text-zinc-900 dark:text-zinc-100 transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </motion.a>
              </Magnetic>
            </div>
          </Reveal>

          {/* Right column: Floating-label Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-900/70 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <FloatingField
                  id="contact-name"
                  name="name"
                  label="Your Name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                />
                <FloatingField
                  id="contact-email"
                  name="email"
                  type="email"
                  label="Email Address"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <FloatingField
                id="contact-message"
                name="message"
                label="Message / Project Scope"
                textarea
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
              />

              {status === 'error' && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {errorMessage}
                </p>
              )}

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="relative overflow-hidden p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-3"
                  >
                    <div className="relative shrink-0">
                      <svg viewBox="0 0 24 24" className="w-6 h-6 text-emerald-500" fill="none">
                        <motion.circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, ease: EASINGS.entrance }}
                        />
                        <motion.path
                          d="M8 12.5L10.8 15.2L16.2 9.5"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, delay: 0.15, ease: EASINGS.entrance }}
                        />
                      </svg>

                      {!prefersReducedMotion &&
                        CONFETTI_PARTICLES.map((particle) => (
                          <motion.span
                            key={particle.id}
                            aria-hidden="true"
                            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                            animate={{
                              x: particle.x,
                              y: particle.y,
                              scale: 0,
                              opacity: 0,
                            }}
                            transition={{ duration: 0.75, ease: EASINGS.entrance }}
                            className="absolute left-3 top-3 w-1.5 h-1.5 rounded-full bg-emerald-400"
                          />
                        ))}
                    </div>
                    <span>Message sent! Thank you for reaching out — I&apos;ll reply shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {status === 'unconfigured' && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-sm text-amber-800 dark:text-amber-300 space-y-2"
                >
                  <p>
                    Email SMTP server is not active or configured yet (add{' '}
                    <code className="px-1 py-0.5 rounded bg-amber-500/15">GMAIL_USER</code> &amp;{' '}
                    <code className="px-1 py-0.5 rounded bg-amber-500/15">GMAIL_APP_PASSWORD</code> in{' '}
                    <code className="px-1 py-0.5 rounded bg-amber-500/15">.env</code>). You can send this
                    message right away via your email client:
                  </p>
                  <a
                    href={mailtoFallback}
                    className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Open pre-filled email
                  </a>
                </div>
              )}

              <Magnetic>
                <motion.button
                  type="submit"
                  disabled={status === 'submitting'}
                  whileHover={{ y: -2 }}
                  whileTap={buttonTap}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-60 text-white dark:text-zinc-950 font-semibold text-sm transition-colors cursor-pointer shadow-md shadow-emerald-600/15"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Send message
                    </>
                  )}
                </motion.button>
              </Magnetic>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
