'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMenu, FiPhoneCall, FiX } from 'react-icons/fi';
import { HeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HeaderData;
}

export function Header({ data }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(data.navLinks[0]?.href ?? '/#hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom && data.navLinks.length > 0) {
        setActiveHref(data.navLinks[data.navLinks.length - 1].href);
        return;
      }

      let current = data.navLinks[0]?.href ?? '/#hero';
      for (const item of data.navLinks) {
        const id = item.href.split('#')[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [data.navLinks]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--color-border)] py-3'
          : 'bg-gradient-to-b from-[var(--color-plum-dark)]/75 via-[var(--color-plum-dark)]/35 to-transparent py-4 lg:py-5'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex items-center justify-between gap-4">
        <Link href="/#hero" className="shrink-0 flex items-center" aria-label={data.brandName}>
          <Image
            src={scrolled ? data.logoDark : data.logoLight}
            alt={data.logoAlt}
            width={260}
            height={66}
            priority
            className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-1 rounded-full px-3 py-1.5 transition-all ${
            scrolled
              ? 'bg-[var(--color-lavender)] border border-[var(--color-border)]'
              : 'bg-[var(--color-plum-dark)]/55 backdrop-blur-md border border-white/25'
          }`}
        >
          {data.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white shadow-sm'
                    : scrolled
                      ? 'text-[var(--color-dark)] hover:bg-white hover:text-[var(--color-plum)]'
                      : 'text-white/95 hover:bg-white/15 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={data.phoneHref}
            className="flex items-center gap-3 group"
          >
            <span className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shadow-sm group-hover:bg-[var(--color-primary-hover)] transition-colors">
              <FiPhoneCall className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <span
                className={`block text-[11px] uppercase tracking-wider font-medium ${
                  scrolled ? 'text-[var(--color-text)]' : 'text-white/75'
                }`}
              >
                {data.phoneLabel}
              </span>
              <span
                className={`block text-sm font-semibold ${
                  scrolled ? 'text-[var(--color-plum)]' : 'text-white'
                }`}
              >
                {data.phoneNumber}
              </span>
            </div>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            scrolled
              ? 'bg-[var(--color-lavender)] text-[var(--color-plum)]'
              : 'bg-white/15 backdrop-blur-md text-white border border-white/25'
          }`}
        >
          {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-3xl bg-white shadow-xl border border-[var(--color-border)] p-5">
          <nav className="flex flex-col gap-1">
            {data.navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2.5 rounded-2xl font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'text-[var(--color-plum)] hover:bg-[var(--color-lavender)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex flex-col gap-3">
            <a
              href={data.phoneHref}
              className="flex items-center gap-3 px-2 text-[var(--color-plum)] font-semibold"
            >
              <span className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center">
                <FiPhoneCall className="w-4 h-4" />
              </span>
              <span>{data.phoneNumber}</span>
            </a>
            <Link
              href={data.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-full bg-[var(--color-primary)] text-white text-center font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              {data.ctaLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
