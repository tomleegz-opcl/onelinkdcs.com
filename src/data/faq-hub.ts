import type { Dict, Faq } from '../content/types';
import type { ServiceSlug } from './catalog';

/** Hub order follows the published FAQ draft: seven service pages, then two EOSL pages. */
export const faqHubServiceSlugs = [
  'testing-commissioning',
  'white-space-fit-out',
  'it-ai-deployment',
  'facilities-management',
  'it-managed-services',
  'critical-facilities-maintenance',
  'it-hardware-maintenance',
] as const satisfies readonly ServiceSlug[];

export interface FaqHubGroup {
  id: string;
  title: string;
  path: string;
  faqs: Faq[];
}

export function faqHubGroups(dict: Dict): FaqHubGroup[] {
  return [
    ...faqHubServiceSlugs.map((slug) => ({
      id: slug,
      title: dict.services[slug].name,
      path: `services/${slug}`,
      faqs: dict.services[slug].faqs,
    })),
    {
      id: 'eosl-end-of-support-maintenance',
      title: dict.landing['eosl-end-of-support-maintenance'].title,
      path: 'maintenance/eosl-end-of-support-maintenance',
      faqs: dict.landing['eosl-end-of-support-maintenance'].faqs,
    },
    {
      id: 'eosl-health-check',
      title: dict.eosl.title,
      path: 'eosl-health-check',
      faqs: dict.eosl.faqs,
    },
  ];
}

export function faqHubFaqs(dict: Dict): Faq[] {
  return faqHubGroups(dict).flatMap((group) => group.faqs);
}
