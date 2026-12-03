import { FiActivity, FiCircle, FiHeart, FiSun } from 'react-icons/fi';
import { MarqueeData, MarqueeItem } from '@/types/templates.types';

interface MarqueeProps {
  data: MarqueeData;
}

function renderMarqueeIcon(key: MarqueeItem['iconKey']) {
  if (key === 'petri') return <FiCircle className="w-7 h-7" />;
  if (key === 'dna') return <FiActivity className="w-7 h-7" />;
  if (key === 'flask') return <FiSun className="w-7 h-7" />;
  return <FiHeart className="w-7 h-7" />;
}

export function Marquee({ data }: MarqueeProps) {
  const repeated = [...data.items, ...data.items];

  return (
    <section id={data.id} aria-label="Clinic highlights" className="w-full py-6 lg:py-8 overflow-hidden">
      <div className="animate-marquee items-center gap-8 sm:gap-12">
        {repeated.map((item, idx) => (
          <div key={`${item.text}-${idx}`} className="flex items-center gap-8 sm:gap-12 shrink-0">
            <span
              className="font-display-title text-3xl sm:text-5xl font-bold tracking-tight whitespace-nowrap"
              style={
                item.outlined
                  ? {
                      color: 'transparent',
                      WebkitTextStroke: '1.5px var(--color-plum)',
                    }
                  : { color: 'var(--color-plum)' }
              }
            >
              {item.text}
            </span>
            <span className="text-[var(--color-primary)] shrink-0">
              {renderMarqueeIcon(item.iconKey)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

