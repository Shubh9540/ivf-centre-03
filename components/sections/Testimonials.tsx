'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteRight, FaStar } from 'react-icons/fa6';
import { TestimonialItem, TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: TestimonialsData;
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="bg-white rounded-[28px] p-6 sm:p-7 border border-white shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1 text-[var(--color-primary)]">
            {Array.from({ length: item.rating }).map((_, idx) => (
              <FaStar key={idx} className="w-4 h-4" />
            ))}
          </div>
          <FaQuoteRight className="w-6 h-6 text-[var(--color-lavender-deep)]" />
        </div>
        <p className="text-[var(--color-text)] text-base leading-relaxed mb-6">
          {item.quote}
        </p>
      </div>

      <div className="flex items-center gap-3.5 pt-4 border-t border-[var(--color-border)]">
        <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-[var(--color-blush)]">
          <Image
            src={item.avatar}
            alt={item.avatarAlt}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="font-display-title text-base font-semibold text-[var(--color-plum)] truncate">
            {item.name}
          </p>
          <p className="text-xs text-[var(--color-text)] truncate">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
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
                        <TestimonialCard item={item} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-7 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Previous story"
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
                        aria-label={`Go to story ${idx + 1}`}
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
                    aria-label="Next story"
                    className="w-10 h-10 rounded-full bg-white text-[var(--color-plum)] hover:bg-[var(--color-plum)] hover:text-white flex items-center justify-center shadow-sm transition-colors"
                  >
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.items.map((item) => (
                  <TestimonialCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
