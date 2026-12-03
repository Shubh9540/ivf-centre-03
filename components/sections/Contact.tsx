'use client';

import { FormEvent, useState } from 'react';
import { FiArrowUpRight, FiMail, FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { ContactData } from '@/types/templates.types';

interface ContactProps {
  data: ContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setMessage('');
  };

  return (
    <section id={data.id} className="w-full py-8 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow-pill bg-[var(--color-lavender)] text-[var(--color-plum)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
              {data.badge}
            </span>
            <h2 className="font-display-title text-3xl sm:text-4xl font-semibold leading-[1.18] text-[var(--color-plum)] mb-4">
              {data.titlePrefix}
              <span className="text-[var(--color-primary)]">{data.titleHighlight}</span>
            </h2>
            <p className="text-[var(--color-text)] text-base leading-relaxed mb-8">
              {data.description}
            </p>

            <div className="space-y-4">
              <a
                href={data.phoneHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--color-lavender)]/70 border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shrink-0">
                  <FiPhoneCall className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-xs text-[var(--color-text)]">{data.phoneLabel}</span>
                  <span className="block text-base font-semibold text-[var(--color-plum)]">
                    {data.phoneNumber}
                  </span>
                </div>
              </a>

              <a
                href={data.emailHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--color-lavender)]/70 border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-[var(--color-plum)] text-white flex items-center justify-center shrink-0">
                  <FiMail className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-xs text-[var(--color-text)]">{data.emailLabel}</span>
                  <span className="block text-base font-semibold text-[var(--color-plum)]">
                    {data.emailAddress}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--color-lavender)]/70 border border-[var(--color-border)]">
                <span className="w-11 h-11 rounded-full bg-white text-[var(--color-plum)] flex items-center justify-center shrink-0">
                  <FiMapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-xs text-[var(--color-text)]">{data.addressLabel}</span>
                  <span className="block text-sm font-semibold text-[var(--color-plum)]">
                    {data.addressText}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            id="contact-form"
            className="lg:col-span-7 bg-soft-gradient rounded-[32px] p-6 sm:p-8 lg:p-10 border border-[var(--color-border)]"
          >
            <h3 className="font-display-title text-2xl font-semibold text-[var(--color-plum)] mb-6">
              {data.formTitle}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={data.namePlaceholder}
                  className="w-full rounded-2xl bg-white border border-[var(--color-border)] px-4 py-3.5 text-sm text-[var(--color-plum)] placeholder:text-[var(--color-text)]/70 focus:outline-none focus:border-[var(--color-primary)]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.emailPlaceholder}
                  className="w-full rounded-2xl bg-white border border-[var(--color-border)] px-4 py-3.5 text-sm text-[var(--color-plum)] placeholder:text-[var(--color-text)]/70 focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={data.phonePlaceholder}
                  className="w-full rounded-2xl bg-white border border-[var(--color-border)] px-4 py-3.5 text-sm text-[var(--color-plum)] placeholder:text-[var(--color-text)]/70 focus:outline-none focus:border-[var(--color-primary)]"
                />
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  aria-label={data.servicePlaceholder}
                  className="w-full rounded-2xl bg-white border border-[var(--color-border)] px-4 py-3.5 text-sm text-[var(--color-plum)] focus:outline-none focus:border-[var(--color-primary)]"
                >
                  <option value="">{data.servicePlaceholder}</option>
                  {data.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={data.messagePlaceholder}
                className="w-full rounded-2xl bg-white border border-[var(--color-border)] px-4 py-3.5 text-sm text-[var(--color-plum)] placeholder:text-[var(--color-text)]/70 focus:outline-none focus:border-[var(--color-primary)] resize-none"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white pl-7 pr-2.5 py-2.5 font-semibold text-sm transition-colors"
              >
                <span>{data.submitLabel}</span>
                <span className="w-9 h-9 rounded-full bg-white text-[var(--color-plum)] flex items-center justify-center">
                  <FiArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              {submitted && (
                <p className="text-sm font-medium text-[var(--color-plum)] bg-white/90 rounded-2xl px-4 py-3 border border-[var(--color-primary)]/40">
                  {data.successMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
