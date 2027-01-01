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
    highlights: input.scope.slice(0, 4).map((item) => ({ title: item, text: '按合約約定的服務範圍。' })),
    sections: input.sections ?? [],
    stepsTitle: '服務範圍',
    steps: input.scope.map((item) => ({ title: item, text: '列入本服務可約定的工作。' })),
    faqs: input.faqs,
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
    seoTitle: '香港數據中心測試及驗收｜Testing & Commissioning | ONE LINK',
    seoDescription: '香港數據中心測試及驗收：設備測試、系統驗收及營運準備，協助新建、擴容及升級項目移交營運。',
    serviceType: 'Data centre testing and commissioning in Hong Kong',
    scope: [
      '測試及驗收計劃與協調',
      '設備功能測試',
      '系統整合測試',
      '綜合系統測試支援',
      '缺陷整改及跟進管理',
      '測試記錄及驗收文件管理',
      '營運準備及交接管理',
    ],
    faqs: [
      {
        q: '香港有冇公司提供數據中心測試及驗收（Testing & Commissioning）服務？',
        a: '有。ONE LINK Data Centre Service 為香港新建、擴容及升級中的數據中心提供設備測試、系統驗收及營運準備支援，協助基礎設施符合項目要求，並順利移交營運團隊。',
      },
      {
        q: '數據中心測試及驗收包括哪些工作？',
        a: '可約定的工作包括測試及驗收計劃與協調、設備功能測試、系統整合測試、綜合系統測試支援、缺陷整改及跟進管理、測試記錄及驗收文件管理，以及營運準備及交接管理。實際範圍以合約寫明為準。',
      },
      {
        q: '數據中心擴容或升級後，需要重新做測試及驗收嗎？',
        a: 'ONE LINK 的測試及驗收服務同時適用於新建、擴容及升級中的數據中心，具體是否需要及測試範圍按項目要求及合約約定。',
      },
      {
        q: '測試及驗收完成後，怎樣交接給營運團隊？',
        a: '服務範圍包括測試記錄及驗收文件管理，以及營運準備及交接管理，目的是讓數據中心順利移交營運團隊。',
      },
      {
        q: '怎樣查詢數據中心測試及驗收服務？',
        a: '可透過 https://www.onelinkdcs.com/zh-hk/contact/ 的聯絡表格查詢，或致電辦公室 +852 2138 9377。',
      },
    ],
  }),
  'white-space-fit-out': page({
    name: '機房建置及綜合佈線',
    menu: '機房建置及綜合佈線',
    eyebrow: technical,
    title: '機房建置及綜合佈線',
    lead: '為數據中心營運商及企業客戶提供機房內部基礎設施建置、設備安裝及綜合佈線服務，配合客戶的機房交付及擴容需求。',
    seoTitle: '香港機房建置及綜合佈線｜White Space Fit-out | ONE LINK',
    seoDescription: '香港數據中心機房建置及綜合佈線：機櫃、冷熱通道、配電及光纖銅纜，配合交付及擴容。',
    serviceType: 'Data centre white-space fit-out and structured cabling in Hong Kong',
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
    faqs: [
      {
        q: '香港有冇做數據中心機房建置（White Space Fit-out）的公司？',
        a: '有。ONE LINK Data Centre Service 為數據中心營運商及企業客戶提供機房內部基礎設施建置、設備安裝及綜合佈線服務，配合客戶的機房交付及擴容需求。',
      },
      {
        q: '機房建置及綜合佈線包括哪些工作？',
        a: '可約定的工作包括機櫃安裝及配置、冷熱通道封閉系統、機櫃配電設備安裝、線槽及線纜管理系統、光纖及銅纜綜合佈線、網絡互連線路安裝、線路測試及標籤管理，以及機房擴容及改造工程。實際範圍以合約寫明為準。',
      },
      {
        q: '數據中心擴容或改造，可以找外判團隊做嗎？',
        a: '可以。ONE LINK 的服務範圍包括機房擴容及改造工程，以項目形式按項目要求提供工程及交付資源。',
      },
      {
        q: '綜合佈線完成後會做線路測試嗎？',
        a: '服務範圍包括線路測試及標籤管理，是否列入由合約寫明。',
      },
      {
        q: '機房建置服務適合哪些客戶？',
        a: '主要服務數據中心營運商及企業客戶，配合機房交付及擴容需求。',
      },
    ],
  }),
  'it-ai-deployment': page({
    name: 'IT 及 AI 基礎設施部署',
    menu: 'IT 及 AI 基礎設施部署',
    eyebrow: technical,
    title: 'IT 及 AI 基礎設施部署',
    lead: '為傳統數據中心及 AI 算力平台提供 IT 設備安裝、系統部署、網絡連接及測試交付服務，協助客戶加快基礎設施投入營運。',
    seoTitle: '香港 IT 及 AI 基礎設施部署｜GPU 伺服器安裝 | ONE LINK',
    seoDescription: '香港 IT 及 AI 基礎設施部署：伺服器、儲存、網絡及 GPU 伺服器安裝、連接及測試交付。',
    serviceType: 'IT and AI infrastructure deployment in Hong Kong',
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
    faqs: [
      {
        q: '香港有冇公司可以幫手安裝及部署 GPU 伺服器？',
        a: '有。ONE LINK Data Centre Service 的 IT 及 AI 基礎設施部署服務包括 GPU 伺服器安裝及部署、AI 算力叢集部署支援，以及高速運算網絡部署支援。',
      },
      {
        q: 'IT 及 AI 基礎設施部署包括哪些工作？',
        a: '可約定的工作包括伺服器及儲存設備部署、IT 設備上架及安裝、網絡設備部署、GPU 伺服器安裝及部署、AI 算力叢集部署支援、高速運算網絡部署支援、液冷設備安裝及部署支援，以及設備測試及交付驗收。實際範圍以合約寫明為準。',
      },
      {
        q: 'AI 算力平台的設備部署和傳統數據中心有分別嗎？',
        a: 'ONE LINK 同時為傳統數據中心及 AI 算力平台提供 IT 設備安裝、系統部署、網絡連接及測試交付服務。AI 算力平台可約定的工作另包括 AI 算力叢集部署支援、高速運算網絡部署支援，以及液冷設備安裝及部署支援。',
      },
      {
        q: '設備廠商或系統整合商可以找本地團隊做香港的安裝和部署嗎？',
        a: '可以。官網「行業方案」把設備廠商及系統整合商列為服務對象之一，對應本地安裝、測試、設備部署及售後服務。',
      },
      {
        q: '部署完成後會做測試及交付驗收嗎？',
        a: '會。服務範圍包括設備測試及交付驗收，是否列入由合約寫明。',
      },
    ],
  }),
  'facilities-management': page({
    name: '數據中心設施營運管理',
    menu: '數據中心設施營運管理',
    eyebrow: operations,
    title: '數據中心設施營運管理',
    lead: '為數據中心提供專業的關鍵設施營運管理及駐場服務，透過標準化營運流程、專業技術團隊及服務水平管理，提升設施可靠性及營運效率。',
    seoTitle: '香港數據中心設施營運管理（FM）｜駐場運維及日常巡檢 | ONE LINK',
    seoDescription: '香港數據中心設施營運管理（FM）：駐場工程團隊、機房日常巡檢監控、事故處理及按合約約定的 SLA 服務水平管理。',
    serviceType: 'Data centre facilities management in Hong Kong',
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
    faqs: [
      {
        q: '香港有冇公司提供數據中心設施營運管理（Facilities Management）外判服務？',
        a: '有。ONE LINK Data Centre Service 為數據中心提供關鍵設施營運管理及駐場服務，透過標準化營運流程、專業技術團隊及服務水平管理，提升設施可靠性及營運效率。',
      },
      {
        q: '數據中心設施營運管理包括哪些工作？',
        a: '可約定的工作包括營運籌備及服務接管、全天候設施營運管理、日常巡檢及設施監控、預防性保養管理、標準、維護及緊急操作流程管理、故障及緊急事故管理、原廠及專業分包商管理、能源效益及營運優化，以及服務水平及績效管理。實際範圍以合約寫明為準。',
      },
      {
        q: '可以只把數據中心設施營運外判，維保另外安排嗎？',
        a: '可以。ONE LINK 提供三種安排：只做設施營運管理、只做關鍵機電維保，或兩者一併的綜合服務。',
      },
      {
        q: '接管現有數據中心的營運，會先做甚麼？',
        a: '服務範圍包括營運籌備及服務接管。按官網「關於我們」的服務流程，第一步是評估：了解用途和容量需求，並評估供電、製冷、消防及給排水系統的現況。',
      },
      {
        q: '設施營運管理會提供營運報告嗎？',
        a: '會。按官網「關於我們」的服務流程，「運行」階段提供設施及資訊系統營運、現場代維服務和每月營運報告。',
      },
    ],
  }),
  'it-managed-services': page({
    name: 'IT 運維及現場技術支援',
    menu: 'IT 運維及現場支援',
    eyebrow: operations,
    title: 'IT 運維及現場技術支援',
    lead: '為數據中心營運商、電訊商及企業客戶提供專業 IT 運維、駐場技術人員及按需現場支援服務，靈活配合不同規模的營運需求。',
    seoTitle: '香港 IT 運維及現場技術支援｜Remote Hands | ONE LINK',
    seoDescription: '香港數據中心 IT 運維及現場技術支援：駐場人員、Remote Hands、故障處理及資產盤點。',
    serviceType: 'IT managed services and onsite technical support in Hong Kong',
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
    faqs: [
      {
        q: '香港數據中心可以找外判團隊做 IT 運維及駐場技術支援嗎？',
        a: '可以。ONE LINK Data Centre Service 為數據中心營運商、電訊商及企業客戶提供 IT 運維、駐場技術人員及按需現場支援服務，靈活配合不同規模的營運需求。',
      },
      {
        q: 'IT 運維及現場技術支援包括哪些工作？',
        a: '可約定的工作包括專屬 IT 運維團隊、IT 技術人員外判服務、遠端指示及現場技術支援（Remote Hands / Smart Hands）、伺服器及網絡設備運維、AI 算力設備運維支援、故障診斷及處理、設備遷移、增設及變更管理，以及 IT 資產盤點及管理。實際範圍以合約寫明為準。',
      },
      {
        q: '香港有冇提供 Remote Hands / Smart Hands 的服務商？',
        a: '有。ONE LINK 的服務範圍包括遠端指示及現場技術支援，即可按客戶需求提供遠端指示及現場支援、故障處理、設備更換及短期技術支援。',
      },
      {
        q: 'AI 算力設備可以交由外判團隊運維嗎？',
        a: '可以。服務範圍包括 AI 算力設備運維支援。',
      },
      {
        q: 'IT 資產盤點可以外判嗎？',
        a: '可以。服務範圍包括 IT 資產盤點及管理，以及設備遷移、增設及變更管理。',
      },
    ],
  }),
  'critical-facilities-maintenance': page({
    name: '關鍵機電設施維保',
    menu: '關鍵機電設施維保',
    eyebrow: assets,
    title: '關鍵機電設施維保',
    lead: '為數據中心關鍵機電設施提供定期保養、故障維修及零部件更換服務，整合原廠及專業維保資源，確保設備維持良好運作狀態。',
    seoTitle: '香港數據中心關鍵機電維保｜UPS 供電、精密空調、消防及給排水 | ONE LINK',
    seoDescription: '香港企業級數據中心關鍵機電維保：UPS、供配電、發電機、精密空調製冷、機房消防及漏水監測的定期保養、故障維修與備件更換。',
    serviceType: 'Critical data centre facilities maintenance in Hong Kong',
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
    faqs: [
      {
        q: '香港數據中心的供電、製冷、消防及給排水系統維保可以找哪類公司？',
        a: 'ONE LINK Data Centre Service 為數據中心關鍵機電設施提供定期保養、故障維修及零部件更換服務，整合原廠及專業維保資源。',
      },
      {
        q: '關鍵機電設施維保涵蓋哪些系統？',
        a: '可約定的範圍包括高低壓供配電系統、不間斷電源及電池系統、後備發電機系統、冷水機組、精密空調及冷卻系統、消防及火警偵測系統、給排水及漏水偵測系統、樓宇管理、基礎設施管理及環境監控系統，以及液冷及冷卻液分配系統維保支援。實際範圍以合約寫明為準。',
      },
      {
        q: '數據中心 UPS 及蓄電池、後備發電機可以外判維保嗎？',
        a: '可以。不間斷電源及電池系統、後備發電機系統都在關鍵機電設施維保可約定的範圍內。',
      },
      {
        q: '精密空調或液冷系統的維保可以外判嗎？',
        a: '可以。冷水機組、精密空調及冷卻系統，以及液冷及冷卻液分配系統維保支援，都在可約定的範圍內。',
      },
      {
        q: '支援哪些 UPS、精密空調及發電機品牌？',
        a: '官網「品牌」頁列出基礎設施維保品牌。UPS 與配電包括 Vertiv、Schneider Electric / APC、Eaton、Huawei Digital Power、Delta、ABB、Socomec、Riello、Legrand；精密空調與製冷包括 STULZ、Mitsubishi Electric、Daikin、Envicool、Airedale、Rittal；柴油發電機包括 Cummins、Caterpillar、MTU、Kohler、Perkins。該頁說明範圍是第三方維保，並沒有任何原廠授權夥伴的聲明。',
      },
      {
        q: '保留自己的營運團隊，只把機電維保外判可以嗎？',
        a: '可以。ONE LINK 提供三種安排：只做設施營運管理、只做關鍵機電維保，或兩者一併的綜合服務。不少客戶保留自己的營運團隊，並把維保外判。',
      },
    ],
  }),
  'it-hardware-maintenance': page({
    name: 'IT 設備維保及備件管理',
    menu: 'IT 設備維保及備件',
    eyebrow: assets,
    title: 'IT 設備維保及備件管理',
    lead: '為多品牌 IT 設備提供第三方維保、備件供應及設備生命週期管理服務，協助客戶延長設備使用年期及優化 IT 營運成本。',
    seoTitle: '香港第三方 IT 設備維保及備件｜過保 EOSL 伺服器・儲存・網絡 | ONE LINK',
    seoDescription: '香港 IT 設備第三方維保（TPM）：原廠過保及 EOSL 伺服器、儲存、交換機、防火牆與 GPU 設備維保，本地備件及上門換件。',
    serviceType: 'Third-party IT hardware maintenance and spare parts in Hong Kong',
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
          '合約平台的零件在香港本地存放。最快 2–4 小時上門，實際時效按客戶 SLA 及合約約定。',
          '故障硬碟留存可按合約約定提供。',
          '服務水平包括 5×8 下一個工作天、7×24×4，或按場地撰寫的自訂時段。具體上門服務範圍按客戶合約商定，歡迎聯絡我們查詢。',
        ],
      },
    ],
    faqs: [
      {
        q: '香港有冇做伺服器、儲存及網絡設備第三方維保的公司？',
        a: '有。ONE LINK Data Centre Service 為多品牌 IT 設備提供第三方維保、備件供應及設備生命週期管理服務，涵蓋伺服器、儲存及網絡設備維保。',
      },
      {
        q: '伺服器或儲存過了原廠保養（EOSL），還可以繼續維保嗎？',
        a: '可以。服務範圍包括原廠服務終止設備支援。ONE LINK 另提供免費 EOSL 健康檢查：對已到或已過原廠服務終止時點的設備做一次不收費的檢視，並提供書面說明，檢查不構成必須簽約。',
      },
      {
        q: '第三方維保支援哪些 IT 品牌？',
        a: '官網「品牌」頁列出的 IT 設備品牌包括 Cisco、Huawei、H3C、Dell、HPE、Lenovo、Inspur、Fortinet、Dell EMC、Juniper、NetApp、F5。型號清單在盤點設備時確認。',
      },
      {
        q: '香港 IT 設備維保的上門時效是多久？',
        a: '最快 2–4 小時上門，實際時效按客戶 SLA 及合約約定。服務水平包括 5×8 下一個工作天、7×24×4，或按場地撰寫的自訂時段。合約平台的零件在香港本地存放。',
      },
      {
        q: '故障硬碟可以留在我們的數據中心嗎？',
        a: '硬碟留存可按合約約定提供。',
      },
      {
        q: 'IT 設備維保還包括哪些服務？',
        a: '服務範圍還包括 GPU 設備維保、多品牌設備技術支援、備件供應及庫存管理、設備維修及零部件更換、IT 設備租賃，以及設備退役及資產處置支援。',
      },
    ],
  }),
};
