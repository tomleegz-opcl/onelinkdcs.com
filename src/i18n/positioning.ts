export type LocaleKey = 'zh-hk' | 'zh-cn' | 'en';

export interface Positioning {
  line: string;
  intro: string;
  tpmIntro: string;
  ctaServices: string;
  ctaContact: string;
  pillars: { title: string; text: string; href: string }[];
  lifecycleTitle: string;
  lifecycleNote: string;
  stages: { n: string; title: string; tone: 'grey' | 'blue' | 'green' }[];
  marker: string;
  modelsTitle: string;
  models: { title: string; text: string }[];
  hkTitle: string;
  hkBody: string;
  parentSite: string;
  aboutMore: string;
  visionTitle: string;
  vision: string;
  missionTitle: string;
  mission: string;
  philosophyTitle: string;
  philosophy: string;
  industriesTitle: string;
  industriesLead: string;
  industriesSeoTitle: string;
  industriesSeoDescription: string;
  industries: { title: string; items: string[]; services: string[] }[];
  capabilitiesTitle: string;
  capabilitiesLead: string;
  capabilitiesSeoTitle: string;
  capabilitiesSeoDescription: string;
  flowTitle: string;
  flow: { title: string; text: string }[];
  projectsTitle: string;
  projectsSeoTitle: string;
  projectsSeoDescription: string;
  servicesPath: string;
}

