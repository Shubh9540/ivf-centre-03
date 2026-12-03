import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { HeroData } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section id={data.id} className="w-full pt-2 lg:pt-3 pb-4 lg:pb-6">
      <div className="max-w-[1380px] mx-auto px-3 lg:px-6">
        <div className="relative overflow-hidden rounded-[28px] lg:rounded-[40px] min-h-[560px] lg:min-h-[680px] flex flex-col justify-between p-6 sm:p-10 lg:p-14">
          <Image
            src={data.backgroundImage}
            alt={data.backgroundAlt}
            fill
            priority
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[var(--color-plum-dark)]/85 via-[var(--color-plum)]/55 to-[var(--color-plum)]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[var(--color-plum-dark)]/65 via-transparent to-[var(--color-plum-dark)]/55"
          />

          <div className="relative z-10 pt-16 lg:pt-20 max-w-4xl">
            <h1 className="font-display-title text-white text-5xl sm:text-7xl lg:text-[96px] font-bold leading-[1.03] tracking-tight">
              <span className="block">{data.headingLine1}</span>
              <span className="block text-[var(--color-primary-light)]">{data.headingLine2}</span>
            </h1>
          </div>

          <div className="relative z-10 mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <p className="text-white/90 text-base sm:text-lg max-w-md leading-relaxed">
              {data.subtitle}
            </p>

            <div className="bg-white rounded-3xl p-3.5 pr-5 shadow-xl flex items-center gap-4 max-w-sm w-full lg:w-auto">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[var(--color-blush)] shrink-0">
                <Image
                  src={data.doctorCard.image}
                  alt={data.doctorCard.imageAlt}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display-title text-base font-semibold text-[var(--color-plum)] truncate">
                  {data.doctorCard.name}
                </p>
                <p className="text-xs text-[var(--color-text)] mb-2 truncate">
                  {data.doctorCard.role}
                </p>
                <Link
                  href={data.doctorCard.ctaHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-plum)] hover:text-[var(--color-primary-hover)] transition-colors"
                >
                  <span>{data.doctorCard.ctaLabel}</span>
                  <span className="w-5 h-5 rounded-full bg-[var(--color-primary)] text-white inline-flex items-center justify-center">
                    <FiArrowUpRight className="w-3 h-3" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
