/** Slugs shared by every language. Copy lives in src/content/<locale>/. */

export const serviceSlugs = [
  'testing-commissioning',
  'white-space-fit-out',
  'it-ai-deployment',
  'facilities-management',
  'it-managed-services',
  'critical-facilities-maintenance',
  'it-hardware-maintenance',
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceGroups = [
  {
    id: 'technical',
    slugs: ['testing-commissioning', 'white-space-fit-out', 'it-ai-deployment'],
  },
  {
    id: 'operations',
    slugs: ['facilities-management', 'it-managed-services'],
  },
  {
    id: 'assets',
    slugs: ['critical-facilities-maintenance', 'it-hardware-maintenance'],
  },
] as const satisfies readonly { id: string; slugs: readonly ServiceSlug[] }[];

export type ServiceGroupId = (typeof serviceGroups)[number]['id'];

export const slaServiceSlugs = ['it-hardware-maintenance'] as const satisfies readonly ServiceSlug[];

/** Old paths that must keep resolving. Values are locale-less paths. */
export const legacyRedirects: Record<string, string> = {
  'services/operations-and-maintenance': 'services/facilities-management',
  'services/technical-support': 'services/it-managed-services',
  'services/infrastructure-maintenance': 'services/critical-facilities-maintenance',
  'services/gpu-full-stack-delivery': 'services/it-ai-deployment',
  'services/maintenance-and-spare-parts': 'services/it-hardware-maintenance',
  'services/gpu-compute-repair': 'services/it-hardware-maintenance',
  'services/equipment-rental': 'services/it-hardware-maintenance',
  locations: 'contact',
  'locations/hong-kong': 'contact',
};

export const landingSlugs = [
  'third-party-maintenance-hong-kong',
  'eosl-end-of-support-maintenance',
  'server-maintenance',
  'storage-maintenance',
  'network-firewall-maintenance',
  'onsite-parts-replacement',
  'hardware-support-contract-sla',
  'gpu-equipment-maintenance',
  'hpe-maintenance',
] as const;

export type LandingSlug = (typeof landingSlugs)[number];

export const brandIds = [
  'cisco',
  'huawei',
  'h3c',
  'dell',
  'hpe',
  'lenovo',
  'inspur',
  'fortinet',
  'dell-emc',
  'juniper',
  'netapp',
  'f5',
] as const;

export type BrandId = (typeof brandIds)[number];

/** Infrastructure brands, grouped. Separate from the IT equipment list. */
export const facilityBrandGroups = [
  {
    id: 'ups-power',
    ids: [
      'vertiv',
      'schneider-apc',
      'eaton',
      'huawei-digital-power',
      'delta',
      'abb',
      'socomec',
      'riello',
      'legrand',
    ],
  },
  {
    id: 'precision-cooling',
    ids: ['stulz', 'mitsubishi-electric', 'daikin', 'envicool', 'airedale', 'rittal'],
  },
  {
    id: 'diesel-generators',
    ids: ['cummins', 'caterpillar', 'mtu', 'kohler', 'perkins'],
  },
] as const;

export type FacilityBrandGroupId = (typeof facilityBrandGroups)[number]['id'];
export type FacilityBrandId = (typeof facilityBrandGroups)[number]['ids'][number];

export const facilityBrandIds = facilityBrandGroups.flatMap((group) => group.ids) as readonly FacilityBrandId[];

/** A short home strip. The full lists live on the Brands page. */
export const homeBrandIds = ['cisco', 'huawei', 'h3c', 'dell', 'hpe', 'lenovo', 'fortinet'] as const satisfies readonly BrandId[];

export const homeFacilityBrandIds = ['vertiv', 'schneider-apc', 'stulz', 'daikin', 'cummins', 'caterpillar'] as const satisfies readonly FacilityBrandId[];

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

export function isLandingSlug(value: string | undefined): value is LandingSlug {
  return (landingSlugs as readonly string[]).includes(value ?? '');
}

export function isActiveLocation(value: string | undefined): value is ActiveLocationId {
  return (activeLocationIds as readonly string[]).includes(value ?? '');
}
