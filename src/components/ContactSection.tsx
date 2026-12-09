import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFormNotice('Please complete all fields before opening your email client.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with your prepared message.');
  };

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-indigo-300">Get in Touch</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Contact
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Open to Data Science, Machine Learning, Generative AI, and Python software
              engineering roles as well as freelance projects.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#0B1020] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm text-slate-200 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-300 shrink-0" aria-hidden="true" />
                  <span className="truncate font-medium">{PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white rounded-lg border border-slate-700/80 hover:border-indigo-500/50 bg-[#10172D] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-indigo-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#0B1020] hover:border-indigo-500/50 px-4 py-3.5 text-sm text-slate-200 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-indigo-300 shrink-0" aria-hidden="true" />
                <span className="font-medium font-mono tabular-nums">{PROFILE.contact.phone}</span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#0B1020] px-4 py-3.5 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-300 shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#0B1020] hover:border-indigo-500/50 px-4 py-3.5 text-sm text-slate-200 hover:text-white transition-colors"
              >
                <span className="font-medium">LinkedIn Profile</span>
                <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#0B1020] hover:border-indigo-500/50 px-4 py-3.5 text-sm text-slate-200 hover:text-white transition-colors"
              >
                <span className="font-medium">GitHub · Roshni123-gif</span>
                <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-800 bg-[#070B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#070B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the opportunity or project..."
                  className="w-full rounded-xl border border-slate-800 bg-[#070B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 transition-all duration-150 shadow-md shadow-indigo-950/50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email</span>
                </button>

                {formNotice && (
                  <p role="status" className="text-xs text-indigo-300">
                    {formNotice}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
