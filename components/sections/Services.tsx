'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FiActivity,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiDisc,
  FiDroplet,
  FiShield,
} from 'react-icons/fi';
import { ServiceItem, ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

function renderServiceIcon(key: ServiceItem['iconKey']) {
  if (key === 'ivf') return <FiDisc className="w-5 h-5" />;
  if (key === 'iui') return <FiActivity className="w-5 h-5" />;
  if (key === 'egg') return <FiDroplet className="w-5 h-5" />;
  return <FiShield className="w-5 h-5" />;
}

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <div className="bg-white rounded-[28px] p-6 border border-white shadow-sm hover:shadow-md transition-shadow flex flex-col h-full relative">
      <div className="mb-4">
        <h3 className="font-display-title text-xl font-semibold text-[var(--color-plum)]">
          {item.title}
        </h3>
      </div>

      <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-5">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover"
        />
        <span className="absolute bottom-3 left-3 w-11 h-11 rounded-full bg-[var(--color-primary)] text-white border-2 border-white flex items-center justify-center shadow-sm">
          {renderServiceIcon(item.iconKey)}
        </span>
      </div>

      <ul className="space-y-2 mb-6 flex-1">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] mt-2 shrink-0" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <Link
        href={item.linkHref}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-plum)] hover:text-[var(--color-primary-hover)] transition-colors"
      >
        <span>{item.linkLabel}</span>
        <FiArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export function Services({ data }: ServicesProps) {
  const isSlider = data.items.length > 3;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id={data.id} className="w-full py-4 lg:py-6">
      <div className="max-w-[1380px] mx-auto px-3 lg:px-6">
        <div className="bg-soft-gradient rounded-[32px] lg:rounded-[48px] py-8 lg:py-14 px-4 lg:px-8">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
              <span className="eyebrow-pill bg-white text-[var(--color-plum)] mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                {data.badge}
              </span>
              <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[var(--color-plum)]">
                {data.titlePrefix}
                <span className="text-[var(--color-primary)]">{data.titleHighlight}</span>
                {data.titleSuffix}
              </h2>
            </div>

            {isSlider ? (
              <div>
                <div className="overflow-hidden" ref={emblaRef}>
                  <div className="flex -ml-5">
                    {data.items.map((item) => (
                      <div
                        key={item.id}
                        className="pl-5 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0"
                      >
                        <ServiceCard item={item} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Previous service"
                    className="w-10 h-10 rounded-full bg-white text-[var(--color-plum)] hover:bg-[var(--color-plum)] hover:text-white flex items-center justify-center shadow-sm transition-colors"
                  >
                    <FiChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {data.items.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => emblaApi?.scrollTo(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all ${
                          selectedIndex === idx
                            ? 'w-7 bg-[var(--color-plum)]'
                            : 'w-2.5 bg-[var(--color-plum)]/25'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label="Next service"
                    className="w-10 h-10 rounded-full bg-white text-[var(--color-plum)] hover:bg-[var(--color-plum)] hover:text-white flex items-center justify-center shadow-sm transition-colors"
                  >
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
                {data.items.map((item) => (
                  <ServiceCard key={item.id} item={item} />
                ))}
              </div>
            )}

            <div className="mt-8 lg:mt-10 flex justify-center">
              <div className="bg-white rounded-full px-5 py-2.5 shadow-sm inline-flex flex-wrap items-center justify-center gap-3 text-sm">
                <span className="text-[var(--color-text)]">{data.bottomNote}</span>
                <Link
                  href={data.bottomCtaHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-plum)] hover:text-[var(--color-primary-hover)] transition-colors"
                >
                  <span>{data.bottomCtaLabel}</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
