'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { FooterData } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

export function Footer({ data }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[var(--color-bg-main)] pt-4">
      <div className="relative overflow-hidden rounded-t-[36px] lg:rounded-t-[48px] bg-[var(--color-plum)] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-[var(--color-plum-light)]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[var(--color-primary)]/15 blur-3xl"
        />

        <div className="relative max-w-[1280px] mx-auto px-4 lg:px-8 pt-12 lg:pt-16 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10">
            {data.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-lg font-semibold text-white mb-4 font-display-title">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-lg font-semibold text-white mb-4 font-display-title">
                {data.contactTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[var(--color-text-muted)]">
                <li className="flex items-start gap-3">
                  <FiMapPin className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                  <span>{data.address}</span>
                </li>
                <li>
                  <a
                    href={data.phoneHref}
                    className="flex items-center gap-3 hover:text-[var(--color-primary)] transition-colors"
                  >
                    <FiPhone className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                    <span>{data.phoneNumber}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={data.emailHref}
                    className="flex items-center gap-3 hover:text-[var(--color-primary)] transition-colors"
                  >
                    <FiMail className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                    <span>{data.emailAddress}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-3xl lg:rounded-full bg-white/10 border border-white/15 px-5 lg:px-8 py-4 lg:py-3.5 flex flex-col lg:flex-row items-center justify-between gap-5">
            <Link href="/#hero" className="shrink-0">
              <Image
                src={data.logoWhite}
                alt={data.logoAlt}
                width={210}
                height={56}
                className="h-12 lg:h-14 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-2.5">
              {[
                { label: 'Facebook', icon: <FaFacebookF className="w-3.5 h-3.5" /> },
                { label: 'Instagram', icon: <FaInstagram className="w-3.5 h-3.5" /> },
                { label: 'LinkedIn', icon: <FaLinkedinIn className="w-3.5 h-3.5" /> },
                { label: 'X', icon: <FaXTwitter className="w-3.5 h-3.5" /> },
              ].map((social) => (
                <Link
                  key={social.label}
                  href="/#contact"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors"
                >
                  {social.icon}
                </Link>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="w-full lg:w-auto flex items-center bg-white/10 border border-white/20 rounded-full pl-4 pr-1.5 py-1.5 max-w-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label={data.newsletterLabel}
                placeholder={data.newsletterPlaceholder}
                className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-white/65 focus:outline-none pr-2"
              />
              <button
                type="submit"
                aria-label={data.newsletterLabel}
                className="w-9 h-9 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <FiArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {subscribed && (
            <p className="text-center text-xs text-[var(--color-primary-light)] mt-3">
              {data.newsletterSuccess}
            </p>
          )}

          <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-center text-xs sm:text-sm text-[var(--color-text-muted)]">
            <p className="text-center">
              {data.copyrightText} | Powered By{' '}
              <a
                href={data.poweredByUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] hover:underline font-medium"
              >
                {data.poweredByLabel}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
