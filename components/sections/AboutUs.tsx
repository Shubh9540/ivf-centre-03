import Image from 'next/image';
import { FiHeart, FiPhoneCall, FiShield } from 'react-icons/fi';
import { AboutFeatureItem, AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

function renderFeatureIcon(key: AboutFeatureItem['iconKey']) {
  if (key === 'family') return <FiHeart className="w-5 h-5" />;
  return <FiShield className="w-5 h-5" />;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section id={data.id} className="w-full py-8 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="col-span-7 relative h-[320px] sm:h-[420px] rounded-[28px] overflow-hidden">
                <Image
                  src={data.images.main}
                  alt={data.images.mainAlt}
                  fill
                  sizes="(max-width: 1024px) 60vw, 360px"
                  className="object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div className="relative h-[152px] sm:h-[200px] rounded-[24px] overflow-hidden">
                  <Image
                    src={data.images.topRight}
                    alt={data.images.topRightAlt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[152px] sm:h-[200px] rounded-[24px] overflow-hidden">
                  <Image
                    src={data.images.bottomRight}
                    alt={data.images.bottomRightAlt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 240px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="hidden sm:flex absolute left-[54%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-white shadow-lg items-center justify-center p-2">
              <div className="w-full h-full rounded-full bg-[var(--color-primary)] text-white flex flex-col items-center justify-center text-center">
                <span className="font-display-title text-2xl font-bold leading-none">
                  {data.experienceNumber}
                </span>
                <span className="text-[10px] uppercase tracking-wider mt-1 font-semibold">
                  {data.experienceLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="eyebrow-pill bg-[var(--color-lavender)] text-[var(--color-plum)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
              {data.badge}
            </span>

            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[var(--color-plum)] mb-5">
              {data.titlePrefix}
              <span className="text-[var(--color-primary)]">{data.titleHighlight}</span>
            </h2>

            <p className="text-[var(--color-text)] text-base leading-relaxed mb-6">
              {data.description}
            </p>

            <div className="border-t border-[var(--color-border)] pt-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {data.features.map((feat) => (
                <div key={feat.title} className="flex items-start gap-3.5">
                  <span className="w-12 h-12 rounded-full bg-[var(--color-lavender)] text-[var(--color-primary-hover)] flex items-center justify-center shrink-0">
                    {renderFeatureIcon(feat.iconKey)}
                  </span>
                  <div>
                    <h3 className="font-display-title text-base font-semibold text-[var(--color-plum)] mb-1">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text)] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a href={data.phoneHref} className="flex items-center gap-3 group">
                <span className="w-11 h-11 rounded-full bg-[var(--color-lavender)] text-[var(--color-plum)] group-hover:bg-[var(--color-plum)] group-hover:text-white flex items-center justify-center transition-colors">
                  <FiPhoneCall className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <span className="block text-xs text-[var(--color-text)]">
                    {data.contactLabel}
                  </span>
                  <span className="block text-sm font-semibold text-[var(--color-plum)]">
                    {data.phoneNumber}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
