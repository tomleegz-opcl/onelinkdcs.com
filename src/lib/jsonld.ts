import { absoluteUrl, officePhone, officePostalAddress, sameAs } from '../config';
import type { Faq } from '../content/types';

const homePath = '/zh-hk/';

export function organizationId(): string {
  return `${absoluteUrl(homePath)}#organization`;
}

export function websiteId(): string {
  return `${absoluteUrl(homePath)}#website`;
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organizationNode(description: string, localePath: string) {
  const contactUrl = absoluteUrl(`/${localePath}/contact/`);
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': organizationId(),
    name: 'ONE LINK Data Centre Service',
    legalName: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED',
    alternateName: ['ONE LINK Data Centre Service', 'ONE LINK DCS', 'ONE LINK'],
    brand: { '@type': 'Brand', name: 'ONE LINK Data Centre Service' },
    url: absoluteUrl(homePath),
    logo: absoluteUrl('/logo.svg'),
    image: absoluteUrl('/og.png'),
    telephone: officePhone.schema,
    sameAs: [...sameAs],
    address: {
      '@type': 'PostalAddress',
      ...officePostalAddress,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: officePhone.schema,
      url: contactUrl,
      availableLanguage: ['zh-HK', 'zh-CN', 'en'],
    },
    availableLanguage: ['zh-HK', 'zh-CN', 'en'],
    description,
    // Hong Kong and Asia. Do not narrow this to Hong Kong only.
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Hong Kong' },
      { '@type': 'Place', name: 'Asia' },
    ],
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': websiteId(),
    url: absoluteUrl(homePath),
    name: 'ONE LINK Data Centre Service',
    inLanguage: ['zh-HK', 'zh-CN', 'en'],
    publisher: { '@id': organizationId() },
  };
}

export function breadcrumbNode(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqNode(
  faqs: Faq[],
  page?: { url: string; inLanguage: string; name: string },
) {
  return {
    '@type': 'FAQPage',
    ...(page
      ? {
          url: page.url,
          inLanguage: page.inLanguage,
          name: page.name,
        }
      : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

export function serviceNode(input: { name: string; description: string; url: string; serviceType: string }) {
  return {
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: input.url,
    provider: { '@id': organizationId() },
    // Hong Kong and Asia. Do not narrow this to Hong Kong only.
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Hong Kong' },
      { '@type': 'Place', name: 'Asia' },
    ],
  };
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
