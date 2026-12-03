import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { TeamData } from '@/types/templates.types';

interface TeamProps {
  data: TeamData;
}

export function Team({ data }: TeamProps) {
  return (
    <section id={data.id} className="w-full py-8 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 lg:mb-10">
          <div className="lg:col-span-7">
            <span className="eyebrow-pill bg-[var(--color-lavender)] text-[var(--color-plum)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
              {data.badge}
            </span>
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[var(--color-plum)]">
              {data.titlePrefix}
              <span className="text-[var(--color-primary)]">{data.titleHighlight}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:border-l-2 lg:border-[var(--color-primary)] lg:pl-6">
            <p className="text-[var(--color-text)] text-base leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.members.map((member) => (
            <div
              key={member.id}
              className="rounded-[28px] bg-[var(--color-lavender)]/60 border border-[var(--color-border)] p-6 flex flex-col items-center text-center relative hover:bg-white hover:shadow-md transition-all h-full"
            >
              <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-sm mb-5 mt-2 bg-[var(--color-blush)]">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="160px"
                  className="object-cover object-top"
                />
              </div>

              <h3 className="font-display-title text-xl font-semibold text-[var(--color-plum)]">
                {member.name}
              </h3>
              <p className="text-sm text-[var(--color-text)] mt-1">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href={data.bottomCtaHref}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--color-plum)] hover:bg-[var(--color-plum-light)] text-white pl-6 pr-2 py-2 font-medium text-sm transition-colors"
          >
            <span>{data.bottomCtaLabel}</span>
            <span className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center">
              <FiArrowUpRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

