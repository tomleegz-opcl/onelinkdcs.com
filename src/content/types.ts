import type {
  ActiveLocationId,
  BrandId,
  FacilityBrandGroupId,
  FacilityBrandId,
  LandingSlug,
  LocationId,
  ServiceGroupId,
  ServiceSlug,
} from '../data/catalog';

export interface Card {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface ProseSection {
  heading: string;
  paragraphs: string[];
}

export type PrivacyBlock =
  | { kind: 'p'; text: string }
  | { kind: 'link'; before: string; label: string; href: string; after: string }
  | { kind: 'ul'; items: string[] };

export interface PrivacySection {
  heading: string;
  blocks: PrivacyBlock[];
}

export interface ServiceCopy {
  name: string;
  menu: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  keywords?: string;
  lead: string;
  highlights: Card[];
  sections: ProseSection[];
  stepsTitle: string;
  steps: Step[];
  faqs: Faq[];
}

export interface LandingCopy {
  name: string;
  menu: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  eyebrow: string;
  title: string;
  answer: string;
  lead: string;
  highlights: Card[];
  sections: ProseSection[];
  brandsTitle: string;
  brandsLead: string;
  arrangementTitle: string;
  arrangement: string[];
  faqs: Faq[];
}

export interface BrandCopy {
  name: string;
  /** Extra line under the name. Empty when the card is only the bilingual name. */
  short: string;
}

/** Text-only card. No model list and no authorisation claim. */
export interface FacilityBrandCopy {
  name: string;
  short: string;
}

export interface LocationCopy {
  name: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  sections: ProseSection[];
  faqs: Faq[];
}

export interface IntroVideoCopy {
  eyebrow: string;
  title: string;
  lead: string;
  pendingFile: string;
  pendingYoutube: string;
  play: string;
  captions: string;
}

export interface Dict {
  introVideo: IntroVideoCopy;
  meta: {
    siteName: string;
    legalName: string;
    description: string;
  };
  nav: {
    primary: string;
    home: string;
    services: string;
    industries: string;
    capabilities: string;
    projects: string;
    brands: string;
    locations: string;
    eosl: string;
    faq: string;
    maintenance: string;
    about: string;
    contact: string;
    menu: string;
    language: string;
  };
  actions: {
    contact: string;
    eosl: string;
    allServices: string;
    discuss: string;
  };
  footer: {
    blurb: string;
    services: string;
    maintenance: string;
    company: string;
    contact: string;
    inquiry: string;
    rights: string;
    region: string;
    privacy: string;
  };
  form: {
    name: string;
    company: string;
    email: string;
    phone: string;
    topic: string;
    message: string;
    equipment: string;
    city: string;
    window: string;
    submitInquiry: string;
    submitEosl: string;
    required: string;
    honeypot: string;
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    topics: { value: string; label: string }[];
  };
  sla: {
    heading: string;
    intro: string;
    package: string;
    hours: string;
    response: string;
    rows: { code: string; hours: string; response: string }[];
    footnote: string;
  };
  advantages: Card[];
  home: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    lifecycleTitle: string;
    lifecycleLead: string;
    hkTitle: string;
    hkLead: string;
    whyTitle: string;
    whyBody: string;
    brandsTitle: string;
    brandsLead: string;
    audiencesTitle: string;
    audiences: Card[];
    faqTitle: string;
    faqs: Faq[];
    ctaTitle: string;
    ctaBody: string;
  };
  servicesIndex: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    path: string;
    groups: Record<ServiceGroupId, { title: string; text: string }>;
  };
  services: Record<ServiceSlug, ServiceCopy>;
  landingIndex: {
    title: string;
    lead: string;
  };
  landing: Record<LandingSlug, LandingCopy>;
  brandsPage: {
    seoTitle: string;
    seoDescription: string;
    keywords: string;
    eyebrow: string;
    title: string;
    lead: string;
    jump: string;
    disclaimer: string;
    itTitle: string;
    itLead: string;
    facilityTitle: string;
    facilityLead: string;
    facilityGroups: Record<FacilityBrandGroupId, string>;
    brandsMore: string;
    hpeLink: string;
  };
  brands: Record<BrandId, BrandCopy>;
  facilityBrands: Record<FacilityBrandId, FacilityBrandCopy>;
  locationsIndex: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    activeLabel: string;
    plannedLabel: string;
    plannedNote: string;
    view: string;
  };
  marketNames: Record<LocationId, string>;
  locations: Record<ActiveLocationId, LocationCopy>;
  eosl: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    points: Card[];
    expectTitle: string;
    expect: string[];
    formTitle: string;
    formLead: string;
    faqs: Faq[];
  };
  faqPage: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    jump: string;
    viewDetails: string;
    ctaTitle: string;
    ctaBody: string;
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    jvTitle: string;
    jvBody: string;
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: string;
    valuesTitle: string;
    values: Card[];
    audiencesTitle: string;
    audiences: Card[];
    pathTitle: string;
    pathLead: string;
    path: Step[];
    regionTitle: string;
    regionBody: string;
  };
  contact: {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    officeTitle: string;
    phoneLabel: string;
    addressLabel: string;
    warehouseLabel: string;
    reply: string;
    thanksTitle: string;
    thanksBody: string;
    thanksBack: string;
  };
  privacy: {
    seoTitle: string;
    seoDescription: string;
    title: string;
    updated: string;
    sections: PrivacySection[];
    contactHeading: string;
    contactLead: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
  crumbs: {
    home: string;
    services: string;
    locations: string;
    brands: string;
    faq: string;
    maintenance: string;
  };
}
