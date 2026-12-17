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
    highlights: input.scope.slice(0, 4).map((item) => ({ title: item, text: '按合約約定的服務範圍。' })),
    sections: input.sections ?? [],
    stepsTitle: '服務範圍',
    steps: input.scope.map((item) => ({ title: item, text: '列入本服務可約定的工作。' })),
    faqs: [
      { q: '服務範圍如何確定？', a: '以本頁所列項目為基礎，並在合約中寫明實際範圍。' },
      { q: '如何提出查詢？', a: '請使用網站上的聯絡表格。' },
    ],
  };
}

const technical = '技術及項目服務';
const operations = '營運管理服務';
const assets = '設備維保及資產服務';

export const services: Dict['services'] = {
  'testing-commissioning': page({
    name: '測試及驗收',
    menu: '測試及驗收',
    eyebrow: technical,
    title: '測試及驗收',
    lead: '為新建、擴容及升級中的數據中心提供設備測試、系統驗收及營運準備支援，確保基礎設施符合項目要求，並順利移交營運團隊。',
    scope: [
      '測試及驗收計劃與協調',
      '設備功能測試',
      '系統整合測試',
      '綜合系統測試支援',
      '缺陷整改及跟進管理',
      '測試記錄及驗收文件管理',
      '營運準備及交接管理',
    ],
  }),
  'white-space-fit-out': page({
    name: '機房建置及綜合佈線',
    menu: '機房建置及綜合佈線',
    eyebrow: technical,
    title: '機房建置及綜合佈線',
    lead: '為數據中心營運商及企業客戶提供機房內部基礎設施建置、設備安裝及綜合佈線服務，配合客戶的機房交付及擴容需求。',
    scope: [
      '機櫃安裝及配置',
      '冷熱通道封閉系統',
      '機櫃配電設備安裝',
      '線槽及線纜管理系統',
      '光纖及銅纜綜合佈線',
      '網絡互連線路安裝',
      '線路測試及標籤管理',
      '機房擴容及改造工程',
    ],
  }),
  'it-ai-deployment': page({
    name: 'IT 及 AI 基礎設施部署',
    menu: 'IT 及 AI 基礎設施部署',
    eyebrow: technical,
    title: 'IT 及 AI 基礎設施部署',
    lead: '為傳統數據中心及 AI 算力平台提供 IT 設備安裝、系統部署、網絡連接及測試交付服務，協助客戶加快基礎設施投入營運。',
    scope: [
      '伺服器及儲存設備部署',
      'IT 設備上架及安裝',
      '網絡設備部署',
      'GPU 伺服器安裝及部署',
      'AI 算力叢集部署支援',
      '高速運算網絡部署支援',
      '液冷設備安裝及部署支援',
      '設備測試及交付驗收',
    ],
  }),
  'facilities-management': page({
    name: '數據中心設施營運管理',
    menu: '設施營運管理',
    eyebrow: operations,
    title: '數據中心設施營運管理',
    lead: '為數據中心提供專業的關鍵設施營運管理及駐場服務，透過標準化營運流程、專業技術團隊及服務水平管理，提升設施可靠性及營運效率。',
    scope: [
      '營運籌備及服務接管',
      '全天候設施營運管理',
      '日常巡檢及設施監控',
      '預防性保養管理',
      '標準、維護及緊急操作流程管理',
      '故障及緊急事故管理',
      '原廠及專業分包商管理',
      '能源效益及營運優化',
      '服務水平及績效管理',
    ],
  }),
  'it-managed-services': page({
    name: 'IT 運維及現場技術支援',
    menu: 'IT 運維及現場支援',
    eyebrow: operations,
    title: 'IT 運維及現場技術支援',
    lead: '為數據中心營運商、電訊商及企業客戶提供專業 IT 運維、駐場技術人員及按需現場支援服務，靈活配合不同規模的營運需求。',
    scope: [
      '專屬 IT 運維團隊',
      'IT 技術人員外判服務',
      '遠端指示及現場技術支援',
      '伺服器及網絡設備運維',
      'AI 算力設備運維支援',
      '故障診斷及處理',
      '設備遷移、增設及變更管理',
      'IT 資產盤點及管理',
    ],
  }),
  'critical-facilities-maintenance': page({
    name: '關鍵機電設施維保',
    menu: '關鍵機電設施維保',
    eyebrow: assets,
    title: '關鍵機電設施維保',
    lead: '為數據中心關鍵機電設施提供定期保養、故障維修及零部件更換服務，整合原廠及專業維保資源，確保設備維持良好運作狀態。',
    scope: [
      '高低壓供配電系統',
      '不間斷電源及電池系統',
      '後備發電機系統',
      '冷水機組、精密空調及冷卻系統',
      '消防及火警偵測系統',
      '給排水及漏水偵測系統',
      '樓宇管理、基礎設施管理及環境監控系統',
      '液冷及冷卻液分配系統維保支援',
    ],
    sections: [
      {
        heading: '三種安排',
        paragraphs: [
          '只做設施營運管理、只做關鍵機電維保，或兩者一併的綜合服務。不少客戶保留自己的營運團隊，並把維保外判。',
        ],
      },
    ],
  }),
  'it-hardware-maintenance': page({
    name: 'IT 設備維保及備件管理',
    menu: 'IT 設備維保及備件',
    eyebrow: assets,
    title: 'IT 設備維保及備件管理',
    lead: '為多品牌 IT 設備提供第三方維保、備件供應及設備生命週期管理服務，協助客戶延長設備使用年期及優化 IT 營運成本。',
    scope: [
      '第三方設備維保',
      '多品牌設備技術支援',
      '伺服器、儲存及網絡設備維保',
      'GPU 設備維保',
      '備件供應及庫存管理',
      '原廠服務終止設備支援',
      '設備維修及零部件更換',
      'IT 設備租賃',
      '設備退役及資產處置支援',
    ],
    sections: [
      {
        heading: '香港維保安排',
        paragraphs: [
          '合約平台的零件在香港本地存放。在對應的服務水平下，工程師於兩至四小時內到達香港現場。',
          '故障硬碟可以留在你的場地，不必離開建築物。ONE LINK 會為維保服務購買相應的商業保險。',
          '服務水平包括 5×8 下一個工作天、7×24×4，或按場地撰寫的自訂時段。具體上門服務範圍按客戶合約商定，歡迎聯絡我們查詢。',
        ],
      },
    ],
  }),
};
