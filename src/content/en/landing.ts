import type { Dict } from '../types';

const brands =
  'Cisco, Huawei, H3C, Dell, HPE, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp and F5';

const independent =
  'ONE LINK Data Centre Service provides independent third-party maintenance. It is not an OEM-authorised partner.';

const response = 'As fast as 2–4 hours onsite; actual response per customer SLA and contract.';
const drives = 'Drive retention is available as agreed in the contract.';

export const landingIndex: Dict['landingIndex'] = {
  title: 'Third-party maintenance pages',
  lead: 'Hong Kong third-party maintenance for servers, storage, networks and GPU equipment after OEM support ends.',
};

export const landing: Dict['landing'] = {
  'third-party-maintenance-hong-kong': {
    name: 'Third-party maintenance in Hong Kong',
    menu: 'Third-party maintenance',
    seoTitle: 'Third-Party Maintenance in Hong Kong | ONE LINK',
    seoDescription:
      'Third-party maintenance in Hong Kong for servers, storage, switches and firewalls after OEM support ends. Local spares; onsite timing per contract.',
    serviceType: 'Third-party IT hardware maintenance in Hong Kong',
    eyebrow: 'Third-party maintenance',
    title: 'Third-Party IT Maintenance in Hong Kong',
    answer:
      'ONE LINK provides third-party maintenance in Hong Kong for servers, storage, switches and firewalls after OEM support ends.',
    lead: `${independent} Scope can include onsite parts replacement, local spares and a service level written into the contract.`,
    highlights: [
      { title: 'Cover after OEM support', text: 'Keep equipment in service after warranty or EOSL, under contract.' },
      { title: 'Hong Kong spares', text: 'Parts for contracted platforms are held locally.' },
      { title: 'Onsite timing', text: response },
      { title: 'SLA options', text: '5×8 NBD, 7×24×4, or a custom window written for the site.' },
    ],
    sections: [
      {
        heading: 'What third-party maintenance is',
        paragraphs: [
          'Third-party maintenance is cover from an independent provider after the OEM warranty or OEM support ends. Work can include fault diagnosis, parts replacement and spare-parts supply.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Supported brands',
    brandsLead: `IT equipment brands include ${brands}. Model lists are confirmed when the estate is surveyed.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form on this website to describe the estate, the site and the service level.',
    ],
    faqs: [
      {
        q: 'Are there third-party maintenance companies in Hong Kong?',
        a: 'Yes. ONE LINK Data Centre Service provides third-party maintenance in Hong Kong for servers, storage, switches and firewalls. This is independent cover, not an OEM-authorised service.',
      },
      {
        q: 'How is third-party maintenance different from OEM support?',
        a: 'OEM support is provided by the manufacturer or its authorised channel. Third-party maintenance is provided by an independent provider under contract. ONE LINK is not an OEM-authorised partner.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'Can a failed drive stay on site?',
        a: drives,
      },
      {
        q: 'Which brands are supported?',
        a: `The Brands page lists ${brands}. Model lists are confirmed when the equipment is inventoried.`,
      },
    ],
  },
  'eosl-end-of-support-maintenance': {
    name: 'EOSL and end-of-support maintenance',
    menu: 'EOSL maintenance',
    seoTitle: 'EOSL & End-of-Support Hardware Maintenance, Hong Kong | ONE LINK',
    seoDescription:
      'Keep Hong Kong servers, storage and network kit in service after OEM EOSL with third-party maintenance. Start with a free health check.',
    serviceType: 'EOSL and end-of-support hardware maintenance in Hong Kong',
    eyebrow: 'EOSL',
    title: 'Keeping Hardware Supported After OEM EOSL',
    answer:
      'After OEM EOSL, hardware in Hong Kong can stay in service under third-party maintenance without an immediate full refresh.',
    lead: 'EOL, EOSL and LDoS are different dates. First identify what has left OEM support, then choose OEM renewal, third-party maintenance or replacement.',
    highlights: [
      { title: 'Start with a list', text: 'Brands, approximate quantities and the site city are enough for a free EOSL health check.' },
      { title: 'Three choices', text: 'Renew OEM support, move to third-party maintenance, or replace the equipment.' },
      { title: 'A written result', text: 'The health check sets out coverage gaps and options. It does not oblige you to sign.' },
      { title: 'Hong Kong cover', text: response },
    ],
    sections: [
      {
        heading: 'EOL, EOSL and LDoS',
        paragraphs: [
          'EOL usually means a product is no longer sold or manufactured. EOSL is the OEM end of service life, after which standard OEM support stops. LDoS is the last-day-of-support date used by some vendors. Confirm dates with the vendor notice for that platform.',
        ],
      },
      {
        heading: 'Three choices after OEM support ends',
        paragraphs: [
          'You can try to renew OEM support if the platform still offers it, move to third-party maintenance, or replace the equipment. Cost, parts source and hours differ. Choose against the risk at each site.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Brands that can be checked and maintained',
    brandsLead: `The free EOSL health check and third-party maintenance cover the IT brands on the Brands page, including ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Book the free EOSL health check, or use the contact form to discuss a maintenance contract.',
    ],
    faqs: [
      {
        q: 'Can equipment still be maintained after EOSL?',
        a: 'Yes. ONE LINK provides third-party maintenance for servers, storage and network equipment that has left OEM support. The contract states the actual scope.',
      },
      {
        q: 'How do we know if equipment is past support?',
        a: 'Check the vendor EOSL or LDoS notice, or book a free EOSL health check. Brands, approximate quantities and the site city are enough to start.',
      },
      {
        q: 'What does the free EOSL health check need?',
        a: 'A list or spreadsheet, even if models are incomplete; brands and a rough count; the site city; and a contact who can answer follow-up questions.',
      },
      {
        q: 'Does the check oblige us to sign a contract?',
        a: 'No. The health check is free. Any later maintenance contract is a separate decision.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
    ],
  },
  'server-maintenance': {
    name: 'Server maintenance',
    menu: 'Server maintenance',
    seoTitle: 'Server Maintenance Hong Kong: Dell PowerEdge, HPE ProLiant | ONE LINK',
    seoDescription:
      'Third-party server maintenance in Hong Kong for Dell PowerEdge, HPE ProLiant, Lenovo and Inspur, including kit past OEM support.',
    serviceType: 'Third-party server maintenance in Hong Kong',
    eyebrow: 'Servers',
    title: 'Third-Party Server Maintenance',
    answer:
      'ONE LINK provides third-party maintenance in Hong Kong for Dell PowerEdge, HPE ProLiant, Lenovo, Inspur and other listed server brands.',
    lead: `${independent} Suitable for production servers that have left, or are leaving, OEM support.`,
    highlights: [
      { title: 'Multi-vendor servers', text: 'Dell PowerEdge, HPE ProLiant, Lenovo, Inspur and other listed brands.' },
      { title: 'After OEM support', text: 'Servers past EOSL can stay under a maintenance contract.' },
      { title: 'Local spares', text: 'Parts for contracted platforms are held in Hong Kong.' },
      { title: 'Onsite replacement', text: response },
    ],
    sections: [
      {
        heading: 'What server maintenance covers',
        paragraphs: [
          'Work that can be agreed includes fault diagnosis, parts replacement, spare-parts supply and onsite attendance against the SLA. The contract states the actual scope.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Server brands',
    brandsLead: `Server brands include Dell, HPE, Lenovo and Inspur. The full IT list also includes ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form with server brands, quantities and the site city.',
    ],
    faqs: [
      {
        q: 'Can Dell PowerEdge or HPE ProLiant servers be maintained in Hong Kong by a third party?',
        a: 'Yes. ONE LINK provides third-party maintenance for Dell PowerEdge, HPE ProLiant, Lenovo and Inspur servers. This is not an OEM-authorised service.',
      },
      {
        q: 'Can servers still be maintained after the OEM warranty?',
        a: 'Yes. Scope includes end-of-service-life equipment support. You can start with a free EOSL health check.',
      },
      {
        q: 'How do we choose 5×8 NBD or 7×24×4?',
        a: '5×8 NBD suits equipment that can wait until the next business day. 7×24×4 suits production systems that need an all-week, four-hour response target. The contract is the final statement.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'Can a failed drive stay on site?',
        a: drives,
      },
    ],
  },
  'storage-maintenance': {
    name: 'Storage maintenance',
    menu: 'Storage maintenance',
    seoTitle: 'Storage Maintenance Hong Kong: NetApp, Dell EMC, HPE | ONE LINK',
    seoDescription:
      'Third-party storage maintenance in Hong Kong for NetApp, Dell EMC and HPE arrays, including kit past OEM support. Drive retention per contract.',
    serviceType: 'Third-party storage hardware maintenance in Hong Kong',
    eyebrow: 'Storage',
    title: 'Storage Hardware Maintenance',
    answer: 'ONE LINK provides third-party maintenance in Hong Kong for NetApp, Dell EMC, HPE and other listed storage platforms.',
    lead: `${independent} Arrays past OEM support can stay under contract, with drive handling as agreed.`,
    highlights: [
      { title: 'Storage platforms', text: 'NetApp, Dell EMC, HPE storage and other listed brands.' },
      { title: 'Drive retention', text: drives },
      { title: 'Local spares', text: 'Parts for contracted platforms are held in Hong Kong.' },
      { title: 'SLA options', text: '5×8 NBD, 7×24×4, or a custom window.' },
    ],
    sections: [
      {
        heading: 'Storage after OEM support ends',
        paragraphs: [
          'After OEM support ends, controllers, drives and power supplies may still need replacement. Third-party maintenance provides that cover under contract.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Storage brands',
    brandsLead: `Storage brands include NetApp, Dell EMC and HPE. The full IT list also includes ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form with storage brands, quantities and the site city.',
    ],
    faqs: [
      {
        q: 'Can NetApp or Dell EMC storage be maintained in Hong Kong?',
        a: 'Yes. ONE LINK provides third-party maintenance for NetApp, Dell EMC and HPE storage. This is not an OEM-authorised service.',
      },
      {
        q: 'Can a failed drive stay in our data centre?',
        a: drives,
      },
      {
        q: 'Can storage still be maintained after EOSL?',
        a: 'Yes. Start with a free EOSL health check to see which arrays have left OEM support.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'Where are spare parts held?',
        a: 'Parts for contracted platforms are held in a Hong Kong spare-parts warehouse.',
      },
    ],
  },
  'network-firewall-maintenance': {
    name: 'Switch and firewall maintenance',
    menu: 'Network and firewalls',
    seoTitle: 'Switch & Firewall Maintenance Hong Kong: Cisco, Fortinet | ONE LINK',
    seoDescription:
      'Third-party switch and firewall maintenance in Hong Kong for Cisco, Fortinet, Juniper, H3C and Huawei, including kit past OEM support.',
    serviceType: 'Third-party network switch and firewall maintenance in Hong Kong',
    eyebrow: 'Network and security',
    title: 'Network and Firewall Maintenance',
    answer:
      'ONE LINK provides third-party maintenance in Hong Kong for Cisco, Fortinet, Juniper, H3C, Huawei, F5 and other listed network equipment.',
    lead: `${independent} Switches, routers and firewalls past OEM support can stay under contract for parts and onsite cover.`,
    highlights: [
      { title: 'Switches and firewalls', text: 'Cisco, Fortinet, Juniper, H3C, Huawei and F5.' },
      { title: 'After OEM support', text: 'Network kit past EOSL can stay under a maintenance contract.' },
      { title: 'Local spares', text: 'Parts for contracted platforms are held in Hong Kong.' },
      { title: 'Onsite timing', text: response },
    ],
    sections: [
      {
        heading: 'Network equipment after OEM support ends',
        paragraphs: [
          'After OEM support ends, power supplies, fans, modules and chassis may still need replacement. Third-party maintenance provides parts and onsite cover under contract.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Network and security brands',
    brandsLead: `Network and security brands include Cisco, Huawei, H3C, Fortinet, Juniper, F5 and HPE. The full list also includes ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form with network brands, quantities and the site city.',
    ],
    faqs: [
      {
        q: 'Can Cisco or Fortinet equipment be maintained by a third party in Hong Kong?',
        a: 'Yes. ONE LINK provides third-party maintenance for Cisco, Fortinet, Juniper, H3C, Huawei and F5 equipment. This is not an OEM-authorised service.',
      },
      {
        q: 'Can a firewall still be maintained after OEM support ends?',
        a: 'Yes. Scope includes end-of-service-life equipment support. Models are confirmed when the estate is surveyed.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'How do we choose 5×8 NBD or 7×24×4?',
        a: 'Core switching or perimeter firewalls that cannot wait until the next business day can be discussed on 7×24×4. Other kit can sit on 5×8 NBD. The contract is the final statement.',
      },
      {
        q: 'Which brands are supported?',
        a: `The Brands page lists ${brands}.`,
      },
    ],
  },
  'onsite-parts-replacement': {
    name: 'Onsite parts replacement',
    menu: 'Onsite parts replacement',
    seoTitle: 'Onsite Parts Replacement in Hong Kong | ONE LINK',
    seoDescription:
      'Onsite IT parts replacement in Hong Kong with local contracted spares. As fast as 2–4 hours onsite; actual response per customer SLA and contract.',
    serviceType: 'Onsite IT parts replacement in Hong Kong',
    eyebrow: 'Onsite replacement',
    title: 'Onsite Parts Replacement with Hong Kong Spares',
    answer: 'ONE LINK provides onsite IT parts replacement in Hong Kong, with contracted parts held in a local warehouse.',
    lead: `${independent} ${response}`,
    highlights: [
      { title: 'Local spares', text: 'Parts for contracted platforms are held in Hong Kong.' },
      { title: 'Onsite timing', text: response },
      { title: 'Drive retention', text: drives },
      { title: 'SLA options', text: '5×8 NBD, 7×24×4, or a custom window.' },
    ],
    sections: [
      {
        heading: 'How replacement is arranged',
        paragraphs: [
          'After a fault is reported, diagnosis and parts follow the contracted SLA. Visiting rules, the parts list and the replacement scope are stated in the contract.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Supported brands',
    brandsLead: `Onsite replacement applies to the IT brands on the Brands page, including ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Onsite coverage is agreed in each customer contract. Use the contact form to discuss your sites.',
    ],
    faqs: [
      {
        q: 'How quickly can parts be replaced onsite?',
        a: response,
      },
      {
        q: 'Where are spare parts held?',
        a: 'Parts for contracted platforms are held in a Hong Kong spare-parts warehouse.',
      },
      {
        q: 'Can a failed drive stay on site?',
        a: drives,
      },
      {
        q: 'Which equipment can be replaced onsite?',
        a: `Contracted servers, storage, switches and firewalls. Brands include ${brands}.`,
      },
      {
        q: 'How do we start?',
        a: 'Book a free EOSL health check, or use the contact form on this website with the estate and the site.',
      },
    ],
  },
  'hardware-support-contract-sla': {
    name: 'Support contracts and SLAs',
    menu: 'Contracts and SLAs',
    seoTitle: 'Hardware Support Contract & SLA Options in Hong Kong | ONE LINK',
    seoDescription:
      'Hong Kong IT hardware support contracts: 5×8 NBD, 7×24×4 or a custom window. Onsite timing follows the customer SLA and contract.',
    serviceType: 'IT hardware support contracts and SLA options in Hong Kong',
    eyebrow: 'Service levels',
    title: 'Hardware Support Contracts and SLAs',
    answer: 'Hong Kong IT hardware support contracts can use 5×8 NBD, 7×24×4, or a custom window written for the site.',
    lead: 'The engineer pool is the same. The hours and the response target change. Actual response follows the customer SLA and contract.',
    highlights: [
      { title: '5×8 NBD', text: 'Office hours, five days a week, next business day.' },
      { title: '7×24×4', text: 'All day, all week, 4-hour response.' },
      { title: 'Custom', text: 'A window you define, agreed in the contract.' },
      { title: 'Onsite timing', text: response },
    ],
    sections: [
      {
        heading: 'How to choose a service level',
        paragraphs: [
          'Production systems that cannot wait until the next business day can be discussed on 7×24×4. Lab or interruptible kit can sit on 5×8 NBD. One contract can split levels by equipment role.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Brands a contract can cover',
    brandsLead: `A maintenance contract can cover the IT brands on the Brands page, including ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form with the estate, the site and the preferred service level.',
    ],
    faqs: [
      {
        q: 'How do we choose 5×8 NBD or 7×24×4?',
        a: '5×8 NBD is office hours and next business day. 7×24×4 is all week with a four-hour response. Choose against whether the equipment can wait until the next business day.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'Does a contract include spare parts?',
        a: 'Spare-parts supply and inventory can be included in IT hardware maintenance. Whether they are included is stated in the contract.',
      },
      {
        q: 'Can drive retention be written into the contract?',
        a: drives,
      },
      {
        q: 'How do we start a contract discussion?',
        a: 'Use the contact form on this website, or book a free EOSL health check first.',
      },
    ],
  },
  'gpu-equipment-maintenance': {
    name: 'GPU equipment maintenance',
    menu: 'GPU equipment maintenance',
    seoTitle: 'GPU Equipment Maintenance, Hong Kong | ONE LINK',
    seoDescription:
      'GPU equipment maintenance in Hong Kong: third-party cover and spare-parts support for GPU servers and related hardware. Scope per contract.',
    serviceType: 'GPU equipment maintenance in Hong Kong',
    eyebrow: 'GPU equipment maintenance',
    title: 'GPU Equipment Maintenance',
    answer: 'ONE LINK provides GPU equipment maintenance in Hong Kong, covering third-party maintenance of GPU servers and related hardware.',
    lead: `${independent} The contract states the actual scope.`,
    highlights: [
      { title: 'GPU equipment maintenance', text: 'Maintenance and spare-parts support for GPU servers and related hardware.' },
      { title: 'After OEM support', text: 'GPU equipment past OEM support can stay under contract.' },
      { title: 'Local arrangement', text: 'Parts for contracted platforms are held in Hong Kong.' },
      { title: 'Onsite timing', text: response },
    ],
    sections: [
      {
        heading: 'What GPU equipment maintenance covers',
        paragraphs: [
          'Work that can be agreed includes fault diagnosis, parts replacement and spare-parts support. The contract states the actual scope.',
          independent,
        ],
      },
    ],
    brandsTitle: 'Related brands',
    brandsLead: `GPU equipment maintenance is arranged against the platforms confirmed in the survey. The IT brand list includes ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form with GPU equipment brands, quantities and the site city.',
    ],
    faqs: [
      {
        q: 'What does GPU equipment maintenance include?',
        a: 'Work that can be agreed includes fault diagnosis, parts replacement and spare-parts support for GPU servers and related hardware. The contract states the actual scope.',
      },
      {
        q: 'Can GPU equipment still be maintained after OEM support ends?',
        a: 'Yes, under a third-party maintenance contract. You can start with a free EOSL health check.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'Is this an OEM-authorised service?',
        a: 'No. ONE LINK provides independent third-party maintenance and is not an OEM-authorised partner.',
      },
      {
        q: 'How do we enquire?',
        a: 'Use the contact form on this website with the estate, the site and the service level.',
      },
    ],
  },
  'hpe-maintenance': {
    name: 'HPE maintenance',
    menu: 'HPE maintenance',
    seoTitle: 'HPE Maintenance Hong Kong: ProLiant, Storage, Network | ONE LINK',
    seoDescription:
      'Third-party HPE maintenance in Hong Kong for ProLiant servers, storage and network equipment, including kit past OEM support. Not OEM-authorised.',
    serviceType: 'Third-party HPE ProLiant, storage and network maintenance in Hong Kong',
    eyebrow: 'HPE',
    title: 'Third-Party HPE Maintenance',
    answer: 'ONE LINK provides third-party maintenance in Hong Kong for HPE ProLiant servers and HPE storage and network equipment.',
    lead: `${independent} Suitable for production HPE equipment that has left, or is leaving, OEM support.`,
    highlights: [
      { title: 'ProLiant servers', text: 'Third-party maintenance for HPE ProLiant servers.' },
      { title: 'Storage and network', text: 'HPE storage and network equipment can be surveyed with the servers.' },
      { title: 'After OEM support', text: 'HPE kit past EOSL can stay under a maintenance contract.' },
      { title: 'Onsite timing', text: response },
    ],
    sections: [
      {
        heading: 'HPE equipment after OEM support ends',
        paragraphs: [
          'After OEM support ends, HPE ProLiant, storage and network equipment can stay under contract for parts replacement and onsite cover. Models are confirmed when the estate is surveyed.',
          independent,
        ],
      },
    ],
    brandsTitle: 'HPE and other supported brands',
    brandsLead: `HPE is on the supported-brand list. The full IT list includes ${brands}.`,
    arrangementTitle: 'Hong Kong service arrangement',
    arrangement: [
      'Parts for contracted platforms are held in Hong Kong.',
      response,
      drives,
      'Use the contact form with HPE models, quantities and the site city.',
    ],
    faqs: [
      {
        q: 'Can HPE ProLiant servers be maintained by a third party in Hong Kong?',
        a: 'Yes. ONE LINK provides third-party maintenance for HPE ProLiant servers and for HPE storage and network equipment. This is not an OEM-authorised service.',
      },
      {
        q: 'Can HPE equipment still be maintained after EOSL?',
        a: 'Yes. Start with a free EOSL health check to see which HPE items have left OEM support.',
      },
      {
        q: 'How quickly can an engineer be onsite?',
        a: response,
      },
      {
        q: 'Can a failed drive stay on site?',
        a: drives,
      },
      {
        q: 'How do we start?',
        a: 'Use the contact form on this website, or book a free EOSL health check. Brands, approximate quantities and the site city are enough to start.',
      },
    ],
  },
};
