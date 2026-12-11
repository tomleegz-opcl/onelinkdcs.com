import { absoluteUrl, officePhone, officePostalAddress } from '../config';
import type { Faq } from '../content/types';

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organizationNode(description: string) {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${absoluteUrl('/')}#organization`,
    name: 'ONE LINK Data Centre Service',
    legalName: 'ONE LINK Data Centre Service Limited',
    alternateName: 'ONE LINK',
    url: absoluteUrl('/'),
    parentOrganization: [
      {
        '@type': 'Organization',
        name: '深圳網度科技有限公司',
        alternateName: 'Shenzhen Vode Communications Co., Ltd.',
      },
      {
        '@type': 'Organization',
        name: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED',
        alternateName: 'ONE LINK (HK) Technology Co., Limited',
      },
    ],
    logo: absoluteUrl('/logo.svg'),
    telephone: officePhone.schema,
    address: {
      '@type': 'PostalAddress',
      ...officePostalAddress,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: absoluteUrl('/zh-hk/contact/'),
    },
    description,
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
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Hong Kong' },
      { '@type': 'Place', name: 'Asia' },
    ],
  };
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