const hk: Positioning = {
  line: '專業數據中心服務夥伴 · 從測試驗收到持續營運',
  intro:
    'ONE LINK DCS 專注數據中心市場，為數據中心營運商、電訊商、雲端服務供應商及企業客戶，提供測試及驗收、機房建置、IT 設備部署、營運管理及設備維保服務。結合專業工程技術、營運管理經驗及靈活服務模式，協助客戶提升數據中心的營運可靠性、服務效率及成本效益。',
  tpmIntro:
    '同時提供伺服器、儲存、交換機及防火牆在原廠支援結束後的第三方維保。這是獨立第三方服務，並非原廠授權。',
  ctaServices: '了解專業服務',
  ctaContact: '聯絡我們',
  pillars: [
    { title: '技術及項目服務', text: '測試驗收、機房建置及設備部署。', href: 'services/testing-commissioning' },
    { title: '營運管理服務', text: 'FM、IT Ops 及駐場技術支援。', href: 'services/facilities-management' },
    { title: '設備維保服務', text: '關鍵機電及 IT 設備維保。', href: 'services/critical-facilities-maintenance' },
  ],
  lifecycleTitle: '數據中心生命周期',
  lifecycleNote: '各階段可以重疊。灰色為本服務範圍以外。',
  stages: [
    { n: '01', title: '投資及可行性研究', tone: 'grey' },
    { n: '02', title: '設計及工程規劃', tone: 'grey' },
    { n: '03', title: '建築及機電工程', tone: 'grey' },
    { n: '04', title: '測試及驗收', tone: 'blue' },
    { n: '05', title: '機房建置及 IT 設備部署', tone: 'blue' },
    { n: '06', title: '營運準備及交接', tone: 'green' },
    { n: '07', title: '營運管理及設備維保', tone: 'green' },
    { n: '08', title: '營運優化及設備更新', tone: 'green' },
  ],
  marker: 'ONE LINK 服務切入點',
  modelsTitle: '四種交付方式',
  models: [
    { title: '項目制服務', text: '測試及驗收、機房建置、綜合佈線及設備部署，按項目要求提供工程及交付資源。' },
    { title: '駐場及營運外判服務', text: '提供專屬營運團隊、駐場技術人員及長期設施營運與 IT 運維管理服務。' },
    { title: '年度設備維保服務', text: '按設備及服務水平要求提供年度維保、定期保養及故障支援。' },
    { title: '按需技術支援', text: '按客戶需求提供遠端指示及現場支援、故障處理、設備更換及短期技術支援。' },
  ],
  hkTitle: '立足香港 · 專業本地服務',
  hkBody: 'ONE LINK DCS 以香港為核心服務市場，結合本地工程技術團隊及專業合作夥伴，為客戶提供靈活的項目交付、駐場營運及設備維保服務。',
  parentSite: '一鍵連接 One Link 集團網站',
  aboutMore:
    'ONE LINK DCS 是一家專注於數據中心技術支援、營運管理及設備維保的專業服務供應商，以香港為核心服務市場。我們為數據中心營運商、電訊商、雲端及算力服務供應商，以及企業客戶提供由測試驗收、機房建置、設備部署到持續營運管理的綜合服務。我們透過專業管理團隊、工程技術人員、設備製造商及專業合作夥伴，為客戶提供可靠、靈活及具成本效益的服務方案。',
  visionTitle: '我們的願景',
  vision: '成為香港值得信賴的數據中心技術及營運服務夥伴。',
  missionTitle: '我們的使命',
  mission: '以專業技術、卓越營運及靈活的服務模式，協助客戶提升數據中心的安全性、可靠性及營運效率。',
  philosophyTitle: '我們的服務理念',
  philosophy: '專業技術 · 可靠營運 · 靈活服務 · 長期合作',
  industriesTitle: '行業方案',
  industriesLead: '按客戶所屬行業，對應可以討論的服務。',
  industriesSeoTitle: '香港數據中心行業方案｜營運商、金融及企業 | ONE LINK',
  industriesSeoDescription: '香港數據中心行業方案：營運商、電訊、金融及企業可討論設施營運、機電維保及 IT 設備第三方維保。',
  industries: [
    { title: '數據中心營運商', items: ['設施營運管理', '關鍵機電維保', '測試及驗收', '機房擴容', '現場技術支援'], services: ['facilities-management', 'critical-facilities-maintenance', 'testing-commissioning', 'white-space-fit-out', 'it-managed-services'] },
    { title: '電訊營運商', items: ['機房營運', '設備維保', '綜合佈線', 'IT 運維'], services: ['facilities-management', 'it-hardware-maintenance', 'white-space-fit-out', 'it-managed-services'] },
    { title: '國際設施管理及管理服務供應商', items: ['專業分包', '駐場人員', '項目交付'], services: ['facilities-management', 'testing-commissioning', 'it-ai-deployment'] },
    { title: '銀行及金融機構', items: ['自建機房維保', '老化設備管理', '第三方設備維保'], services: ['critical-facilities-maintenance', 'it-hardware-maintenance'] },
    { title: '大型企業', items: ['IT 設備維保', '機房管理', '設備更新'], services: ['it-hardware-maintenance', 'facilities-management', 'it-ai-deployment'] },
    { title: '設備廠商及系統整合商', items: ['本地安裝', '測試', '設備部署', '售後服務'], services: ['it-ai-deployment', 'testing-commissioning', 'it-hardware-maintenance'] },
    { title: '雲端及 AI 算力服務商', items: ['GPU 部署', '高速網絡', 'AI 設備運維'], services: ['it-ai-deployment', 'it-managed-services'] },
  ],
  capabilitiesTitle: '服務能力',
  capabilitiesLead: '由項目交付認識客戶的設施，再到持續的營運與維保。已在營運的數據中心也可以直接由設施營運、關鍵機電維保或 IT 設備維保開始。',
  capabilitiesSeoTitle: '香港數據中心服務能力｜營運、維保及第三方維保 | ONE LINK',
  capabilitiesSeoDescription: '香港數據中心服務能力：測試驗收、機房建置、營運管理，以及原廠過保後的 IT 設備第三方維保。',
  flowTitle: '服務如何延續',
  flow: [
    { title: '項目交付', text: '測試及驗收、機房建置及 IT 設備部署。' },
    { title: '熟悉現場', text: '了解客戶的設施、設備及營運要求。' },
    { title: '持續營運服務', text: '設施營運管理、IT 運維及現場技術支援。' },
    { title: '服務延伸', text: '關鍵機電維保、IT 設備維保、備件及設備更新。' },
  ],
  projectsTitle: '項目案例',
  projectsSeoTitle: '香港數據中心項目案例｜機房營運、機電及 IT 設備維保 | ONE LINK',
  projectsSeoDescription: 'ONE LINK Data Centre Service 香港數據中心項目案例：涵蓋節點維保、機房營運、綜合佈線及設備部署（客戶名稱保密）。',
  servicesPath: '項目切入 → 建立客戶關係 → 長期營運及維保合約',
};

