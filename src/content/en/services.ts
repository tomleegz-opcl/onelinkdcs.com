import type { Dict } from '../types';

export const services: Dict['services'] = {
  'operations-and-maintenance': {
    name: 'Operations and maintenance',
    menu: 'Operations and maintenance',
    seoTitle: 'Data centre operations Hong Kong | ONE LINK',
    seoDescription:
      'Facility and IT operations for data centres: monitoring, remote hands, resident teams and a dedicated site manager. Hong Kong first, with Asia as the wider market.',
    eyebrow: 'Operate',
    title: 'Operations and facilities services',
    lead: 'Day-to-day running of a live data centre: facility plant and IT operations together, with remote hands, shift cover and a site manager who owns the service level and the monthly report.',
    highlights: [
      { title: 'Facility operations', text: 'Power, cooling, fire and water: inspection, monitoring and capacity.' },
      { title: 'IT operations', text: 'Monitoring, changes, racking and hands at the rack.' },
      { title: 'Remote hands', text: 'Ticketed work on site when your own team is not there.' },
      { title: 'One site manager', text: 'A single point of contact, an SLA and a monthly report.' },
    ],
    sections: [
      {
        heading: 'Two tracks, one report',
        paragraphs: [
          'Infrastructure operations watch distribution, UPS and generators, cooling plant and airflow, fire systems, and water loops including leak detection. IT operations cover monitoring, controlled change, racking and remote hands.',
          'A dedicated site manager is the contact for both tracks. Night and weekend shifts are part of the model when the agreement calls for them, so the hall is not left to a day crew only.',
        ],
      },
      {
        heading: 'How the work is controlled',
        paragraphs: [
          'Incidents, changes, problems and improvements follow an ITIL-style loop: intake, priority, a recorded change with a back-out path, root-cause notes, and a monthly review. Priority targets are written into the operating agreement rather than assumed from a generic table.',
          'The same team can hold the asset list and the capacity view, support a managed space for your equipment, and review an operating model you already have. Colocation support here means operating space for gear you place with us. It is not a claim that ONE LINK owns the building.',
        ],
      },
    ],
    stepsTitle: 'How an operations engagement starts',
    steps: [
      { title: 'Assess', text: 'A baseline of the site, the risks and the service level you need.' },
      { title: 'Staff', text: 'The shift pattern and the site manager named in the agreement.' },
      { title: 'Operate', text: 'Monitoring, remote hands, change control and the daily log.' },
      { title: 'Review', text: 'A monthly report and a short list of improvements.' },
    ],
    faqs: [
      {
        q: 'What is remote hands?',
        a: 'Ticketed physical work at the rack: reseating, swapping a part you have released, checks and small fixes, with the ticket closed on the record you agree.',
      },
      {
        q: 'Do you publish a 15-minute response time?',
        a: 'No. Response and attendance times are the ones in your agreement. Hong Kong hardware maintenance uses the packages on the maintenance page, including 2–4 hour onsite attendance where that package applies.',
      },
      {
        q: 'Can you audit an operation you did not start?',
        a: 'Yes. An operations review scores the current model and recommends what to change. It can stand alone or lead into a resident team.',
      },
    ],
  },
  'infrastructure-maintenance': {
    name: 'Infrastructure maintenance',
    menu: 'Infrastructure maintenance',
    seoTitle: 'Data centre facility maintenance Hong Kong | ONE LINK',
    seoDescription:
      'Data centre facility maintenance in Hong Kong for power, cooling, fire protection and water. Preventive maintenance, fault diagnosis, repair and written reports.',
    keywords:
      'data centre facility maintenance Hong Kong, data centre infrastructure maintenance, UPS maintenance, CRAC maintenance, fire suppression data centre',
    eyebrow: 'Facility',
    title: 'Infrastructure maintenance',
    subtitle: 'Power · Cooling · Fire protection · Water',
    lead: 'Maintenance and operational support for the critical facility systems that keep a data centre running: power, cooling, fire protection and water.',
    highlights: [
      { title: 'Power', text: 'UPS and battery systems, power distribution (switchgear and PDUs), and diesel generators.' },
      { title: 'Cooling', text: 'Precision air-conditioning (CRAC and CRAH), chillers and chilled-water systems.' },
      { title: 'Fire protection', text: 'Fire detection and gas suppression systems.' },
      { title: 'Water', text: 'Plumbing and drainage, and leak detection.' },
    ],
    sections: [
      {
        heading: 'The systems, not the servers',
        paragraphs: [
          'This is the facility plant. It is the electrical supply, the heat rejection, the fire detection and suppression, and the water. It is not the servers, storage or network equipment in the racks.',
          'Which of those systems are included is agreed for each site. This page does not state a response time, and it does not list certificates.',
        ],
      },
      {
        heading: 'Typical work',
        paragraphs: [
          'Work usually covers preventive maintenance and routine inspections, fault diagnosis and repair, emergency support when a system fails, and maintenance reports with suggestions for what to improve.',
          'IT equipment maintenance is the next service in the catalogue: third-party maintenance and spare parts.',
        ],
      },
    ],
    stepsTitle: 'How an engagement is shaped',
    steps: [
      { title: 'Survey', text: 'The plant on site — power, cooling, fire and water — and how it is run today.' },
      { title: 'Scope', text: 'Which systems are in the contract, and what maintenance includes for each.' },
      { title: 'Maintain', text: 'Inspections, preventive work, diagnosis and repair, as the scope describes.' },
      { title: 'Report', text: 'A written record of the work, and practical suggestions for the next period.' },
    ],
    faqs: [
      {
        q: 'Is this the same as server maintenance?',
        a: 'No. Infrastructure maintenance covers power, cooling, fire protection and water. Servers, storage and network equipment are a separate service.',
      },
      {
        q: 'Which systems can be included?',
        a: 'UPS and batteries, switchgear and PDUs, diesel generators, CRAC and CRAH units, chillers and chilled water, fire detection and gas suppression, plumbing, drainage and leak detection. A site can contract a subset.',
      },
      {
        q: 'Do you publish a response time for facility faults?',
        a: 'No. If emergency support is part of the engagement, the arrangement is written in the agreement. This page does not state a clock.',
      },
    ],
  },
  'maintenance-and-spare-parts': {
    name: 'Maintenance and spare parts',
    menu: 'Maintenance and spare parts',
    seoTitle: 'Third party maintenance Hong Kong | ONE LINK',
    seoDescription:
      'Third party maintenance and spare parts in Hong Kong for servers, storage and network equipment. Onsite part replacement, 2–4 hour response, SLA packages and failed-drive retention.',
    eyebrow: 'Hardware',
    title: 'Third party maintenance and spare parts',
    lead: 'Post-warranty maintenance for servers, storage and network platforms. The cover is third-party and OEM-equivalent: onsite part replacement, a spare-parts warehouse in Hong Kong, and a service level you select.',
    highlights: [
      { title: 'After OEM warranty', text: 'Keep equipment in service when the original maker’s cover has ended.' },
      { title: 'Onsite replacement', text: 'An engineer brings the part and replaces it at your site.' },
      { title: 'Hong Kong warehouse', text: 'Local stock for the platforms under contract.' },
      { title: 'Drive retention', text: 'Failed hard drives can stay on your premises.' },
    ],
    sections: [
      {
        heading: 'What the contract covers',
        paragraphs: [
          'Server maintenance, network maintenance for routers and switches, and storage platforms from the brands on this site can sit on one agreement. The point of third party maintenance in Hong Kong is a local engineer and a local part, not a ticket that waits on an overseas depot.',
          'Failed hard-drive retention is available so a failed disk does not leave your building. ONE LINK will take out appropriate commercial insurance for its maintenance services.',
        ],
      },
      {
        heading: 'Facility systems sit on another page',
        paragraphs: [
          'Power, cooling, fire protection and water are data centre infrastructure maintenance, not this IT contract. This page covers servers, storage and network equipment. Repair of GPU cards and compute servers is a further, separate service.',
        ],
      },
    ],
    stepsTitle: 'From list to cover',
    steps: [
      { title: 'List', text: 'Brands, models and sites. A free EOSL health check can start that list.' },
      { title: 'Select', text: 'Choose 5×8 next business day, 7×24×4, or a custom window.' },
      { title: 'Stock', text: 'Parts for the covered estate are held at the Hong Kong warehouse.' },
      { title: 'Attend', text: 'Onsite replacement in Hong Kong, typically within two to four hours when the SLA includes it.' },
    ],
    faqs: [
      {
        q: 'Which SLA packages are available in Hong Kong?',
        a: '5×8 next business day, 7×24 with a four-hour response, and custom windows. Where the package includes onsite attendance in Hong Kong, the target is two to four hours.',
      },
      {
        q: 'Do failed hard drives leave the data centre?',
        a: 'They do not have to. Failed-drive retention keeps the disk on your premises. The rule is written into the service agreement.',
      },
      {
        q: 'Is this an OEM support contract?',
        a: 'No. It is third-party maintenance, scoped to be OEM-equivalent for the covered platforms, including onsite part replacement after the original warranty.',
      },
    ],
  },
  'gpu-compute-repair': {
    name: 'GPU and compute server repair',
    menu: 'GPU and compute server repair',
    seoTitle: 'GPU server repair | ONE LINK',
    seoDescription:
      'Chip-level GPU server repair for compute servers and GPU cards, including H100, H200 and H800. Diagnostics, firmware baseline, component replacement and burn-in.',
    eyebrow: 'Hardware',
    title: 'GPU and compute server repair',
    lead: 'Chip-level repair for compute servers and GPU cards, including NVIDIA H100, H200 and H800. The work is inspection, power-on diagnostics, a firmware baseline, replacement of the failed component, and a burn-in under load.',
    highlights: [
      { title: 'H100, H200, H800', text: 'Compute servers and GPU cards on these platforms are in scope.' },
      { title: 'Chip-level repair', text: 'Board-level replacement of the failed device, including BGA work where that is the fault.' },
      { title: 'Firmware baseline', text: 'BIOS, BMC and firmware brought back to an agreed level.' },
      { title: 'Burn-in', text: 'A loaded run after the repair, before the unit is accepted back.' },
    ],
    sections: [
      {
        heading: 'What the repair includes',
        paragraphs: [
          'A unit is inspected, powered on and logged. Firmware, BIOS and BMC levels are compared with the baseline you agree. The failed chip or component is replaced. The unit then runs a burn-in so the fault is not handed back as a guess.',
          'The same benches cover the multi-vendor server and network platforms listed on the brands page. GPU repair is one line of that work, not a separate company.',
        ],
      },
      {
        heading: 'How this differs from onsite maintenance',
        paragraphs: [
          'Onsite maintenance swaps a part at your rack and leaves the system running. Repair is for the unit itself: the server or the GPU card that needs component-level work rather than a field replaceable part.',
          'Scope and the acceptance test are agreed before work starts. Cluster deployment — racking, fabric and software — is a different service and is described on the GPU full-stack delivery page.',
        ],
      },
    ],
    stepsTitle: 'Repair sequence',
    steps: [
      { title: 'Inspect', text: 'Visual check, identity of the unit and the reported fault.' },
      { title: 'Diagnose', text: 'Power-on, self-test and log review against the baseline.' },
      { title: 'Repair', text: 'Chip-level or component replacement, then firmware alignment.' },
      { title: 'Burn in', text: 'A loaded run and a short record of what was changed.' },
    ],
    faqs: [
      {
        q: 'Which GPU servers can you repair?',
        a: 'Compute servers and GPU cards, including H100, H200 and H800. Other accelerators are quoted only when they are on the agreed list for that job.',
      },
      {
        q: 'Is GPU server repair the same as installing a cluster?',
        a: 'No. Repair returns a failed server or card to service. GPU full-stack delivery racks, cables and validates a cluster.',
      },
      {
        q: 'Do you publish a price list for card repair?',
        a: 'No. The quote follows the platform, the fault and the acceptance test. Ask through the contact form and name the models.',
      },
    ],
  },
  'equipment-rental': {
    name: 'Equipment rental',
    menu: 'Equipment rental',
    seoTitle: 'Data centre equipment rental Hong Kong | ONE LINK',
    seoDescription:
      'Rental of servers, network equipment and related IT hardware for Hong Kong projects, capacity spikes and temporary replacement. Terms confirmed per engagement.',
    eyebrow: 'Hardware',
    title: 'Equipment rental',
    lead: 'Rent servers, network equipment and related IT hardware for a project, a short capacity spike, or the time a covered unit is being repaired. The equipment comes back at the end of the term.',
    highlights: [
      { title: 'Projects', text: 'Extra capacity for a migration, a test or a short build window.' },
      { title: 'Temporary replacement', text: 'Keep a service up while a maintained unit is out of the rack.' },
      { title: 'Known brands', text: 'Rental is drawn from the same platforms listed on the brands page.' },
      { title: 'Terms in writing', text: 'Duration, configuration and site are agreed before anything is delivered. Rental terms are agreed in each customer\'s contract. Contact us to discuss your needs.' },
    ],
    sections: [
      {
        heading: 'When rental fits',
        paragraphs: [
          'Teams use rental when buying a permanent host is the wrong shape of commitment: a migration weekend, a proof of concept, a seasonal load, or cover while a repair is in progress. The configuration follows the workload, not a catalogue published on this site.',
          'Commercial terms, deposits and what happens if a rented unit fails are agreed in each customer\'s contract. Contact us to discuss your needs. They are confirmed in the rental schedule. This page does not quote a day rate.',
        ],
      },
      {
        heading: 'What you agree up front',
        paragraphs: [
          'The schedule names the equipment, the site, the start and end, and the service level if a rented unit fails. At the end of the term the equipment is returned in the condition the schedule describes.',
          'Rental can sit beside a maintenance contract or stand on its own. It is not a substitute for a full operations team. If you need resident engineers, start from the operations page.',
        ],
      },
    ],
    stepsTitle: 'How a rental is set up',
    steps: [
      { title: 'Describe', text: 'Workload, brands, rough quantity and the site city.' },
      { title: 'Schedule', text: 'Configuration, dates and the failure arrangements. Rental terms are agreed in each customer\'s contract. Contact us to discuss your needs.' },
      { title: 'Use', text: 'The equipment is in service for the agreed window.' },
      { title: 'Return', text: 'Equipment is returned at the end of the term.' },
    ],
    faqs: [
      {
        q: 'Which equipment can be rented?',
        a: 'Servers, network equipment and related IT hardware on the supported brands. The exact models are confirmed for each schedule. There is no public rate card yet.',
      },
      {
        q: 'Is the equipment returned?',
        a: 'Yes. Rental ends with the equipment returned on the date in the schedule.',
      },
      {
        q: 'Can rental cover a unit that is in for repair?',
        a: 'Yes. That is a common reason to rent: keep the service online for the repair window. The two engagements are scoped separately.',
      },
    ],
  },
  'technical-support': {
    name: 'Technical support',
    menu: 'Technical support',
    seoTitle: 'Multi-vendor technical support Hong Kong | ONE LINK',
    seoDescription:
      'Multi-vendor technical support in Hong Kong for servers, storage and network platforms. Incident triage, firmware guidance and onsite engineering under an agreed SLA.',
    eyebrow: 'Hardware',
    title: 'Multi-vendor technical support',
    lead: 'Engineering support across the brands on this site: incident triage, configuration help, and firmware, BIOS and BMC guidance. It can be remote, on site, or both, under the same style of SLA as maintenance.',
    highlights: [
      { title: 'Many vendors, one queue', text: 'Cisco, Huawei, H3C, Dell, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp and F5.' },
      { title: 'Remote or on site', text: 'Advice from the desk, or an engineer at the rack, as the contract says.' },
      { title: 'Firmware discipline', text: 'Guidance on BIOS, BMC and firmware levels, not an ad-hoc upgrade.' },
      { title: 'With or without parts', text: 'Support can stand alone or sit on top of a spare-parts contract.' },
    ],
    sections: [
      {
        heading: 'What support is for',
        paragraphs: [
          'Technical support is the engineering time: reading a fault, recommending a change, walking a configuration, and agreeing a firmware level. It is the right contract when the hardware is still serviceable and the gap is skills or coverage hours, not a warehouse.',
          'If the likely outcome is a part swap, combine it with maintenance and spare parts. If the gap is a resident night shift and a monthly operations report, that is the operations service, not this one.',
        ],
      },
      {
        heading: 'Hours',
        paragraphs: [
          'The packages match the Hong Kong maintenance offer: 5×8 next business day, 7×24×4, or a window written for your sites. Onsite attendance in Hong Kong, when the package includes it, targets two to four hours.',
          'You get a named way to raise a ticket and a record of what was advised. We do not publish a generic 15-minute promise.',
        ],
      },
    ],
    stepsTitle: 'How support is engaged',
    steps: [
      { title: 'Platforms', text: 'The brands and the sites in scope.' },
      { title: 'Hours', text: 'The SLA package, including whether onsite time is included.' },
      { title: 'Channel', text: 'How tickets are raised and who may open them.' },
      { title: 'Review', text: 'A periodic look at repeating faults and firmware drift.' },
    ],
    faqs: [
      {
        q: 'Is technical support the same as third party maintenance?',
        a: 'No. Maintenance includes spare parts and onsite replacement. Technical support is engineering time and advice. Many clients take both.',
      },
      {
        q: 'Can one contract cover several brands?',
        a: 'Yes. Multi-vendor support is the point: one queue for the platforms listed on the brands page.',
      },
      {
        q: 'Do you replace a resident operations team?',
        a: 'Support does not staff a data centre around the clock. For shift-based facility and IT operations, use the operations service.',
      },
    ],
  },
  'gpu-full-stack-delivery': {
    name: 'GPU full-stack delivery',
    menu: 'GPU full-stack delivery',
    seoTitle: 'GPU cluster delivery | ONE LINK',
    seoDescription:
      'GPU cluster delivery from bare racks to accepted training runs: rack and stack, InfiniBand or RoCE, Kubernetes scheduling, CUDA stack and handover.',
    eyebrow: 'Deliver',
    title: 'GPU full-stack delivery',
    lead: 'From bare racks to a cluster that has passed acceptance. ONE LINK racks and burns in the nodes, builds the InfiniBand or RoCE fabric, turns on scheduling and the AI software stack, and hands over the records.',
    highlights: [
      { title: 'Rack and burn-in', text: 'Install, power-on and a burn-in before the fabric work is called done.' },
      { title: 'Compute fabric', text: 'InfiniBand or RoCE, cabled and checked.' },
      { title: 'Scheduling', text: 'Multi-tenant GPU partitioning and Kubernetes-native scheduling.' },
      { title: 'Handover', text: 'Benchmarks, runbooks and a session for your operators.' },
    ],
    sections: [
      {
        heading: 'Five steps to an accepted cluster',
        paragraphs: [
          'The sequence is rack and burn-in, fabric, virtualisation and scheduling, the AI software stack, then benchmarks and handover. High-density copper and fibre, a firmware baseline and an asset register are part of the rack step, not an extra project.',
          'The software layer follows what the cluster will actually run. The stacks we enable include CUDA drivers and firmware, PyTorch, TensorFlow, Ray, vLLM, Jupyter and MLflow, with storage integration for BeeGFS, Ceph or NFS where the design uses them. NVIDIA and AMD nodes are both in scope when the design specifies them. Liquid cooling is included when the hall is designed for it.',
        ],
      },
      {
        heading: 'What “done” means',
        paragraphs: [
          'Acceptance is a written test, not a power-on photo. That includes fabric stress, an NCCL or equivalent throughput check when that is the agreed KPI, as-built records, and a handover session so your operators can run the next job without the delivery team in the room.',
          'Monitoring hooks and dashboards are connected as part of handover when the design names them. Post-handover support is a separate SLA, agreed before the cluster is accepted. Repair of a failed GPU card is the GPU repair service, not this one.',
        ],
      },
    ],
    stepsTitle: 'Delivery sequence',
    steps: [
      { title: 'Rack', text: 'Position, power, burn-in, firmware baseline and asset tags.' },
      { title: 'Fabric', text: 'InfiniBand or RoCE cabling and a check of the links.' },
      { title: 'Platform', text: 'Partitioning, Kubernetes scheduling, quotas and access.' },
      { title: 'Accept', text: 'Benchmarks, runbooks and a handover to your operators.' },
    ],
    faqs: [
      {
        q: 'Do you deliver the cluster as one engagement?',
        a: 'Yes. Rack, fabric, scheduling, software stack and acceptance are one delivery, with one interface for your team.',
      },
      {
        q: 'Which fabrics and frameworks are in scope?',
        a: 'InfiniBand and RoCE. Software enablement covers CUDA and the frameworks named for the project, including PyTorch, TensorFlow, Ray and vLLM when those are what you will run.',
      },
      {
        q: 'Is this the same as GPU card repair?',
        a: 'No. This service builds and validates a cluster. Chip-level repair of a failed server or GPU card is a separate service.',
      },
    ],
  },
};
