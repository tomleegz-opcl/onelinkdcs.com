import type { ServiceSlug } from './catalog';

export interface ProjectCase {
  id: string;
  /** Start year, or a short label when no year was published. */
  when: string;
  title: string;
  summary: string;
  highlights: string[];
  duration: string;
  scope: string[];
  coverage: string;
  services: ServiceSlug[];
}

export interface ProjectsPage {
  lead: string;
  note: string;
  contactCta: string;
  highlights: string;
  duration: string;
  scope: string;
  coverage: string;
  figures: { value: string; label: string }[];
  cases: ProjectCase[];
}

const en: ProjectsPage = {
  lead: 'Long-term partnerships built on reliable delivery — from carrier nodes to full data center operations.',
  note: 'Customer names are kept confidential. Detailed references are available under NDA upon request.',
  contactCta: 'Please use the contact form on this website.',
  highlights: 'Highlights',
  duration: 'Duration',
  scope: 'Scope',
  coverage: 'Coverage',
  figures: [
    { value: '2012', label: '14+ yrs of continuous node maintenance' },
    { value: '2017', label: '9+ yrs of stable data center operations' },
    { value: '64', label: 'GB200 GPU servers racked & commissioned' },
    { value: '40,000+', label: 'cables deployed and tested' },
    { value: '7', label: 'Mainland China · Hong Kong · Malaysia' },
  ],
  cases: [
    {
      id: 'hk-newspaper-operations',
      when: '2026',
      title: 'Data Centre Infrastructure Operations for a Hong Kong Newspaper',
      summary:
        'Ongoing operation and maintenance of the server room infrastructure for a Hong Kong newspaper, started December 2026.',
      highlights: ['Started December 2026'],
      duration: 'December 2026 – Present (ongoing)',
      scope: ['Server room and data centre infrastructure operations and maintenance'],
      coverage: 'Hong Kong',
      services: ['facilities-management'],
    },
    {
      id: 'hk-bank-maintenance',
      when: '2026',
      title: 'Infrastructure Maintenance for a Hong Kong Bank',
      summary: 'Ongoing infrastructure maintenance for a Hong Kong bank, started December 2026.',
      highlights: ['Started December 2026'],
      duration: 'December 2026 – Present (ongoing)',
      scope: ['Infrastructure maintenance'],
      coverage: 'Hong Kong',
      services: ['critical-facilities-maintenance'],
    },
    {
      id: 'cyberjaya-gpu',
      when: '2025',
      title: 'GPU Full-Stack Delivery in Cyberjaya, Malaysia',
      summary:
        'End-to-end GPU cluster delivery in Malaysia’s Cyberjaya data center hub, from bare racks to running AI compute and validated handover.',
      highlights: ['64 GB200 GPU servers racked & commissioned', '40,000+ cables deployed and tested'],
      duration: 'May 2025 – October 2025',
      scope: [
        'Hardware installation',
        'Structured cabling',
        'InfiniBand / RoCE compute fabric',
        'Testing & commissioning',
        'Post-deployment support',
      ],
      coverage: 'Cyberjaya, Malaysia',
      services: ['it-ai-deployment', 'white-space-fit-out', 'testing-commissioning'],
    },
    {
      id: 'hong-kong-node-cabling',
      when: 'Long-term',
      title: 'Node Maintenance, Cabling & Equipment Relocation in Hong Kong',
      summary:
        'For a leading Mainland internet company: one team in Hong Kong covering ongoing node maintenance, structured cabling and equipment relocation.',
      highlights: [
        '3-in-1 maintenance · cabling · relocation under one team',
        '24/7 remote hands & response support',
      ],
      duration: 'Long-term engagement',
      scope: ['Node maintenance', 'Structured cabling', 'Equipment relocation & migration'],
      coverage: 'Hong Kong',
      services: ['it-managed-services', 'white-space-fit-out'],
    },
    {
      id: 'malaysia-manpower',
      when: 'Long-term',
      title: 'Data Center Manpower Services in Malaysia',
      summary:
        'Resident FM / IT manpower teams delivered for data center operations in Malaysia, staffed, trained and managed by ONE LINK.',
      highlights: ['Resident on-site FM / IT manpower teams', 'Ongoing long-term staffing & management'],
      duration: 'Ongoing',
      scope: ['FM / IT manpower', 'Data center staffing', 'Remote hands & site support'],
      coverage: 'Malaysia',
      services: ['facilities-management', 'it-managed-services'],
    },
    {
      id: 'guangzhou-dc-operations',
      when: '2017',
      title: 'Data Center Operations & Maintenance in Guangzhou',
      summary:
        'Full facility and IT operations for a data center in Guangzhou, steady, audited and running since 2017.',
      highlights: ['2017 O&M partnership started', '9+ yrs of stable data center operations'],
      duration: '2017 – Present (ongoing)',
      scope: ['Facility inspection & monitoring', 'IT operations', 'Capacity & asset management'],
      coverage: 'Guangzhou, China',
      services: ['facilities-management', 'it-managed-services'],
    },
    {
      id: 'china-carrier-nodes',
      when: '2012',
      title: 'Node Maintenance for a Multinational Telecom Carrier in China',
      summary:
        'Continuous operation and maintenance of the carrier’s network nodes across China, running without interruption since 2012.',
      highlights: ['2012 service started', '14+ yrs of continuous node maintenance'],
      duration: '2012 – Present (ongoing)',
      scope: ['Node inspection & maintenance', 'Fault handling', 'Spare parts & remote hands'],
      coverage: 'Nodes across Mainland China',
      services: ['it-managed-services', 'it-hardware-maintenance'],
    },
  ],
};

