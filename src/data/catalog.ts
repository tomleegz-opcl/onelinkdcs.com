/** Slugs shared by every language. Copy lives in src/content/<locale>/. */

export const serviceSlugs = [
  'operations-and-maintenance',
  'infrastructure-maintenance',
  'maintenance-and-spare-parts',
  'gpu-compute-repair',
  'equipment-rental',
  'technical-support',
  'gpu-full-stack-delivery',
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceGroups = [
  { id: 'operate', slugs: ['operations-and-maintenance'] },
  {
    id: 'maintain',
    slugs: [
      'infrastructure-maintenance',
      'maintenance-and-spare-parts',
      'gpu-compute-repair',
      'equipment-rental',
      'technical-support',
    ],
  },
  { id: 'deliver', slugs: ['gpu-full-stack-delivery'] },
] as const satisfies readonly { id: string; slugs: readonly ServiceSlug[] }[];

export type ServiceGroupId = (typeof serviceGroups)[number]['id'];

export const slaServiceSlugs = [
  'maintenance-and-spare-parts',
  'technical-support',
] as const satisfies readonly ServiceSlug[];

export const brandIds = [
  'cisco',
  'huawei',
  'h3c',
  'dell',
  'lenovo',
  'inspur',
  'fortinet',
  'dell-emc',
  'juniper',
  'netapp',
  'f5',
] as const;

export type BrandId = (typeof brandIds)[number];

/** Power and cooling brands. Separate from the IT equipment list. */
export const facilityBrandIds = ['vertiv', 'schneider-apc', 'eaton', 'huawei-digital-power'] as const;

export type FacilityBrandId = (typeof facilityBrandIds)[number];

export const locationIds = [
  'hong-kong',
  'singapore',
  'malaysia',
  'thailand',
  'vietnam',
  'indonesia',
  'philippines',
] as const;

export type LocationId = (typeof locationIds)[number];

/** Locations that have a detail page. Set a market to active by adding its id here and its copy under content locations. */
export const activeLocationIds = ['hong-kong'] as const satisfies readonly LocationId[];

export type ActiveLocationId = (typeof activeLocationIds)[number];

export function isServiceSlug(value: string | undefined): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value ?? '');
}

export function isActiveLocation(value: string | undefined): value is ActiveLocationId {
  return (activeLocationIds as readonly string[]).includes(value ?? '');
}
