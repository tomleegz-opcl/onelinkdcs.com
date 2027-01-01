import type { Dict, ServiceCopy } from '../types';

function page(input: {
  name: string;
  menu: string;
  eyebrow: string;
  title: string;
  lead: string;
  seoTitle: string;
  seoDescription: string;
  serviceType: string;
  scope: string[];
  faqs: ServiceCopy['faqs'];
  sections?: ServiceCopy['sections'];
}): ServiceCopy {
  return {
    name: input.name,
    menu: input.menu,
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    serviceType: input.serviceType,
    eyebrow: input.eyebrow,
    title: input.title,
    lead: input.lead,
    highlights: input.scope.slice(0, 4).map((item) => ({ title: item, text: 'Included where the contract says so.' })),
    sections: input.sections ?? [],
    stepsTitle: 'Scope',
    steps: input.scope.map((item) => ({ title: item, text: 'Part of the work this service can cover.' })),
    faqs: input.faqs,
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
    seoTitle: 'Hong Kong Data Centre Testing & Commissioning | ONE LINK',
    seoDescription:
      'Testing and commissioning in Hong Kong for new, expanding and upgraded data centres, from equipment tests through handover to operations.',
    serviceType: 'Data centre testing and commissioning in Hong Kong',
    scope: [
      'T&C planning and coordination',
      'Equipment functional testing',
      'System integration testing',
      'Integrated systems test support',
      'Defect and punch-list management',
      'Testing documentation',
      'Operational readiness and handover',
    ],
    faqs: [
      {
        q: 'Which companies provide data centre testing and commissioning in Hong Kong?',
        a: 'ONE LINK Data Centre Service provides equipment testing, system acceptance and operational-readiness support for data centres in Hong Kong that are being built, expanded or upgraded, so the infrastructure meets the project requirements and can be handed to the operations team.',
      },
      {
        q: 'What does data centre testing and commissioning include?',
        a: 'Work that can be agreed includes T&C planning and coordination, equipment functional testing, system integration testing, integrated systems test support, defect and punch-list management, testing documentation, and operational readiness and handover. The contract states the actual scope.',
      },
      {
        q: 'Does an expanded or upgraded data centre need testing and commissioning again?',
        a: "ONE LINK's testing and commissioning service covers data centres that are being built, expanded or upgraded. Whether it is needed, and the test scope, depend on the project requirements and the contract.",
      },
      {
        q: 'How is a data centre handed over to the operations team after testing?',
        a: 'The scope includes testing documentation and operational readiness and handover, so the data centre can be handed to the operations team.',
      },
      {
        q: 'How can I enquire about testing and commissioning?',
        a: 'Use the contact form at https://www.onelinkdcs.com/en/contact/ or call the office on +852 2138 9377.',
      },
    ],
  }),
  'white-space-fit-out': page({
    name: 'White Space Fit-out & Structured Cabling',
    menu: 'White Space & Cabling',
    eyebrow: technical,
    title: 'White Space Fit-out & Structured Cabling',
    lead: 'In-hall infrastructure, equipment installation and structured cabling for data centre operators and enterprise customers, aligned to hall delivery and expansion.',
    seoTitle: 'Hong Kong White Space Fit-out & Structured Cabling | ONE LINK',
    seoDescription:
      'White-space fit-out and structured cabling in Hong Kong: racks, containment, power and fibre or copper for hall delivery and expansion.',
    serviceType: 'Data centre white-space fit-out and structured cabling in Hong Kong',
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
    faqs: [
      {
        q: 'Who does data centre white space fit-out in Hong Kong?',
        a: 'ONE LINK Data Centre Service provides in-hall infrastructure, equipment installation and structured cabling for data centre operators and enterprise customers in Hong Kong, aligned to hall delivery and expansion.',
      },
      {
        q: 'What is included in white space fit-out and structured cabling?',
        a: 'Work that can be agreed includes rack installation and configuration, aisle containment, rack PDU installation, cable management systems, fibre and copper cabling, cross-connect installation, cabling testing and labelling, and white space expansion and retrofit. The contract states the actual scope.',
      },
      {
        q: 'Can data centre expansion or retrofit work be outsourced?',
        a: "Yes. ONE LINK's scope includes white space expansion and retrofit, delivered as a project with engineering and delivery resources according to the project requirements.",
      },
      {
        q: 'Is cabling tested after installation?',
        a: 'The scope includes cabling testing and labelling. Whether it is included is stated in the contract.',
      },
      {
        q: 'Who is the fit-out service for?',
        a: 'It is mainly for data centre operators and enterprise customers, aligned to hall delivery and expansion.',
      },
    ],
  }),
  'it-ai-deployment': page({
    name: 'IT & AI Infrastructure Deployment',
    menu: 'IT & AI Deployment',
    eyebrow: technical,
    title: 'IT & AI Infrastructure Deployment',
    lead: 'IT equipment installation, system deployment, network connection and test handover for conventional data centres and AI compute platforms, so infrastructure can enter service sooner.',
    seoTitle: 'Hong Kong IT & AI Infrastructure Deployment | GPU Servers | ONE LINK',
    seoDescription:
      'IT and AI deployment in Hong Kong: server, storage, network and GPU server installation, connection and test handover.',
    serviceType: 'IT and AI infrastructure deployment in Hong Kong',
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
    faqs: [
      {
        q: 'Which companies can install and deploy GPU servers in Hong Kong?',
        a: 'ONE LINK Data Centre Service provides IT and AI infrastructure deployment, including GPU server installation and deployment, AI compute cluster deployment support, and high-speed compute network deployment support.',
      },
      {
        q: 'What does IT and AI infrastructure deployment include?',
        a: 'Work that can be agreed includes server and storage deployment, rack and stack, network equipment deployment, GPU server installation and deployment, AI compute cluster deployment support, high-speed compute network deployment support, liquid-cooling equipment installation support, and equipment testing and handover. The contract states the actual scope.',
      },
      {
        q: 'Is deployment for AI compute platforms different from conventional data centres?',
        a: 'ONE LINK provides IT equipment installation, system deployment, network connection and test handover for both conventional data centres and AI compute platforms. For AI compute platforms, the work that can be agreed also includes AI compute cluster deployment support, high-speed compute network deployment support, and liquid-cooling equipment installation support.',
      },
      {
        q: 'Can hardware vendors or system integrators use a local team for installation in Hong Kong?',
        a: 'Yes. The Industry Solutions page lists equipment vendors and system integrators among the customers served, matched to local installation, testing, equipment deployment and after-sales service.',
      },
      {
        q: 'Is equipment tested and handed over after deployment?',
        a: 'Yes. The scope includes equipment testing and handover. Whether it is included is stated in the contract.',
      },
    ],
  }),
  'facilities-management': page({
    name: 'Facilities Management',
    menu: 'Data Centre Facilities Management',
    eyebrow: operations,
    title: 'Data Centre Facilities Management',
    lead: 'Managed operations and on-site cover for critical data centre facilities, using stated operating procedures, a technical team and service-level management.',
    seoTitle: 'Hong Kong Data Centre Facilities Management (FM) & Resident Ops | ONE LINK',
    seoDescription:
      'Data centre facilities management in Hong Kong: resident operations, routine plant inspections, incident handling and SLA management.',
    serviceType: 'Data centre facilities management in Hong Kong',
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
    faqs: [
      {
        q: 'Which companies provide outsourced data centre facilities management in Hong Kong?',
        a: 'ONE LINK Data Centre Service provides managed operations and on-site cover for critical data centre facilities, using stated operating procedures, a technical team and service-level management.',
      },
      {
        q: 'What does data centre facilities management include?',
        a: 'Work that can be agreed includes operational mobilisation and service takeover, round-the-clock facilities operations, routine inspection and facility monitoring, preventive maintenance management, standard, maintenance and emergency procedure management, fault and incident management, OEM and specialist subcontractor management, energy and operations improvement, and service-level and performance management. The contract states the actual scope.',
      },
      {
        q: 'Can we outsource facilities operations only and arrange maintenance separately?',
        a: 'Yes. ONE LINK offers three arrangements: facilities management only, critical plant maintenance only, or both together.',
      },
      {
        q: 'What happens first when a provider takes over an operating data centre?',
        a: 'The scope includes operational mobilisation and service takeover. According to the service process on the About page, the first step is assessment: understanding the use and capacity needs and assessing the current state of the power, cooling, fire protection and water systems.',
      },
      {
        q: 'Does facilities management include operations reports?',
        a: 'Yes. According to the service process on the About page, the operations stage provides facility and IT operations, on-site maintenance services and monthly operations reports.',
      },
    ],
  }),
  'it-managed-services': page({
    name: 'IT Managed Services & Technical Support',
    menu: 'IT Managed Services',
    eyebrow: operations,
    title: 'IT Managed Services & Technical Support',
    lead: 'IT operations, resident technicians and on-demand site support for data centre operators, carriers and enterprise customers, scaled to the operation.',
    seoTitle: 'Hong Kong IT Managed Services & Remote Hands | ONE LINK',
    seoDescription:
      'IT managed services in Hong Kong: resident technicians, Remote Hands, fault handling and IT asset inventory for data centre sites.',
    serviceType: 'IT managed services and onsite technical support in Hong Kong',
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
    faqs: [
      {
        q: 'Can a Hong Kong data centre outsource IT operations and on-site technical support?',
        a: 'Yes. ONE LINK Data Centre Service provides IT operations, resident technicians and on-demand site support for data centre operators, carriers and enterprise customers, scaled to the operation.',
      },
      {
        q: 'What does IT managed services and technical support include?',
        a: 'Work that can be agreed includes a dedicated IT operations team, outsourced IT technicians, Remote Hands and Smart Hands, server and network equipment operations, AI compute equipment operations support, fault diagnosis and handling, moves, adds and changes, and IT asset inventory and management. The contract states the actual scope.',
      },
      {
        q: 'Who provides Remote Hands and Smart Hands in Hong Kong data centres?',
        a: "ONE LINK's scope includes Remote Hands and Smart Hands: remote guidance and on-site support, fault handling, equipment replacement and short-term technical support according to the customer's needs.",
      },
      {
        q: 'Can AI compute equipment operations be outsourced?',
        a: 'Yes. The scope includes AI compute equipment operations support.',
      },
      {
        q: 'Can IT asset inventory be outsourced?',
        a: 'Yes. The scope includes IT asset inventory and management, as well as moves, adds and changes.',
      },
    ],
  }),
  'critical-facilities-maintenance': page({
    name: 'Critical Facilities Maintenance',
    menu: 'Critical Facilities Maintenance',
    eyebrow: assets,
    title: 'Critical Facilities Maintenance',
    lead: 'Planned maintenance, fault repair and parts replacement for critical data centre mechanical and electrical plant, drawing on OEM and specialist maintenance resources.',
    seoTitle: 'Hong Kong Critical Facilities Maintenance | UPS, Cooling & Fire Systems | ONE LINK',
    seoDescription:
      'Critical facilities maintenance in Hong Kong data centres: preventive maintenance, fault repair and spares for UPS, power, generators, CRAC cooling, fire and water systems.',
    serviceType: 'Critical data centre facilities maintenance in Hong Kong',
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
    faqs: [
      {
        q: 'Who maintains data centre power, cooling, fire protection and water systems in Hong Kong?',
        a: 'ONE LINK Data Centre Service provides planned maintenance, fault repair and parts replacement for critical data centre mechanical and electrical plant, drawing on OEM and specialist maintenance resources.',
      },
      {
        q: 'Which systems does critical facilities maintenance cover?',
        a: 'Scope that can be agreed includes high and low voltage power distribution, UPS and battery systems, standby generators, chillers, precision cooling and cooling systems, fire protection and detection, water services and leak detection, BMS, DCIM and environmental monitoring, and liquid cooling and CDU maintenance support. The contract states the actual scope.',
      },
      {
        q: 'Can data centre UPS, battery and standby generator maintenance be outsourced?',
        a: 'Yes. UPS and battery systems and standby generators are within the scope that can be agreed for critical facilities maintenance.',
      },
      {
        q: 'Can precision cooling or liquid cooling maintenance be outsourced?',
        a: 'Yes. Chillers, precision cooling and cooling systems, and liquid cooling and CDU maintenance support are within the scope that can be agreed.',
      },
      {
        q: 'Which UPS, precision cooling and generator brands are supported?',
        a: 'The Brands page lists infrastructure maintenance brands. UPS and power distribution: Vertiv, Schneider Electric / APC, Eaton, Huawei Digital Power, Delta, ABB, Socomec, Riello, Legrand. Precision cooling: STULZ, Mitsubishi Electric, Daikin, Envicool, Airedale, Rittal. Diesel generators: Cummins, Caterpillar, MTU, Kohler, Perkins. The page states that the scope is third-party maintenance and that it makes no claim of OEM authorised partnership.',
      },
      {
        q: 'Can we keep our own operations team and outsource only plant maintenance?',
        a: 'Yes. ONE LINK offers three arrangements: facilities management only, critical plant maintenance only, or both together. Many customers keep their own operations team and outsource maintenance.',
      },
    ],
  }),
  'it-hardware-maintenance': page({
    name: 'IT Hardware Maintenance & Spare Parts',
    menu: 'IT Hardware Maintenance',
    eyebrow: assets,
    title: 'IT Hardware Maintenance & Spare Parts',
    lead: 'Third-party maintenance, spare parts and lifecycle support for multi-vendor IT equipment, so customers can keep equipment in service and manage IT operating cost.',
    seoTitle: 'Hong Kong IT Third-Party Maintenance (TPM) | EOSL Servers, Storage & Network | ONE LINK',
    seoDescription:
      'Third-party maintenance (TPM) in Hong Kong for post-warranty & EOSL servers, storage, switches, firewalls and GPU equipment, with local spares and onsite replacement.',
    serviceType: 'Third-party IT hardware maintenance and spare parts in Hong Kong',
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
        "Contracted parts are held in Hong Kong. On-site in as fast as 2–4 hours; actual response times follow the customer's SLA and contract.",
        'Drive retention is available as agreed in the contract.',
        "Service levels include 5×8 next business day, 7×24×4, or a custom window written for the site. Onsite coverage is agreed in each customer's contract. Contact us to discuss your sites.",
      ],
    }],
    faqs: [
      {
        q: 'Which companies provide third-party maintenance for servers, storage and network equipment in Hong Kong?',
        a: 'ONE LINK Data Centre Service provides third-party maintenance, spare parts and lifecycle support for multi-vendor IT equipment, including server, storage and network maintenance.',
      },
      {
        q: 'Can servers or storage that are past OEM support (EOSL) still be maintained?',
        a: 'Yes. The scope includes end-of-service-life equipment support. ONE LINK also offers a free EOSL health check: a review at no charge for equipment at or past the OEM end-of-service-life point, with a written summary. The check does not oblige you to sign a contract.',
      },
      {
        q: 'Which IT brands does third-party maintenance support?',
        a: 'The IT equipment brands listed on the Brands page are Cisco, Huawei, H3C, Dell, HPE, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp and F5. The model list is confirmed when the equipment is inventoried.',
      },
      {
        q: 'How quickly can an engineer be on site for IT hardware maintenance in Hong Kong?',
        a: "On-site attendance in as fast as 2–4 hours; actual response times follow the customer's SLA and contract. Service levels include 5×8 next business day, 7×24×4, or a custom window written for the site. Contracted parts are held in Hong Kong.",
      },
      {
        q: 'Can a failed drive stay in our data centre?',
        a: 'Drive retention can be provided as agreed in the contract.',
      },
      {
        q: 'What else does IT hardware maintenance include?',
        a: 'The scope also includes GPU equipment maintenance, multi-vendor technical support, spare parts supply and inventory, repair and parts replacement, IT equipment rental, and decommissioning and asset disposal support.',
      },
    ],
  }),
};
