import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight, FiAward, FiCpu, FiHeart, FiUserCheck } from 'react-icons/fi';
import { WhyChooseFeature, WhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: WhyChooseUsData;
}

function renderFeatureIcon(key: WhyChooseFeature['iconKey']) {
  if (key === 'modern') return <FiAward className="w-5 h-5" />;
  if (key === 'patient') return <FiUserCheck className="w-5 h-5" />;
  if (key === 'holistic') return <FiHeart className="w-5 h-5" />;
  return <FiCpu className="w-5 h-5" />;
}

function FeaturePillCard({ item }: { item: WhyChooseFeature }) {
  return (
    <div className="rounded-3xl bg-white border border-[var(--color-border)] p-5 shadow-sm hover:border-[var(--color-primary)] transition-colors flex items-start gap-4">
      <span className="w-12 h-12 rounded-full bg-[var(--color-lavender)] text-[var(--color-primary-hover)] flex items-center justify-center shrink-0">
        {renderFeatureIcon(item.iconKey)}
      </span>
      <div>
        <h3 className="font-display-title text-lg font-semibold text-[var(--color-plum)] mb-1">
          {item.title}
        </h3>
        <p className="text-sm text-[var(--color-text)] leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section id={data.id} className="w-full py-8 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <span className="eyebrow-pill bg-[var(--color-lavender)] text-[var(--color-plum)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
            {data.badge}
          </span>
          <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[var(--color-plum)]">
            {data.titlePrefix}
            <span className="text-[var(--color-primary)]">{data.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 flex flex-col gap-5">
            {data.leftFeatures.map((item) => (
              <FeaturePillCard key={item.title} item={item} />
            ))}
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 h-80 sm:w-72 sm:h-96">
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 top-12 rounded-full bg-[var(--color-primary)]/25"
              />
              <div className="relative w-full h-full rounded-[36px] overflow-hidden border-4 border-white shadow-md">
                <Image
                  src={data.centerImage}
                  alt={data.centerImageAlt}
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5">
            {data.rightFeatures.map((item) => (
              <FeaturePillCard key={item.title} item={item} />
            ))}
          </div>
        </div>

        <div className="mt-8 lg:mt-10 rounded-[32px] lg:rounded-[40px] bg-[var(--color-plum)] text-white p-6 sm:p-10 lg:px-12 lg:py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <p className="font-display-title text-4xl sm:text-5xl font-bold text-[var(--color-primary-light)]">
              {data.statValue}
            </p>
            <p className="text-sm sm:text-base text-white/85 mt-1 max-w-xs">
              {data.statLabel}
            </p>
          </div>

          <div className="bg-white/10 rounded-full p-2.5">
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white pl-6 pr-2 py-2 font-medium text-sm transition-colors"
            >
              <span>{data.ctaLabel}</span>
              <span className="w-9 h-9 rounded-full bg-white text-[var(--color-plum)] flex items-center justify-center">
                <FiArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] rotate-3 overflow-hidden border-4 border-[var(--color-primary)]/60 shrink-0">
            <Image
              src={data.babyImage}
              alt={data.babyImageAlt}
              fill
              sizes="140px"
              className="object-cover -rotate-3 scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
