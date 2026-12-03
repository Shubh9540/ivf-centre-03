'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiPlus, FiX } from 'react-icons/fi';
import { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openId, setOpenId] = useState<string>(data.items[0]?.id ?? '');

  return (
    <section id={data.id} className="w-full py-8 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 lg:pr-8 lg:border-r lg:border-[var(--color-border)] flex flex-col items-start">
            <span className="eyebrow-pill bg-[var(--color-lavender)] text-[var(--color-plum)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
              {data.badge}
            </span>
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] text-[var(--color-plum)] mb-8">
              {data.titlePrefix}
              <span className="text-[var(--color-primary)]">{data.titleHighlight}</span>
            </h2>

            <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto lg:mx-0">
              <svg width="0" height="0" className="absolute">
                <defs>
                  <clipPath id="kindred-heart-clip" clipPathUnits="objectBoundingBox">
                    <path d="M0.5,0.94 C0.48,0.92 0.04,0.62 0.04,0.32 C0.04,0.14 0.18,0.03 0.34,0.03 C0.43,0.03 0.48,0.08 0.5,0.13 C0.52,0.08 0.57,0.03 0.66,0.03 C0.82,0.03 0.96,0.14 0.96,0.32 C0.96,0.62 0.52,0.92 0.5,0.94 Z" />
                  </clipPath>
                </defs>
              </svg>
              <div
                className="relative w-full h-full overflow-hidden shadow-md bg-[var(--color-blush)]"
                style={{ clipPath: 'url(#kindred-heart-clip)' }}
              >
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            {data.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-3xl transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[var(--color-primary)] text-white shadow-sm'
                      : 'bg-[var(--color-lavender)]/80 text-[var(--color-plum)] hover:bg-[var(--color-lavender)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display-title text-base sm:text-lg font-semibold">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-white text-[var(--color-primary-hover)]'
                          : 'bg-white text-[var(--color-plum)]'
                      }`}
                    >
                      {isOpen ? <FiX className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pr-14 text-sm sm:text-base text-white/95 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
