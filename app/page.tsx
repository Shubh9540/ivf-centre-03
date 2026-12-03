import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { IvfCentreTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Marquee } from '@/components/sections/Marquee';
import { Process } from '@/components/sections/Process';
import { Team } from '@/components/sections/Team';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as IvfCentreTemplateData;
  const sections = data.categories.IvfCentre.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.IvfCentreHero4} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.IvfCentreAboutUs4} />,
    Services: <Services data={sections.Services.variants.IvfCentreServices4} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.IvfCentreWhyChooseUs4} />,
    Marquee: <Marquee data={sections.Marquee.variants.IvfCentreMarquee4} />,
    Process: <Process data={sections.Process.variants.IvfCentreProcess4} />,
    Team: <Team data={sections.Team.variants.IvfCentreTeam4} />,
    Testimonials: <Testimonials data={sections.Testimonials.variants.IvfCentreTestimonials4} />,
    Faq: <Faq data={sections.Faq.variants.IvfCentreFaq4} />,
    Contact: <Contact data={sections.Contact.variants.IvfCentreContact4} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