const cn: Positioning = {
  line: '专业数据中心服务伙伴 · 从测试验收到持续运营',
  intro:
    'ONE LINK DCS 专注数据中心市场，为数据中心运营商、电信运营商、云服务供应商及企业客户，提供测试及验收、机房建设、IT 设备部署、运营管理及设备维保服务。结合专业工程技术、运营管理经验及灵活服务模式，协助客户提升数据中心的运营可靠性、服务效率及成本效益。',
  tpmIntro:
    '同时提供服务器、存储、交换机及防火墙在原厂支持结束后的第三方维保。这是独立第三方服务，并非原厂授权。',
  ctaServices: '了解专业服务',
  ctaContact: '联系我们',
  pillars: [
    { title: '技术及项目服务', text: '测试验收、机房建设及设备部署。', href: 'services/testing-commissioning' },
    { title: '运营管理服务', text: 'FM、IT Ops 及驻场技术支持。', href: 'services/facilities-management' },
    { title: '设备维保服务', text: '关键机电及 IT 设备维保。', href: 'services/critical-facilities-maintenance' },
  ],
  lifecycleTitle: '数据中心生命周期',
  lifecycleNote: '各阶段可以重叠。灰色为本服务范围以外。',
  stages: [
    { n: '01', title: '投资及可行性研究', tone: 'grey' },
    { n: '02', title: '设计及工程规划', tone: 'grey' },
    { n: '03', title: '建筑及机电工程', tone: 'grey' },
    { n: '04', title: '测试及验收', tone: 'blue' },
    { n: '05', title: '机房建设及 IT 设备部署', tone: 'blue' },
    { n: '06', title: '运营准备及交接', tone: 'green' },
    { n: '07', title: '运营管理及设备维保', tone: 'green' },
    { n: '08', title: '运营优化及设备更新', tone: 'green' },
  ],
  marker: 'ONE LINK 服务切入点',
  modelsTitle: '四种交付方式',
  models: [
    { title: '项目制服务', text: '测试及验收、机房建设、综合布线及设备部署，按项目要求提供工程及交付资源。' },
    { title: '驻场及运营外包服务', text: '提供专属运营团队、驻场技术人员及长期设施运营与 IT 运维管理服务。' },
    { title: '年度设备维保服务', text: '按设备及服务水平要求提供年度维保、定期维护保养及故障支持。' },
    { title: '按需技术支持', text: '按客户需求提供远程指示及现场支持、故障处理、设备更换及短期技术支持。' },
  ],
  hkTitle: '立足香港 · 专业本地服务',
  hkBody: 'ONE LINK DCS 以香港为核心服务市场，结合本地工程技术团队及专业合作伙伴，为客户提供灵活的项目交付、驻场运营及设备维保服务。',
  parentSite: '一键连接 One Link 集团网站',
  aboutMore:
    'ONE LINK DCS 是一家专注于数据中心技术支持、运营管理及设备维保的专业服务供应商，以香港为核心服务市场。我们为数据中心运营商、电信运营商、云及算力服务供应商，以及企业客户提供由测试验收、机房建设、设备部署到持续运营管理的综合服务。我们通过专业管理团队、工程技术人员、设备制造商及专业合作伙伴，为客户提供可靠、灵活及具成本效益的服务方案。',
  visionTitle: '我们的愿景',
  vision: '成为香港值得信赖的数据中心技术及运营服务伙伴。',
  missionTitle: '我们的使命',
  mission: '以专业技术、卓越运营及灵活的服务模式，协助客户提升数据中心的安全性、可靠性及运营效率。',
  philosophyTitle: '我们的服务理念',
  philosophy: '专业技术 · 可靠运营 · 灵活服务 · 长期合作',
  industriesTitle: '行业方案',
  industriesLead: '按客户所属行业，对应可以讨论的服务。',
  industriesSeoTitle: '香港数据中心行业解决方案｜金融、运营商与企业机房 | ONE LINK',
  industriesSeoDescription:
    '面向香港金融机构、电信运营商、数据中心运营商及企业客户，提供数据中心机电运维、过保服务器第三方维保及现场技术支持方案。',
  industries: [
    { title: '数据中心运营商', items: ['设施运营管理', '关键机电维保', '测试及验收', '机房扩容', '现场技术支持'], services: ['facilities-management', 'critical-facilities-maintenance', 'testing-commissioning', 'white-space-fit-out', 'it-managed-services'] },
    { title: '电信运营商', items: ['机房运营', '设备维保', '综合布线', 'IT 运维'], services: ['facilities-management', 'it-hardware-maintenance', 'white-space-fit-out', 'it-managed-services'] },
    { title: '国际设施管理及管理服务供应商', items: ['专业分包', '驻场人员', '项目交付'], services: ['facilities-management', 'testing-commissioning', 'it-ai-deployment'] },
    { title: '银行及金融机构', items: ['自建机房维保', '老化设备管理', '第三方设备维保'], services: ['critical-facilities-maintenance', 'it-hardware-maintenance'] },
    { title: '大型企业', items: ['IT 设备维保', '机房管理', '设备更新'], services: ['it-hardware-maintenance', 'facilities-management', 'it-ai-deployment'] },
    { title: '设备厂商及系统集成商', items: ['本地安装', '测试', '设备部署', '售后服务'], services: ['it-ai-deployment', 'testing-commissioning', 'it-hardware-maintenance'] },
    { title: '云及 AI 算力服务商', items: ['GPU 部署', '高速网络', 'AI 设备运维'], services: ['it-ai-deployment', 'it-managed-services'] },
  ],
  capabilitiesTitle: '服务能力',
  capabilitiesLead: '由项目交付认识客户的设施，再到持续的运营与维保。已在运营的数据中心也可以直接由设施运营、关键机电维保或 IT 设备维保开始。',
  capabilitiesSeoTitle: '香港数据中心运维与第三方IT维保服务能力 | ONE LINK',
  capabilitiesSeoDescription:
    'ONE LINK Data Centre Service 在香港提供从项目交付到持续运维的全周期服务，涵盖设施运营管理、关键机电维保及多品牌 IT 设备第三方维保。',
  flowTitle: '服务如何延续',
  flow: [
    { title: '项目交付', text: '测试及验收、机房建设及 IT 设备部署。' },
    { title: '熟悉现场', text: '了解客户的设施、设备及运营要求。' },
    { title: '持续运营服务', text: '设施运营管理、IT 运维及现场技术支持。' },
    { title: '服务延伸', text: '关键机电维保、IT 设备维保、备件及设备更新。' },
  ],
  projectsTitle: '项目案例',
  projectsSeoTitle: '香港数据中心运维与维保项目经验 | ONE LINK',
  projectsSeoDescription:
    '了解 ONE LINK Data Centre Service 在香港及亚洲的项目交付经验，涵盖电信运营商节点、关键机电设施维保、IT 设备部署及数据中心运营。',
  servicesPath: '项目切入 → 建立客户关系 → 长期运营及维保合同',
};

