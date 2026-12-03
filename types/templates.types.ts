export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeaderData {
  logoLight: string;
  logoDark: string;
  logoAlt: string;
  brandName: string;
  navLinks: NavLinkItem[];
  phoneLabel: string;
  phoneNumber: string;
  phoneHref: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroDoctorCard {
  name: string;
  role: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface HeroData {
  id: string;
  headingLine1: string;
  headingLine2: string;
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
  doctorCard: HeroDoctorCard;
}

export interface AboutFeatureItem {
  iconKey: 'family' | 'ethics' | 'care' | 'lab';
  title: string;
  description: string;
}

export interface AboutUsData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  experienceNumber: string;
  experienceLabel: string;
  images: {
    main: string;
    mainAlt: string;
    topRight: string;
    topRightAlt: string;
    bottomRight: string;
    bottomRightAlt: string;
  };
  features: AboutFeatureItem[];
  contactLabel: string;
  phoneNumber: string;
  phoneHref: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  iconKey: 'ivf' | 'iui' | 'egg' | 'genetics';
  bullets: string[];
  linkLabel: string;
  linkHref: string;
}

export interface ServicesData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  items: ServiceItem[];
  bottomNote: string;
  bottomCtaLabel: string;
  bottomCtaHref: string;
}

export interface WhyChooseFeature {
  title: string;
  description: string;
  iconKey: 'modern' | 'patient' | 'holistic' | 'tech';
}

export interface WhyChooseUsData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  centerImage: string;
  centerImageAlt: string;
  leftFeatures: WhyChooseFeature[];
  rightFeatures: WhyChooseFeature[];
  statValue: string;
  statLabel: string;
  ctaLabel: string;
  ctaHref: string;
  babyImage: string;
  babyImageAlt: string;
}

export interface MarqueeItem {
  text: string;
  outlined: boolean;
  iconKey: 'petri' | 'dna' | 'flask' | 'heart';
}

export interface MarqueeData {
  id: string;
  items: MarqueeItem[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  iconKey: 'consult' | 'monitor' | 'assess' | 'test';
}

export interface ProcessData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  steps: ProcessStep[];
  bottomCaption: string;
  bottomCtaLabel: string;
  bottomCtaHref: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
}

export interface TeamData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  members: TeamMember[];
  bottomCtaLabel: string;
  bottomCtaHref: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactData {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  phoneLabel: string;
  phoneNumber: string;
  phoneHref: string;
  emailLabel: string;
  emailAddress: string;
  emailHref: string;
  addressLabel: string;
  addressText: string;
  formTitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
}

export interface FooterLinkColumn {
  title: string;
  links: NavLinkItem[];
}

export interface FooterData {
  logoWhite: string;
  logoAlt: string;
  columns: FooterLinkColumn[];
  contactTitle: string;
  address: string;
  phoneNumber: string;
  phoneHref: string;
  emailAddress: string;
  emailHref: string;
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterSuccess: string;
  copyrightText: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface IvfCentreSections {
  Header: { variants: { IvfCentreHeader4: HeaderData } };
  Hero: { variants: { IvfCentreHero4: HeroData } };
  AboutUs: { variants: { IvfCentreAboutUs4: AboutUsData } };
  Services: { variants: { IvfCentreServices4: ServicesData } };
  WhyChooseUs: { variants: { IvfCentreWhyChooseUs4: WhyChooseUsData } };
  Marquee: { variants: { IvfCentreMarquee4: MarqueeData } };
  Process: { variants: { IvfCentreProcess4: ProcessData } };
  Team: { variants: { IvfCentreTeam4: TeamData } };
  Testimonials: { variants: { IvfCentreTestimonials4: TestimonialsData } };
  Faq: { variants: { IvfCentreFaq4: FaqData } };
  Contact: { variants: { IvfCentreContact4: ContactData } };
}

export interface PageComponentRef {
  key: keyof IvfCentreSections;
  component: string;
}

export interface IvfCentreTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    IvfCentre: {
      sections: IvfCentreSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