const hk: ProjectsPage = {
  lead: '以可靠交付建立的長期合作 — 由電訊商節點到完整的數據中心營運。',
  note: '客戶名稱予以保密。詳細參考資料可在保密協議下應要求提供。',
  contactCta: '請使用本網站的聯絡表格。',
  highlights: '重點',
  duration: '時期',
  scope: '範圍',
  coverage: '覆蓋',
  figures: [
    { value: '2012', label: '超過 14 年持續節點維護' },
    { value: '2017', label: '超過 9 年穩定的數據中心營運' },
    { value: '64', label: 'GB200 GPU 伺服器已上架並完成調試' },
    { value: '40,000+', label: '已敷設並測試超過 40,000 條線纜' },
    { value: '7', label: '中國內地 · 香港 · 馬來西亞' },
  ],
  cases: [
    {
      id: 'hk-newspaper-operations',
      when: '2026',
      title: '香港某報社機房基礎設施營運',
      summary: '為香港一所報社的機房基礎設施提供持續營運及維護，自 2026 年 12 月開始。',
      highlights: ['2026 年 12 月開始'],
      duration: '2026 年 12 月至今（持續進行）',
      scope: ['機房及數據中心基礎設施營運及維護'],
      coverage: '香港',
      services: ['facilities-management'],
    },
    {
      id: 'hk-bank-maintenance',
      when: '2026',
      title: '香港某銀行基礎設施維保項目',
      summary: '為香港一所銀行提供持續的基礎設施維保，自 2026 年 12 月開始。',
      highlights: ['2026 年 12 月開始'],
      duration: '2026 年 12 月至今（持續進行）',
      scope: ['基礎設施維保'],
      coverage: '香港',
      services: ['critical-facilities-maintenance'],
    },
    {
      id: 'cyberjaya-gpu',
      when: '2025',
      title: '馬來西亞賽城的 GPU 全棧交付',
      summary:
        '在馬來西亞賽城（Cyberjaya）數據中心樞紐提供端到端 GPU 叢集交付，由空機櫃到正在運行的 AI 算力，以及經驗證的交接。',
      highlights: ['64 台 GB200 GPU 伺服器已上架並完成調試', '已敷設並測試超過 40,000 條線纜'],
      duration: '2025 年 5 月至 2025 年 10 月',
      scope: ['硬件安裝', '綜合佈線', 'InfiniBand／RoCE 運算網絡架構', '測試及驗收', '部署後支援'],
      coverage: '馬來西亞賽城（Cyberjaya）',
      services: ['it-ai-deployment', 'white-space-fit-out', 'testing-commissioning'],
    },
    {
      id: 'hong-kong-node-cabling',
      when: '長期合作',
      title: '香港的節點維護、佈線及設備搬遷',
      summary: '為一家領先的中國內地互聯網公司，由香港一支團隊負責持續的節點維護、綜合佈線及設備搬遷。',
      highlights: ['維護、佈線、搬遷三合一，由同一團隊負責', '24/7 遠端現場操作及回應支援'],
      duration: '長期委聘',
      scope: ['節點維護', '綜合佈線', '設備搬遷及遷移'],
      coverage: '香港',
      services: ['it-managed-services', 'white-space-fit-out'],
    },
    {
      id: 'malaysia-manpower',
      when: '長期合作',
      title: '馬來西亞的數據中心人力服務',
      summary: '為馬來西亞的數據中心營運提供駐場 FM／IT 人力團隊，由 ONE LINK 配備人員、培訓及管理。',
      highlights: ['駐場 FM／IT 人力團隊', '持續的長期人員配備及管理'],
      duration: '持續進行',
      scope: ['FM／IT 人力', '數據中心人員配備', '遠端現場操作及現場支援'],
      coverage: '馬來西亞',
      services: ['facilities-management', 'it-managed-services'],
    },
    {
      id: 'guangzhou-dc-operations',
      when: '2017',
      title: '廣州的數據中心營運及維護',
      summary: '為廣州一所數據中心提供完整的設施及 IT 營運，自 2017 年起穩定、經審計並持續運作。',
      highlights: ['2017 年開始營運及維護合作', '超過 9 年穩定的數據中心營運'],
      duration: '2017 年至今（持續進行）',
      scope: ['設施巡檢及監察', 'IT 營運', '容量及資產管理'],
      coverage: '中國廣州',
      services: ['facilities-management', 'it-managed-services'],
    },
    {
      id: 'china-carrier-nodes',
      when: '2012',
      title: '為中國的跨國電訊營運商提供節點維護',
      summary: '為該電訊營運商在中國各地的網絡節點提供持續營運及維護，自 2012 年起不曾中斷。',
      highlights: ['2012 年開始服務', '超過 14 年持續節點維護'],
      duration: '2012 年至今（持續進行）',
      scope: ['節點巡檢及維護', '故障處理', '備件及遠端現場操作'],
      coverage: '中國內地各地節點',
      services: ['it-managed-services', 'it-hardware-maintenance'],
    },
  ],
};