const en: Positioning = {
  line: 'A professional data centre services partner · From commissioning to mission-critical operations',
  intro:
    'ONE LINK DCS focuses on the data centre market. We provide testing and commissioning, white-space fit-out, IT equipment deployment, managed operations and equipment maintenance for data centre operators, carriers, cloud providers and enterprise customers. Engineering, operating experience and a flexible service model support reliability, efficiency and cost.',
  tpmIntro:
    'We also provide third-party maintenance for servers, storage, switches and firewalls after OEM support ends. This is independent third-party cover, not an OEM-authorised service.',
  ctaServices: 'Our services',
  ctaContact: 'Contact us',
  pillars: [
    { title: 'Technical & Project Services', text: 'Testing and commissioning, white-space fit-out and equipment deployment.', href: 'services/testing-commissioning' },
    { title: 'Managed Operations Services', text: 'Facilities management, IT operations and resident technical support.', href: 'services/facilities-management' },
    { title: 'Maintenance & Asset Services', text: 'Critical plant and IT equipment maintenance.', href: 'services/critical-facilities-maintenance' },
  ],
  lifecycleTitle: 'Data centre lifecycle',
  lifecycleNote: 'Stages can overlap. Grey stages are outside this service.',
  stages: [
    { n: '01', title: 'Investment & Feasibility', tone: 'grey' },
    { n: '02', title: 'Design & Engineering', tone: 'grey' },
    { n: '03', title: 'Construction & M&E Installation', tone: 'grey' },
    { n: '04', title: 'Testing & Commissioning', tone: 'blue' },
    { n: '05', title: 'White Space & IT Deployment', tone: 'blue' },
    { n: '06', title: 'Operational Readiness', tone: 'green' },
    { n: '07', title: 'Operations & Maintenance', tone: 'green' },
    { n: '08', title: 'Optimisation & Technology Refresh', tone: 'green' },
  ],
  marker: 'Where ONE LINK services start',
  modelsTitle: 'Four ways to engage',
  models: [
    { title: 'Project-based services', text: 'Testing and commissioning, white-space fit-out, structured cabling and equipment deployment, with engineering and delivery resources set for the project.' },
    { title: 'Dedicated managed services', text: 'A dedicated operations team, resident technicians, and longer-term facilities and IT operations management.' },
    { title: 'Maintenance agreements', text: 'Annual maintenance, planned servicing and fault support against the equipment and the service level required.' },
    { title: 'On-demand technical services', text: 'Remote Hands, fault handling, equipment replacement and short-term technical support as required.' },
  ],
  hkTitle: 'Based in Hong Kong',
  hkBody: 'ONE LINK DCS serves the Hong Kong data centre market, with a local engineering team and specialist partners, for project delivery, resident operations and equipment maintenance.',
  parentSite: 'Visit the One Link Group website',
  aboutMore:
    'ONE LINK DCS is a specialist provider of data centre technical support, managed operations and equipment maintenance, focused on Hong Kong. We work with data centre operators, carriers, cloud and compute providers, and enterprise customers, from testing and commissioning, white-space fit-out and equipment deployment through to ongoing operations. A management team, engineers, equipment manufacturers and specialist partners support reliable, flexible and cost-conscious service.',
  visionTitle: 'Vision',
  vision: 'To be a trusted data centre technical and operations partner in Hong Kong.',
  missionTitle: 'Mission',
  mission: 'To help customers improve the safety, reliability and operating efficiency of their data centres through professional engineering, sound operations and a flexible service model.',
  philosophyTitle: 'How we work',
  philosophy: 'Professional engineering · Reliable operations · Flexible service · A long-term relationship',
  industriesTitle: 'Industry solutions',
  industriesLead: 'Services that can be discussed for each kind of customer.',
  industriesSeoTitle: 'Hong Kong Data Centre Industry Solutions | Finance, Telecom & Enterprise | ONE LINK',
  industriesSeoDescription:
    'Industry solutions in Hong Kong for operators, carriers, banks and enterprises, including facilities work and third-party IT maintenance.',
  industries: [
    { title: 'Data centre operators', items: ['Facilities management', 'Critical plant maintenance', 'Testing and commissioning', 'White-space expansion', 'Remote Hands'], services: ['facilities-management', 'critical-facilities-maintenance', 'testing-commissioning', 'white-space-fit-out', 'it-managed-services'] },
    { title: 'Carriers', items: ['Hall operations', 'Equipment maintenance', 'Structured cabling', 'IT operations'], services: ['facilities-management', 'it-hardware-maintenance', 'white-space-fit-out', 'it-managed-services'] },
    { title: 'International FM and managed-service firms', items: ['Specialist subcontracting', 'Resident staff', 'Project delivery'], services: ['facilities-management', 'testing-commissioning', 'it-ai-deployment'] },
    { title: 'Banks and financial institutions', items: ['On-premises hall maintenance', 'Ageing equipment', 'Third-party maintenance'], services: ['critical-facilities-maintenance', 'it-hardware-maintenance'] },
    { title: 'Large enterprises', items: ['IT equipment maintenance', 'Hall management', 'Equipment refresh'], services: ['it-hardware-maintenance', 'facilities-management', 'it-ai-deployment'] },
    { title: 'OEMs and systems integrators', items: ['Local installation', 'Testing', 'Equipment deployment', 'After-sales support'], services: ['it-ai-deployment', 'testing-commissioning', 'it-hardware-maintenance'] },
    { title: 'Cloud and AI compute providers', items: ['GPU deployment', 'High-speed networks', 'AI equipment operations'], services: ['it-ai-deployment', 'it-managed-services'] },
  ],
  capabilitiesTitle: 'Our capabilities',
  capabilitiesLead: 'A project is one way to learn a customer’s facility. A data centre that is already operating can also start with facilities management, critical plant maintenance or IT equipment maintenance.',
  capabilitiesSeoTitle: 'Hong Kong Data Centre Capabilities | Operations & Third-Party Maintenance | ONE LINK',
  capabilitiesSeoDescription:
    'Hong Kong data centre capabilities: commissioning, fit-out, operations, and third-party IT maintenance after OEM support ends.',
  flowTitle: 'How the work can continue',
  flow: [
    { title: 'Project delivery', text: 'Testing and commissioning, white-space fit-out and IT equipment deployment.' },
    { title: 'Know the site', text: 'Learn the facility, the equipment and the operating requirements.' },
    { title: 'Ongoing operations', text: 'Facilities management, IT operations and on-site technical support.' },
    { title: 'Further services', text: 'Critical plant maintenance, IT equipment maintenance, spare parts and equipment refresh.' },
  ],
  projectsTitle: 'Project references',
  projectsSeoTitle: 'Hong Kong Data Centre Project References | Operations & Maintenance | ONE LINK',
  projectsSeoDescription:
    'ONE LINK Hong Kong data centre project references covering node maintenance, hall operations, structured cabling and IT deployment. Customer names stay confidential.',
  servicesPath: 'Project entry → A working relationship → A long-term operations and maintenance contract',
};

export const positioning: Record<LocaleKey, Positioning> = { 'zh-hk': hk, 'zh-cn': cn, en };

export function copyFor(locale: string): Positioning {
  if (locale === 'zh-cn' || locale === 'zh-CN') return cn;
  if (locale === 'en' || locale.startsWith('en')) return en;
  return hk;
}
