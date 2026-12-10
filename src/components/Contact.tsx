import React, { useEffect, useState } from 'react';
import { Check, Copy, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionBadge } from './SectionBadge';

interface ContactProps {
  prefilledSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ prefilledSubject = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mairajadvertising@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and project message.');
      return;
    }

    setError('');
    setSubmitted(false);
    setSubmitting(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/mairajadvertising@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Portfolio Inquiry',
          message: message.trim(),
          _subject: `Portfolio Inquiry: ${subject.trim() || 'New Project'}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send message right now.');
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError(
        'Email delivery could not be completed automatically. Please use WhatsApp or email mairajadvertising@gmail.com directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <SectionBadge className="mb-4">Get in Touch</SectionBadge>

            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.2rem]">
              Let&apos;s Work
              <span className="mt-0.5 block amber-text-gradient">Together</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              Have a project in mind? Let&apos;s discuss your ideas and create something great
              together.
            </p>

            {/* Stacked Contact Pills */}
            <div className="mt-7 space-y-3">
              <div className="card-glass flex items-center justify-between gap-2 rounded-xl px-4 py-3">
                <a
                  href="mailto:mairajadvertising@gmail.com"
                  className="flex min-w-0 items-center gap-3 text-xs font-medium text-zinc-200 transition hover:text-amber-300 sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <span className="truncate">mairajadvertising@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="shrink-0 cursor-pointer rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition hover:border-amber-500/40 hover:text-amber-300"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href="tel:+923013336709"
                className="card-glass flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-medium text-zinc-200 transition hover:text-amber-300 sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>+92 301 3336709</span>
              </a>

              <div className="card-glass flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-medium text-zinc-200 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Karachi, Pakistan</span>
              </div>

              <a
                href="https://wa.me/923013336709"
                target="_blank"
                rel="noreferrer"
                className="btn-amber-outline flex items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold text-amber-300 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card-glass relative overflow-hidden rounded-2xl p-6 sm:p-7"
            >
              {/* Subtle ambient bottom glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 right-10 h-32 w-64 rounded-full bg-amber-500/15 blur-3xl"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Your Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#12151e]/90 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Your Email <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#12151e]/90 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/15"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Logo Design, Website, etc."
                  className="w-full rounded-xl border border-white/10 bg-[#12151e]/90 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/15"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Message <span className="text-amber-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#12151e]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/15"
                />
              </div>

              {error && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300"
                >
                  <Check className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your message has been received. Mairaj Zafar will get back to you shortly.
                  </span>
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-amber-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