const cn: ProjectsPage = {
  lead: '以可靠交付建立的长期合作 — 由电信运营商节点到完整的数据中心运营。',
  note: '客户名称予以保密。详细参考资料可在保密协议下应要求提供。',
  contactCta: '请使用本网站的联系表单。',
  highlights: '重点',
  duration: '时期',
  scope: '范围',
  coverage: '覆盖',
  figures: [
    { value: '2012', label: '超过 14 年持续节点维护' },
    { value: '2017', label: '超过 9 年稳定的数据中心运营' },
    { value: '64', label: 'GB200 GPU 服务器已上架并完成调试' },
    { value: '40,000+', label: '已敷设并测试超过 40,000 条线缆' },
    { value: '7', label: '中国内地 · 香港 · 马来西亚' },
  ],
  cases: [
    {
      id: 'hk-newspaper-operations',
      when: '2026',
      title: '香港某报社机房基础设施运维',
      summary: '为香港一所报社的机房基础设施提供持续运营及维护，自 2026 年 12 月开始。',
      highlights: ['2026 年 12 月开始'],
      duration: '2026 年 12 月至今（持续进行）',
      scope: ['机房及数据中心基础设施运营及维护'],
      coverage: '香港',
      services: ['facilities-management'],
    },
    {
      id: 'hk-bank-maintenance',
      when: '2026',
      title: '香港某银行基础设施维保项目',
      summary: '为香港一所银行提供持续的基础设施维保，自 2026 年 12 月开始。',
      highlights: ['2026 年 12 月开始'],
      duration: '2026 年 12 月至今（持续进行）',
      scope: ['基础设施维保'],
      coverage: '香港',
      services: ['critical-facilities-maintenance'],
    },
    {
      id: 'cyberjaya-gpu',
      when: '2025',
      title: '马来西亚赛城的 GPU 全栈交付',
      summary:
        '在马来西亚赛城（Cyberjaya）数据中心枢纽提供端到端 GPU 集群交付，由空机柜到正在运行的 AI 算力，以及经验证的交接。',
      highlights: ['64 台 GB200 GPU 服务器已上架并完成调试', '已敷设并测试超过 40,000 条线缆'],
      duration: '2025 年 5 月至 2025 年 10 月',
      scope: ['硬件安装', '综合布线', 'InfiniBand／RoCE 运算网络架构', '测试及验收', '部署后支持'],
      coverage: '马来西亚赛城（Cyberjaya）',
      services: ['it-ai-deployment', 'white-space-fit-out', 'testing-commissioning'],
    },
    {
      id: 'hong-kong-node-cabling',
      when: '长期合作',
      title: '香港的节点维护、布线及设备搬迁',
      summary: '为一家领先的中国内地互联网公司，由香港一支团队负责持续的节点维护、综合布线及设备搬迁。',
      highlights: ['维护、布线、搬迁三合一，由同一团队负责', '24/7 远程现场操作及响应支持'],
      duration: '长期合作',
      scope: ['节点维护', '综合布线', '设备搬迁及迁移'],
      coverage: '香港',
      services: ['it-managed-services', 'white-space-fit-out'],
    },
    {
      id: 'malaysia-manpower',
      when: '长期合作',
      title: '马来西亚的数据中心人力服务',
      summary: '为马来西亚的数据中心运营提供驻场 FM／IT 人力团队，由 ONE LINK 配备人员、培训及管理。',
      highlights: ['驻场 FM／IT 人力团队', '持续的长期人员配备及管理'],
      duration: '持续进行',
      scope: ['FM／IT 人力', '数据中心人员配备', '远程现场操作及现场支持'],
      coverage: '马来西亚',
      services: ['facilities-management', 'it-managed-services'],
    },
    {
      id: 'guangzhou-dc-operations',
      when: '2017',
      title: '广州的数据中心运营及维护',
      summary: '为广州一所数据中心提供完整的设施及 IT 运营，自 2017 年起稳定、经审计并持续运行。',
      highlights: ['2017 年开始运营及维护合作', '超过 9 年稳定的数据中心运营'],
      duration: '2017 年至今（持续进行）',
      scope: ['设施巡检及监测', 'IT 运营', '容量及资产管理'],
      coverage: '中国广州',
      services: ['facilities-management', 'it-managed-services'],
    },
    {
      id: 'china-carrier-nodes',
      when: '2012',
      title: '为中国的跨国电信运营商提供节点维护',
      summary: '为该电信运营商在中国各地的网络节点提供持续运营及维护，自 2012 年起不曾中断。',
      highlights: ['2012 年开始服务', '超过 14 年持续节点维护'],
      duration: '2012 年至今（持续进行）',
      scope: ['节点巡检及维护', '故障处理', '备件及远程现场操作'],
      coverage: '中国内地各地节点',
      services: ['it-managed-services', 'it-hardware-maintenance'],
    },
  ],
};

const pages: Record<string, ProjectsPage> = { 'zh-hk': hk, 'zh-cn': cn, en };

export function projectsFor(localePath: string): ProjectsPage {
  if (localePath === 'zh-cn' || localePath === 'zh-CN') return cn;
  if (localePath === 'en' || localePath.startsWith('en')) return en;
  return pages[localePath] ?? hk;
}
