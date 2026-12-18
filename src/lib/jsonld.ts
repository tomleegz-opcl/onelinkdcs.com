import { absoluteUrl, officePhone, officePostalAddress, sameAs } from '../config';
import type { Faq } from '../content/types';

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organizationNode(description: string) {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${absoluteUrl('/')}#organization`,
    name: 'ONE LINK Data Centre Service',
    legalName: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED',
    alternateName: ['ONE LINK Data Centre Service', 'ONE LINK DCS', 'ONE LINK'],
    brand: { '@type': 'Brand', name: 'ONE LINK Data Centre Service' },
    url: absoluteUrl('/'),
    logo: absoluteUrl('/logo.svg'),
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
      url: absoluteUrl('/zh-hk/contact/'),
    },
    description,
    // Hong Kong and Asia. Do not narrow this to Hong Kong only.
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Hong Kong' },
      { '@type': 'Place', name: 'Asia' },
    ],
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

export function faqNode(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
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
    provider: { '@id': `${absoluteUrl('/')}#organization` },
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
