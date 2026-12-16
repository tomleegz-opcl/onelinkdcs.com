import type { Dict } from '../types';
import { services } from './services';

const en = {
  introVideo: {
    eyebrow: 'Introduction',
    title: 'A short film about ONE LINK',
    lead: 'A short introduction to ONE LINK. Press play to start. It does not play on its own.',
    pendingFile: 'This film file is not in the site yet. The poster and captions are ready.',
    pendingYoutube: 'YouTube embed is selected, but the video id is not set yet.',
    play: 'Play introduction',
    captions: 'English captions',
  },
  meta: {
    siteName: 'ONE LINK',
    legalName: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED',
    description:
      'ONE LINK Data Centre Service operates and maintains data centres. Hong Kong is the first market, and the wider market is Asia.',
  },
  nav: {
    primary: 'Primary',
    services: 'Services',
    brands: 'Brands',
    locations: 'Locations',
    eosl: 'EOSL check',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    language: 'Language',
  },
  actions: {
    contact: 'Contact the team',
    eosl: 'Book a free EOSL check',
    allServices: 'All services',
    discuss: 'Discuss a project',
  },
  footer: {
    blurb:
      'Data centre services across the full lifecycle. Hong Kong is the first market, and the wider market is Asia.',
    services: 'Services',
    company: 'Company',
    contact: 'Contact',
    inquiry: 'Submit an inquiry',
    rights: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED. All rights reserved.',
    region: 'Hong Kong · Asia',
    privacy: 'Privacy Policy',
  },
  form: {
    name: 'Name',
    company: 'Company',
    email: 'Work email',
    phone: 'Phone',
    topic: 'Topic',
    message: 'How can we help?',
    equipment: 'Equipment summary',
    city: 'Site city',
    window: 'Preferred contact window',
    submitInquiry: 'Send enquiry',
    submitEosl: 'Request the health check',
    required: 'Required',
    honeypot: 'Company website',
    consentBefore: 'By submitting, you agree to our ',
    consentLink: 'Privacy Policy',
    consentAfter: '.',
    topics: [
      { value: 'infrastructure', label: 'Infrastructure maintenance' },
      { value: 'maintenance', label: 'Maintenance and spare parts' },
      { value: 'gpu-repair', label: 'GPU and compute server repair' },
      { value: 'rental', label: 'Equipment rental' },
      { value: 'support', label: 'Technical support' },
      { value: 'operations', label: 'Operations' },
      { value: 'gpu-delivery', label: 'GPU full-stack delivery' },
      { value: 'eosl', label: 'EOSL health check' },
      { value: 'other', label: 'Something else' },
    ],
  },
  sla: {
    heading: 'Hong Kong SLA packages',
    intro: 'Pick a clock. The engineer pool is the same. The hours and the response target change.',
    package: 'Package',
    hours: 'Hours',
    response: 'Response',
    rows: [
      { code: '5×8 NBD', hours: 'Office hours, five days', response: 'Next business day' },
      { code: '7×24×4', hours: 'All day, all week', response: '4-hour response' },
      { code: 'Custom', hours: 'Window you define', response: 'Agreed in the contract' },
    ],
    footnote:
      'Onsite attendance in Hong Kong is typically within 2–4 hours when the package includes it. The contract states the sites and the clock.',
  },
  advantages: [
    {
      title: 'Hong Kong spare-parts warehouse',
      text: 'Parts for contracted platforms are held locally.',
    },
    {
      title: '2–4 hour onsite response',
      text: 'Under the matching SLA, an engineer attends in Hong Kong within two to four hours.',
    },
    {
      title: 'Failed-drive retention',
      text: 'Failed hard drives can remain on your premises and do not have to leave the building.',
    },
    {
      title: 'Commercial insurance',
      text: 'ONE LINK will take out appropriate commercial insurance for its maintenance services.',
    },
    {
      title: 'SLA packages',
      text: '5×8 next business day, 7×24×4, or a custom window written for your sites.',
    },
    {
      title: 'Free EOSL health check',
      text: 'A no-cost review of equipment that is leaving, or has left, OEM support.',
    },
  ],
  home: {
    seoTitle: 'Data centre services Hong Kong | ONE LINK',
    seoDescription:
      'Data centre services in Hong Kong and Asia: operations, facility maintenance for power, cooling, fire and water, and third party IT maintenance. GPU server repair, rental and multi-vendor support.',
    eyebrow: 'Data centre services · Hong Kong and Asia',
    title: 'One partner across the data centre lifecycle.',
    lead: 'ONE LINK Data Centre Service operates and maintains data centres for Hong Kong and Asia. Hong Kong is the first market. The work covers daily operations, infrastructure maintenance for power, cooling, fire and water, then third party maintenance, spare parts, rental, chip-level repair and multi-vendor technical support.',
    lifecycleTitle: 'The whole lifecycle',
    lifecycleLead:
      'Operations, the facility systems that keep the hall running, and the IT equipment that stays in service after the OEM warranty ends.',
    hkTitle: 'Hong Kong maintenance, for production sites',
    hkLead:
      'Phase one is deepest on IT hardware in Hong Kong: a local warehouse, a stated onsite target, and service levels you can put in a contract. ONE LINK works with local telecom partners in Hong Kong.',
    whyTitle: 'Why ONE LINK',
    whyBody:
      'ONE LINK Data Centre Service is a data centre services brand of ONE LINK (HK) Technology Co., Limited, working in partnership with Shenzhen Vode Communications Co., Ltd. For IT equipment maintenance, we draw on Vode’s experience in mainland China to serve customers across Hong Kong and Asia.',
    brandsTitle: 'Platforms we maintain',
    brandsLead:
      'Third party maintenance across the IT vendors already in your rows, and infrastructure brands for UPS, power distribution, precision cooling and diesel generators. These are not claims of OEM authorisation.',
    audiencesTitle: 'Who the work is for',
    audiences: [
      { title: 'Server and hardware vendors', text: 'Deployment, warranty follow-through and repair at the volume a vendor programme needs.' },
      { title: 'Carriers and data centre operators', text: 'Colocation operators delivering capacity to their own customers.' },
      { title: 'Financial and enterprise IT', text: 'Infrastructure where the operating record matters as much as the fix.' },
    ],
    faqTitle: 'Questions we hear first',
    faqs: [
      {
        q: 'What part of the data centre lifecycle do you cover?',
        a: 'Operations, infrastructure maintenance (power, cooling, fire protection and water), third party maintenance and spare parts, GPU and compute repair, equipment rental, multi-vendor technical support, and GPU cluster delivery.',
      },
      {
        q: 'Is this a Hong Kong-only company?',
        a: 'No. ONE LINK Data Centre Service is based in Hong Kong and serves customers across Hong Kong and Asia. Hong Kong, with our local spare-parts warehouse and on-site service, is our first service hub. Requirements elsewhere in Asia are assessed and arranged project by project, and further service locations will be added as the business grows.',
      },
      {
        q: 'What is third party maintenance?',
        a: 'Maintenance after the OEM warranty, with OEM-equivalent scope: onsite part replacement, local spares, and an SLA such as 5×8 next business day or 7×24×4.',
      },
      {
        q: 'How quickly do you reply to an enquiry?',
        a: 'We aim to reply within one business day.',
      },
    ],
    ctaTitle: 'Tell us the site, the estate and the clock.',
    ctaBody: 'An infrastructure list, an IT estate, or a cluster. We reply within one business day.',
  },
  servicesIndex: {
    seoTitle: 'Data centre services | ONE LINK',
    seoDescription:
      'Data centre services: operations, facility maintenance for power, cooling, fire and water, third party IT maintenance, GPU server repair, rental, technical support and GPU cluster delivery.',
    eyebrow: 'Services',
    title: 'Services across the data centre lifecycle',
    lead: 'Infrastructure maintenance sits ahead of IT equipment maintenance. Hong Kong hardware maintenance is available to scope now. Operations and cluster delivery are scoped per project, including for later sites across Asia.',
    groups: {
      operate: {
        title: 'Operate',
        text: 'Facility and IT operations, remote hands and a named site manager.',
      },
      maintain: {
        title: 'Maintain',
        text: 'Facility systems first — power, cooling, fire and water — then the IT equipment.',
      },
      deliver: {
        title: 'Deliver a GPU cluster',
        text: 'From bare racks to an accepted training stack.',
      },
    },
  },
  services,
  brandsPage: {
    seoTitle: 'Supported brands for third party maintenance | ONE LINK',
    seoDescription:
      'Third party maintenance in Hong Kong for IT brands and for infrastructure brands covering UPS, power distribution, precision cooling and diesel generators.',
    keywords:
      'Cisco, Huawei, H3C, Dell, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp, F5, Vertiv, Emerson Network Power, Liebert, Schneider Electric, APC, Eaton, Huawei Digital Power, Delta, ABB, Socomec, Riello, Legrand, STULZ, Mitsubishi Electric, Daikin, Envicool, Airedale, Rittal, Cummins, Caterpillar, MTU, Kohler, Perkins',
    eyebrow: 'Brands',
    title: 'Supported brands',
    lead: 'IT equipment brands already in the rack, and infrastructure brands for UPS, power distribution, precision cooling and diesel generators, are listed here. Coverage is third-party. Nothing on this page is a claim that ONE LINK is an authorised partner.',
    jump: 'On this page',
    disclaimer:
      'Model lists are confirmed when the estate is surveyed. The free EOSL health check is the simplest way to start that list.',
    itTitle: 'IT equipment brands',
    itLead: 'Servers, storage, networking and security.',
    facilityTitle: 'Infrastructure maintenance brands',
    facilityLead: 'UPS, power distribution, precision cooling and diesel generators.',
    facilityGroups: {
      'ups-power': 'UPS and power distribution',
      'precision-cooling': 'Precision cooling',
      'diesel-generators': 'Diesel generators',
    },
    brandsMore: 'All brands',
  },
  brands: {
    cisco: { name: 'Cisco（思科）', short: '' },
    huawei: { name: 'Huawei（華為）', short: '' },
    h3c: { name: 'H3C（新華三）', short: '' },
    dell: { name: 'Dell（戴爾）', short: '' },
    lenovo: { name: 'Lenovo（聯想）', short: '' },
    inspur: { name: 'Inspur（浪潮）', short: '' },
    fortinet: { name: 'Fortinet（飛塔）', short: '' },
    'dell-emc': { name: 'Dell EMC', short: '' },
    juniper: { name: 'Juniper', short: '' },
    netapp: { name: 'NetApp', short: '' },
    f5: { name: 'F5', short: '' },
  },
  facilityBrands: {
    vertiv: { name: 'Vertiv（維諦）', short: 'Formerly Emerson Network Power / Liebert' },
    'schneider-apc': { name: 'Schneider Electric / APC（施耐德）', short: '' },
    eaton: { name: 'Eaton（伊頓）', short: '' },
    'huawei-digital-power': { name: 'Huawei Digital Power（華為數字能源）', short: '' },
    delta: { name: 'Delta（台達）', short: '' },
    abb: { name: 'ABB', short: '' },
    socomec: { name: 'Socomec（溯高美）', short: '' },
    riello: { name: 'Riello（力博）', short: '' },
    legrand: { name: 'Legrand（羅格朗）', short: '' },
    stulz: { name: 'STULZ（世圖茲）', short: '' },
    'mitsubishi-electric': { name: 'Mitsubishi Electric（三菱電機）', short: '' },
    daikin: { name: 'Daikin（大金）', short: '' },
    envicool: { name: 'Envicool（英維克）', short: '' },
    airedale: { name: 'Airedale', short: '' },
    rittal: { name: 'Rittal（威圖）', short: '' },
    cummins: { name: 'Cummins（康明斯）', short: '' },
    caterpillar: { name: 'Caterpillar（卡特彼勒）', short: '' },
    mtu: { name: 'MTU', short: '' },
    kohler: { name: 'Kohler（科勒）', short: '' },
    perkins: { name: 'Perkins（珀金斯）', short: '' },
  },
  locationsIndex: {
    seoTitle: 'Locations | ONE LINK Data Centre Service',
    seoDescription:
      'ONE LINK locations. Hong Kong is live, with a spare-parts warehouse and onsite maintenance. Further markets in Asia follow.',
    eyebrow: 'Locations',
    title: 'Hong Kong now. Asia next.',
    lead: 'The published operating location is Hong Kong. Further markets are listed so the footprint is clear. A market without a page does not have an office address on this site.',
    activeLabel: 'Published location',
    plannedLabel: 'Later markets',
    plannedNote: 'Not a published office yet. A page is added when that market is ready to take enquiries.',
    view: 'View Hong Kong',
  },
  marketNames: {
    'hong-kong': 'Hong Kong',
    singapore: 'Singapore',
    malaysia: 'Malaysia',
    thailand: 'Thailand',
    vietnam: 'Vietnam',
    indonesia: 'Indonesia',
    philippines: 'Philippines',
  },
  locations: {
    'hong-kong': {
      name: 'Hong Kong',
      seoTitle: 'Data centre services Hong Kong | Spare parts and SLA | ONE LINK',
      seoDescription:
        'Hong Kong data centre services with a local spare-parts warehouse, 2–4 hour onsite response, failed-drive retention and SLA packages from 5×8 NBD to 7×24×4.',
      eyebrow: 'Hong Kong',
      title: 'Hong Kong',
      lead: 'The first market. A spare-parts warehouse, onsite engineers, and service levels written for production sites. Pages for further markets in Asia will follow this one.',
      sections: [
        {
          heading: 'Spare-parts warehouse',
          paragraphs: [
            'Contracted parts are held in Hong Kong so an onsite replacement does not wait on a distant depot. Visiting rules are confirmed with the agreement, not published here.',
          ],
        },
        {
          heading: 'Onsite coverage',
          paragraphs: [
            'For packages that include attendance, an engineer is on site in Hong Kong within two to four hours. The contract names the sites. Onsite coverage is agreed in each customer\'s contract. Contact us to discuss your sites.',
          ],
        },
        {
          heading: 'Carrier partners',
          paragraphs: [
            'ONE LINK works with local telecom partners in Hong Kong.',
          ],
        },
      ],
      faqs: [
        {
          q: 'What are the Hong Kong SLA options?',
          a: '5×8 next business day, 7×24×4, and custom. Onsite attendance, when included, targets two to four hours.',
        },
        {
          q: 'Can failed disks stay in our data centre?',
          a: 'Yes. Failed-drive retention is available and is written into the agreement.',
        },
        {
          q: 'Do you have a Singapore page yet?',
          a: 'Not yet. Singapore, Malaysia, Thailand, Vietnam, Indonesia and the Philippines are later markets. Hong Kong is the published location.',
        },
      ],
    },
  },
  eosl: {
    seoTitle: 'Free EOSL health check Hong Kong | ONE LINK',
    seoDescription:
      'Free end-of-service-life health check for servers, storage and network equipment in Hong Kong. See what has left OEM support before you choose a maintenance SLA.',
    eyebrow: 'EOSL',
    title: 'Free end-of-service-life health check',
    lead: 'A no-cost review of equipment that is at, or past, the maker’s end of service life. You receive a written view of coverage gaps and the maintenance options worth discussing. It does not oblige you to sign a contract.',
    points: [
      { title: 'No fee', text: 'The health check itself is free.' },
      { title: 'Your list', text: 'Brands, approximate quantities and the site city are enough to start.' },
      { title: 'A written result', text: 'What is exposed, and which SLA is a sensible next conversation.' },
      { title: 'Then you decide', text: 'Maintenance, support, rental or nothing. The check is not a commitment.' },
    ],
    expectTitle: 'What we need from you',
    expect: [
      'A list or a spreadsheet of equipment, even if model numbers are incomplete.',
      'The brands and a rough count.',
      'The city of the site. A street address can wait.',
      'A contact who can answer follow-up questions.',
    ],
    formTitle: 'Book the check',
    formLead: 'Tell us the estate. We aim to reply within one business day.',
    faqs: [
      {
        q: 'Is the EOSL health check really free?',
        a: 'Yes. There is no charge for the review. Any later maintenance contract is a separate decision.',
      },
      {
        q: 'What do we get back?',
        a: 'A written summary of which items look exposed at end of service life, where cover is thin, and the maintenance options to discuss.',
      },
      {
        q: 'Which equipment qualifies?',
        a: 'Servers, storage, network and related IT hardware on the brands we maintain. If a platform is outside that list we will say so.',
      },
    ],
  },
  about: {
    seoTitle: 'About ONE LINK Data Centre Service',
    seoDescription:
      'ONE LINK Data Centre Service is a data centre services brand of ONE LINK (HK) Technology Co., Limited, working in partnership with Shenzhen Vode Communications Co., Ltd. It operates and maintains data centres in Hong Kong and Asia, including facility systems and GPU delivery.',
    eyebrow: 'About',
    title: 'The partner for the life of a data centre.',
    lead: 'ONE LINK Data Centre Service operates live halls, maintains the facility systems and the IT equipment, and delivers GPU clusters for customers in Hong Kong and across Asia.',
    jvTitle: 'Our partnership',
    jvBody:
      'ONE LINK Data Centre Service is a data centre services brand of ONE LINK (HK) Technology Co., Limited, working in partnership with Shenzhen Vode Communications Co., Ltd. to expand into Hong Kong and Asia. For IT equipment maintenance, we draw on Vode’s extensive resources and experience in mainland China to serve customers across Hong Kong and Asia.',
    visionTitle: 'Vision',
    vision: 'To be the leading data centre service partner in the AI era, investing in the assets so our customers can operate asset-light.',
    missionTitle: 'Mission',
    mission:
      'AI-aware and carbon-conscious: durable, careful services for data centres that have to keep running.',
    valuesTitle: 'Values',
    values: [
      { title: 'Integrity', text: 'Service commitments are set out clearly in the contract and carried out as stated.' },
      { title: 'Simplicity', text: 'One partner across the entire data centre lifecycle.' },
      { title: 'Rigour', text: 'Every piece of work has a complete record, an acceptance test and a named owner. It can be traced and stands up to an audit.' },
      { title: 'Local presence', text: 'Local spares, local engineers, rapid response.' },
    ],
    audiencesTitle: 'Who we serve',
    audiences: [
      { title: 'Hardware vendors', text: 'Vendors that need additional delivery and repair capacity beyond the original manufacturer’s warranty.' },
      { title: 'Operators', text: 'Carriers and data centre operators that need reliable delivery and operations support.' },
      { title: 'Enterprises and institutions', text: 'Financial and other institutions with strict requirements for repair records and compliance.' },
    ],
    pathTitle: 'How the service proceeds',
    pathLead: 'Start with a single hall, then extend the same process, step by step, to a wider scope.',
    path: [
      { title: 'Assess', text: 'Understand the intended use and the capacity required, and assess the present condition of the power, cooling, fire protection and water systems.' },
      { title: 'Operate', text: 'Provide facility and IT operations, on-site maintenance cover, and a monthly operations report.' },
      { title: 'Infrastructure maintenance', text: 'Scheduled inspections, fault diagnosis, repair and a written report for the power, cooling, fire protection and water systems.' },
      { title: 'Equipment maintenance', text: 'Maintenance, repair and spare-parts support for servers, storage and network equipment. The service level is as agreed in the contract.' },
    ],
    regionTitle: 'Where we serve',
    regionBody:
      'Based in Hong Kong and serving Asia. Location pages for Singapore, Malaysia, Thailand, Vietnam, Indonesia and the Philippines will follow.',
  },
  contact: {
    seoTitle: 'Contact ONE LINK | Data centre services Hong Kong',
    seoDescription:
      'Contact ONE LINK Data Centre Service about infrastructure maintenance, IT maintenance, GPU server repair, rental or operations. We aim to reply within one business day.',
    eyebrow: 'Contact',
    title: 'Talk to ONE LINK',
    lead: 'Submit an inquiry with the estate, the site and the timing. We aim to reply within one business day.',
    officeTitle: 'Hong Kong Office',
    phoneLabel: 'Office phone',
    addressLabel: 'Office address',
    warehouseLabel: 'Warehouse address',
    reply: 'We aim to reply within one business day.',
    thanksTitle: 'Enquiry received',
    thanksBody: 'Thank you. We have your enquiry and aim to reply within one business day.',
    thanksBack: 'Back to contact',
  },
  privacy: {
    seoDescription:
      'How ONE LINK (HK) TECHNOLOGY CO., LIMITED handles personal data from enquiry forms and Google Analytics 4 on this website.',
    title: 'Privacy Policy',
    updated: 'Last updated: 16 December 2026',
    sections: [
      {
        heading: 'Who we are',
        blocks: [
          {
            kind: 'p',
            text: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED, operating the brand ONE LINK Data Centre Service, is responsible for the personal data described in this policy. We handle that data under the Hong Kong Personal Data (Privacy) Ordinance (Cap. 486). Under that Ordinance, the company is the data user.',
          },
        ],
      },
      {
        heading: 'Information from enquiry forms',
        blocks: [
          { kind: 'p', text: 'The enquiry form on the contact page collects:' },
          {
            kind: 'ul',
            items: [
              'Name (required)',
              'Company (if provided)',
              'Work email (required)',
              'Phone (if provided)',
              'Topic',
              'How can we help? (required)',
            ],
          },
          { kind: 'p', text: 'The EOSL health-check form collects:' },
          {
            kind: 'ul',
            items: [
              'Name (required)',
              'Company (if provided)',
              'Work email (required)',
              'Phone (if provided)',
              'Equipment summary (required)',
              'Site city (if provided)',
              'Preferred contact window (if provided)',
              'How can we help? (if provided)',
            ],
          },
          {
            kind: 'p',
            text: 'Both forms also send the page language, the page address and the form type, so we know which page the enquiry came from. Each form has a hidden field used only to detect automated submissions. We do not use that field to contact you.',
          },
        ],
      },
      {
        heading: 'Website usage data',
        blocks: [
          {
            kind: 'p',
            text: 'This website uses Google Analytics 4 to collect usage data, including cookies, device and browser information, pages visited and approximate location.',
          },
          {
            kind: 'link',
            before: 'You can block cookies in your browser, or use Google\'s opt-out add-on (',
            label: 'https://tools.google.com/dlpage/gaoptout',
            href: 'https://tools.google.com/dlpage/gaoptout',
            after: ').',
          },
          {
            kind: 'p',
            text: 'The live chat service Tawk.to sets the cookies and local storage needed for the chat to work.',
          },
        ],
      },
      {
        heading: 'Live chat',
        blocks: [
          {
            kind: 'p',
            text: 'This website uses Tawk.to (tawk.to, a third-party live chat service) to provide online chat. When you use the chat, the messages and any details you choose to give (for example name, phone or email), together with technical data such as IP address, browser and pages viewed, are processed by Tawk.to on our behalf so we can answer enquiries. Tawk.to sets the cookies and local storage needed for the chat to work.',
          },
          {
            kind: 'link',
            before: 'Tawk.to\'s privacy policy: ',
            label: 'https://www.tawk.to/privacy-policy/',
            href: 'https://www.tawk.to/privacy-policy/',
            after: '.',
          },
        ],
      },
      {
        heading: 'Why we use it',
        blocks: [
          {
            kind: 'p',
            text: 'We use this data to respond to enquiries, provide quotations and services, follow up on service matters, and improve the website. We do not sell personal data.',
          },
        ],
      },
      {
        heading: 'Who processes it',
        blocks: [
          {
            kind: 'p',
            text: 'Enquiries are delivered through the third-party form service FormSubmit (formsubmit.co). Website usage data is processed by Google. This website is hosted on GitHub Pages. These providers may process data outside Hong Kong. Online chat is processed on our behalf by Tawk.to (tawk.to).',
          },
        ],
      },
      {
        heading: 'How long we keep it',
        blocks: [
          {
            kind: 'p',
            text: 'We keep personal data only for as long as needed for the purposes above, or as required by law.',
          },
        ],
      },
      {
        heading: 'Your rights',
        blocks: [
          {
            kind: 'p',
            text: 'You may request access to and correction of your personal data under the Personal Data (Privacy) Ordinance. We may charge a reasonable fee for a data access request, as allowed by law.',
          },
        ],
      },
      {
        heading: 'Changes to this policy',
        blocks: [
          {
            kind: 'p',
            text: 'We may update this policy. The updated version will be posted on this page.',
          },
        ],
      },
    ],
    contactHeading: 'How to contact us',
    contactLead: 'For questions about this policy or your personal data, contact us as follows.',
  },
  notFound: {
    title: 'That page is not on this site.',
    body: 'The address may have changed. Start from the English or Traditional Chinese home page.',
    home: 'Home',
  },
  crumbs: {
    home: 'Home',
    services: 'Services',
    locations: 'Locations',
    brands: 'Brands',
  },
} satisfies Dict;

export default en;
