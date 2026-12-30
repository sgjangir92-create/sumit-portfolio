import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Info,
  Mail,
  MapPin,
  Send,
  User,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    setForm(INITIAL_FORM);
  };

  const handlePlaceholderClick = (label: string) => {
    setNotice(
      `${label} link is intentionally left as a placeholder. Update src/data/portfolio.ts with your real ${label} before publishing.`
    );
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="07"
          label="Contact"
          title="Let's Connect & Learn Together"
          description="Open to connecting with fellow cybersecurity learners, mentors, study groups, and future internship opportunities."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Information Card */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#00FF9C]">
                Direct Details
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-bold text-white">
                Contact Information
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Contact details below are intentionally left unpopulated until I add my
                verified email address and social profiles—no fabricated links or placeholders.
              </p>

              <ul className="mt-7 space-y-3.5">
                <li className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#080D17]/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00FF9C]/25 bg-[#00FF9C]/10 text-[#00FF9C]">
                    <User className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                      Name
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {PROFILE.fullName}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#080D17]/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF]">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#080D17]/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00FF9C]/25 bg-[#00FF9C]/10 text-[#00FF9C]">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                      Email
                    </p>
                    {PROFILE.contact.email ? (
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-[#00E5FF] hover:underline"
                      >
                        {PROFILE.contact.email}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlaceholderClick('email address')}
                        className="font-mono-tech mt-0.5 cursor-pointer text-left text-xs text-slate-300 transition-colors hover:text-[#00FF9C]"
                      >
                        {PROFILE.contact.emailPlaceholder}
                      </button>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#080D17]/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF]">
                    <LinkedInIcon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                      LinkedIn
                    </p>
                    {PROFILE.contact.linkedinUrl ? (
                      <a
                        href={PROFILE.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm font-medium text-[#00E5FF] hover:underline"
                      >
                        {PROFILE.contact.linkedinUrl}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlaceholderClick('LinkedIn profile URL')}
                        className="font-mono-tech mt-0.5 cursor-pointer text-left text-xs text-slate-300 transition-colors hover:text-[#00E5FF]"
                      >
                        {PROFILE.contact.linkedinPlaceholder}
                      </button>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#080D17]/75 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00FF9C]/25 bg-[#00FF9C]/10 text-[#00FF9C]">
                    <GitHubIcon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-slate-400">
                      GitHub
                    </p>
                    {PROFILE.contact.githubUrl ? (
                      <a
                        href={PROFILE.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm font-medium text-[#00FF9C] hover:underline"
                      >
                        {PROFILE.contact.githubUrl}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlaceholderClick('GitHub profile URL')}
                        className="font-mono-tech mt-0.5 cursor-pointer text-left text-xs text-slate-300 transition-colors hover:text-[#00FF9C]"
                      >
                        {PROFILE.contact.githubPlaceholder}
                      </button>
                    )}
                  </div>
                </li>
              </ul>
            </div>

            {notice && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 p-3.5 text-xs leading-relaxed text-slate-200"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                <span>{notice}</span>
              </div>
            )}
          </motion.div>

          {/* Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#00E5FF]">
              Send a Message
            </p>
            <h3 className="font-display mt-1.5 text-2xl font-bold text-white">
              Direct Inquiry Form
            </h3>

            {submittedData ? (
              <div className="mt-7 rounded-2xl border border-[#00FF9C]/35 bg-[#00FF9C]/[0.07] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#00FF9C]" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      Message Validated &amp; Ready!
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      Thanks, <span className="font-medium text-white">{submittedData.name}</span>.
                      Your inquiry (<span className="text-[#00E5FF]">{submittedData.subject}</span>)
                      passed validation. Since this portfolio has no email address configured yet,
                      connect a form backend (e.g., Formspree or EmailJS) or add your email in{' '}
                      <code className="font-mono-tech rounded bg-slate-900/70 px-1.5 py-0.5 text-xs text-[#00FF9C]">
                        src/data/portfolio.ts
                      </code>{' '}
                      to deliver live submissions.
                    </p>
                  </div>
                </div>

                <div className="font-mono-tech mt-5 rounded-xl bg-[#070B13]/85 p-4 text-xs text-slate-300">
                  <p>
                    <span className="text-[#00FF9C]">from:</span> {submittedData.email}
                  </p>
                  <p className="mt-1">
                    <span className="text-[#00FF9C]">subject:</span> {submittedData.subject}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-slate-400">
                    {submittedData.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#00FF9C]/40 bg-[#00FF9C]/10 px-4 py-2.5 text-xs font-semibold text-[#00FF9C] transition-colors hover:bg-[#00FF9C]/20"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl border bg-[#070B14]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/60 focus:border-rose-400'
                          : 'border-slate-200/14 focus:border-[#00FF9C]/55'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border bg-[#070B14]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/60 focus:border-rose-400'
                          : 'border-slate-200/14 focus:border-[#00FF9C]/55'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="Study collaboration, lab discussion, or opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-xl border bg-[#070B14]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.subject
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-slate-200/14 focus:border-[#00FF9C]/55'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech mb-2 block text-[11px] uppercase tracking-[0.14em] text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-y rounded-xl border bg-[#070B14]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-slate-200/14 focus:border-[#00FF9C]/55'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500">
                    Client-side validated form ready to connect to your preferred email endpoint.
                  </p>
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#00FF9C] px-6 py-3 text-sm font-semibold text-[#061014] shadow-[0_10px_28px_-10px_rgba(0,255,156,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2cffad] sm:w-auto"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
