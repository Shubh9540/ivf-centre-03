import Link from 'next/link';
import {
  FiArrowUpRight,
  FiCalendar,
  FiClipboard,
  FiHeart,
  FiMessageCircle,
} from 'react-icons/fi';
import { ProcessData, ProcessStep } from '@/types/templates.types';

interface ProcessProps {
  data: ProcessData;
}

function renderStepIcon(key: ProcessStep['iconKey']) {
  if (key === 'consult') return <FiMessageCircle className="w-6 h-6" />;
  if (key === 'assess') return <FiClipboard className="w-6 h-6" />;
  if (key === 'monitor') return <FiCalendar className="w-6 h-6" />;
  return <FiHeart className="w-6 h-6" />;
}

export function Process({ data }: ProcessProps) {
  return (
    <section id={data.id} className="w-full py-4 lg:py-6">
      <div className="max-w-[1380px] mx-auto px-3 lg:px-6">
        <div className="relative overflow-hidden rounded-[32px] lg:rounded-[48px] bg-[var(--color-plum)] text-white py-8 lg:py-14 px-4 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/3 w-96 h-96 rounded-full bg-[var(--color-plum-light)]/40 blur-3xl"
          />

          <div className="relative max-w-[1280px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
              <span className="eyebrow-pill bg-white/15 text-white border border-white/15 mb-4">
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
                {data.badge}
              </span>
              <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-white">
                {data.titlePrefix}
                <span className="text-[var(--color-primary-light)]">{data.titleHighlight}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-[28px] bg-white/10 border border-white/15 p-6 flex flex-col items-center text-center h-full"
                >
                  <div className="relative mb-5">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shadow-md">
                      {renderStepIcon(step.iconKey)}
                    </div>
                    <span className="absolute -top-1 -right-2 w-7 h-7 rounded-full bg-white text-[var(--color-plum)] text-xs font-bold flex items-center justify-center shadow">
                      {step.stepNumber}
                    </span>
                  </div>
                  <h3 className="font-display-title text-xl font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-white/85 text-center sm:text-left">
                {data.bottomCaption}
              </p>
              <Link
                href={data.bottomCtaHref}
                className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white pl-6 pr-2 py-2 font-medium text-sm shrink-0 transition-colors"
              >
                <span>{data.bottomCtaLabel}</span>
                <span className="w-9 h-9 rounded-full bg-white text-[var(--color-plum)] flex items-center justify-center">
                  <FiArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

