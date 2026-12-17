import type { Dict, ServiceCopy } from '../types';

function page(input: {
  name: string;
  menu: string;
  eyebrow: string;
  title: string;
  lead: string;
  scope: string[];
  sections?: ServiceCopy['sections'];
}): ServiceCopy {
  return {
    name: input.name,
    menu: input.menu,
    seoTitle: `${input.name} | ONE LINK`,
    seoDescription: input.lead,
    eyebrow: input.eyebrow,
    title: input.title,
    lead: input.lead,
    highlights: input.scope.slice(0, 4).map((item) => ({ title: item, text: 'Included where the contract says so.' })),
    sections: input.sections ?? [],
    stepsTitle: 'Scope',
    steps: input.scope.map((item) => ({ title: item, text: 'Part of the work this service can cover.' })),
    faqs: [
      { q: 'How is the scope set?', a: 'The list on this page is the starting point. The contract states the actual scope.' },
      { q: 'How do we enquire?', a: 'Use the contact form on this website.' },
    ],
  };
}

const technical = 'Technical & Project Services';
const operations = 'Managed Operations Services';
const assets = 'Maintenance & Asset Services';

export const services: Dict['services'] = {
  'testing-commissioning': page({
    name: 'Testing & Commissioning',
    menu: 'Testing & Commissioning',
    eyebrow: technical,
    title: 'Testing & Commissioning',
    lead: 'Equipment testing, system acceptance and operational-readiness support for data centres that are being built, expanded or upgraded, so the infrastructure meets the project requirements and can be handed to the operations team.',
    scope: [
      'T&C planning and coordination',
      'Equipment functional testing',
      'System integration testing',
      'Integrated systems test support',
      'Defect and punch-list management',
      'Testing documentation',
      'Operational readiness and handover',
    ],
  }),
  'white-space-fit-out': page({
    name: 'White Space Fit-out & Structured Cabling',
    menu: 'White Space & Cabling',
    eyebrow: technical,
    title: 'White Space Fit-out & Structured Cabling',
    lead: 'In-hall infrastructure, equipment installation and structured cabling for data centre operators and enterprise customers, aligned to hall delivery and expansion.',
    scope: [
      'Rack installation and configuration',
      'Aisle containment',
      'Rack PDU installation',
      'Cable management systems',
      'Fibre and copper cabling',
      'Cross-connect installation',
      'Cabling testing and labelling',
      'White space expansion and retrofit',
    ],
  }),
  'it-ai-deployment': page({
    name: 'IT & AI Infrastructure Deployment',
    menu: 'IT & AI Deployment',
    eyebrow: technical,
    title: 'IT & AI Infrastructure Deployment',
    lead: 'IT equipment installation, system deployment, network connection and test handover for conventional data centres and AI compute platforms, so infrastructure can enter service sooner.',
    scope: [
      'Server and storage deployment',
      'Rack and stack',
      'Network equipment deployment',
      'GPU server installation and deployment',
      'AI compute cluster deployment support',
      'High-speed compute network deployment support',
      'Liquid-cooling equipment installation support',
      'Equipment testing and handover',
    ],
  }),
  'facilities-management': page({
    name: 'Facilities Management',
    menu: 'Facilities Management',
    eyebrow: operations,
    title: 'Data Centre Facilities Management',
    lead: 'Managed operations and on-site cover for critical data centre facilities, using stated operating procedures, a technical team and service-level management.',
    scope: [
      'Operational mobilisation and service takeover',
      'Round-the-clock facilities operations',
      'Routine inspection and facility monitoring',
      'Preventive maintenance management',
      'Standard, maintenance and emergency procedure management',
      'Fault and incident management',
      'OEM and specialist subcontractor management',
      'Energy and operations improvement',
      'Service-level and performance management',
    ],
  }),
  'it-managed-services': page({
    name: 'IT Managed Services & Technical Support',
    menu: 'IT Managed Services',
    eyebrow: operations,
    title: 'IT Managed Services & Technical Support',
    lead: 'IT operations, resident technicians and on-demand site support for data centre operators, carriers and enterprise customers, scaled to the operation.',
    scope: [
      'Dedicated IT operations team',
      'Outsourced IT technicians',
      'Remote Hands and Smart Hands',
      'Server and network equipment operations',
      'AI compute equipment operations support',
      'Fault diagnosis and handling',
      'Moves, adds and changes',
      'IT asset inventory and management',
    ],
  }),
  'critical-facilities-maintenance': page({
    name: 'Critical Facilities Maintenance',
    menu: 'Critical Facilities Maintenance',
    eyebrow: assets,
    title: 'Critical Facilities Maintenance',
    lead: 'Planned maintenance, fault repair and parts replacement for critical data centre mechanical and electrical plant, drawing on OEM and specialist maintenance resources.',
    scope: [
      'High and low voltage power distribution',
      'UPS and battery systems',
      'Standby generators',
      'Chillers, precision cooling and cooling systems',
      'Fire protection and detection',
      'Water services and leak detection',
      'BMS, DCIM and environmental monitoring',
      'Liquid cooling and CDU maintenance support',
    ],
    sections: [{
      heading: 'Three arrangements',
      paragraphs: [
        'Facilities management only, critical plant maintenance only, or both together. Many customers keep their own operations team and outsource maintenance.',
      ],
    }],
  }),
  'it-hardware-maintenance': page({
    name: 'IT Hardware Maintenance & Spare Parts',
    menu: 'IT Hardware Maintenance',
    eyebrow: assets,
    title: 'IT Hardware Maintenance & Spare Parts',
    lead: 'Third-party maintenance, spare parts and lifecycle support for multi-vendor IT equipment, so customers can keep equipment in service and manage IT operating cost.',
    scope: [
      'Third-party maintenance',
      'Multi-vendor technical support',
      'Server, storage and network maintenance',
      'GPU equipment maintenance',
      'Spare parts supply and inventory',
      'End-of-service-life equipment support',
      'Repair and parts replacement',
      'IT equipment rental',
      'Decommissioning and asset disposal support',
    ],
    sections: [{
      heading: 'Hong Kong maintenance arrangements',
      paragraphs: [
        'Contracted parts are held in Hong Kong. Where the service level includes attendance, an engineer is on site in Hong Kong within two to four hours.',
        'A failed drive can stay on your site and does not have to leave the building. ONE LINK will take out appropriate commercial insurance for its maintenance services.',
        'Service levels include 5×8 next business day, 7×24×4, or a custom window written for the site. Onsite coverage is agreed in each customer’s contract. Contact us to discuss your sites.',
      ],
    }],
  }),
};
