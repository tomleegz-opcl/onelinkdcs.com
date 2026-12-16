import type { Dict } from '../types';
import { services } from './services';

const zhHk = {
  introVideo: {
    eyebrow: '簡介',
    title: 'ONE LINK 短片',
    lead: '一段關於 ONE LINK 的簡介。按下播放才會開始，不會自動播出。',
    pendingFile: '這段影片檔尚未放進網站。海報與字幕已經備妥。',
    pendingYoutube: '已選擇 YouTube 嵌入，但尚未填上影片編號。',
    play: '播放簡介',
    captions: '粵語字幕',
  },
  meta: {
    siteName: 'ONE LINK',
    legalName: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED',
    description: 'ONE LINK Data Centre Service 營運並維保數據中心，服務香港及亞洲。',
  },
  nav: {
    primary: '主要',
    services: '服務',
    brands: '品牌',
    locations: '地區',
    eosl: 'EOSL 檢查',
    about: '關於',
    contact: '聯絡',
    menu: '選單',
    language: '語言',
  },
  actions: {
    contact: '聯絡團隊',
    eosl: '預約免費 EOSL 檢查',
    allServices: '全部服務',
    discuss: '談談項目',
  },
  footer: {
    blurb: '覆蓋數據中心全生命周期的服務。香港是第一個市場，並服務亞洲。',
    services: '服務',
    company: '公司',
    contact: '聯絡',
    inquiry: '填寫詢價表格',
    rights: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED。保留所有權利。',
    region: '香港 · 亞洲',
    privacy: '隱私政策',
  },
  form: {
    name: '姓名',
    company: '公司',
    email: '工作電郵',
    phone: '電話',
    topic: '主題',
    message: '我們可以怎樣幫忙？',
    equipment: '設備摘要',
    city: '場地城市',
    window: '方便聯絡的時段',
    submitInquiry: '送出查詢',
    submitEosl: '預約健康檢查',
    required: '必填',
    honeypot: '公司網站',
    consentBefore: '提交即表示你同意我們的《',
    consentLink: '隱私政策',
    consentAfter: '》。',
    topics: [
      { value: 'infrastructure', label: '基礎設施維保' },
      { value: 'maintenance', label: '維保與備件' },
      { value: 'gpu-repair', label: 'GPU 與運算伺服器維修' },
      { value: 'rental', label: '設備租賃' },
      { value: 'support', label: '技術支援' },
      { value: 'operations', label: '營運' },
      { value: 'gpu-delivery', label: 'GPU 全棧交付' },
      { value: 'eosl', label: 'EOSL 健康檢查' },
      { value: 'other', label: '其他' },
    ],
  },
  sla: {
    heading: '香港服務水平套餐',
    intro: '選擇時鐘。工程師團隊相同，改變的是時段與回應目標。',
    package: '套餐',
    hours: '時段',
    response: '回應',
    rows: [
      { code: '5×8 NBD', hours: '辦公時間，每週五天', response: '下一個工作天' },
      { code: '7×24×4', hours: '全週全天', response: '四小時回應' },
      { code: 'Custom', hours: '由你定義的時段', response: '在合約中約定' },
    ],
    footnote: '套餐包含香港現場到場時，目標一般為 2 至 4 小時。合約會寫明場地與計時方式。',
  },
  advantages: [
    { title: '香港備件倉', text: '合約平台的零件在本地存放。' },
    { title: '2 至 4 小時現場回應', text: '在對應的服務水平下，工程師於兩至四小時內到達香港現場。' },
    { title: '故障硬碟保留', text: '故障硬碟可以留在你的場地，不必離開建築物。' },
    { title: '商業保險', text: 'ONE LINK 會為維保服務購買相應的商業保險。' },
    { title: '服務水平套餐', text: '5×8 下一個工作天、7×24×4，或按場地撰寫的自訂時段。' },
    { title: '免費 EOSL 健康檢查', text: '對即將或已經離開原廠支援的設備，做一次不收費的檢視。' },
  ],
  home: {
    seoTitle: '數據中心服務 香港 | ONE LINK',
    seoDescription:
      '香港及亞洲的數據中心服務：營運、基礎設施維保（供電、製冷、消防、給排水），以及第三方 IT 維保。包括 GPU 伺服器維修、設備租賃與多品牌技術支援。',
    eyebrow: '數據中心服務 · 香港與亞洲',
    title: '數據中心全生命周期的一個夥伴。',
    lead: 'ONE LINK Data Centre Service 為香港及亞洲的數據中心提供營運與維保。香港是第一個市場。工作涵蓋日常營運、基礎設施維保（供電、製冷、消防、給排水），然後是第三方維保、備件、租賃、晶片級維修，以及多品牌技術支援。',
    lifecycleTitle: '完整生命周期',
    lifecycleLead: '目錄涵蓋日常營運、維持機房運行的設施系統，以及原廠保養期結束後仍要維持的 IT 設備。',
    hkTitle: '為生產機房而設的香港維保',
    hkLead:
      '第一階段在香港的硬件服務最完整：本地倉庫、寫明的到場目標，以及可以寫進合約的服務水平。ONE LINK 與香港本地電訊夥伴合作。',
    whyTitle: '關於 ONE LINK',
    whyBody:
      'ONE LINK Data Centre Service 是 ONE LINK (HK) TECHNOLOGY CO., LIMITED 旗下的數據中心服務品牌，與深圳網度科技有限公司合作，依託深圳網度在中國內地的 IT 設備維保經驗，為香港及亞洲客戶提供服務。',
    brandsTitle: '我們維保的平台',
    brandsLead: '為你機櫃裏已有的 IT 品牌做第三方維保，並涵蓋 UPS、配電、精密製冷與柴油發電機的基礎設施維保品牌。這不是原廠授權的聲明。',
    audiencesTitle: '服務對象',
    audiences: [
      { title: '伺服器與硬件廠商', text: '需要交付、保養跟進與維修產能的廠商計劃。' },
      { title: '電訊商與數據中心營運商', text: '向自己的客戶交付容量的托管營運商。' },
      { title: '金融與企業資訊部門', text: '修復過程的記錄，與修復本身同樣重要。' },
    ],
    faqTitle: '最先會問的問題',
    faqs: [
      {
        q: '你們覆蓋數據中心生命周期的哪些部分？',
        a: '營運、基礎設施維保（供電、製冷、消防、給排水）、第三方維保與備件、GPU 與運算伺服器維修、設備租賃、多品牌技術支援，以及 GPU 叢集交付。',
      },
      {
        q: '這是一家只做香港的公司嗎？',
        a: '不是。ONE LINK Data Centre Service 立足香港，服務香港及亞洲客戶。香港設有本地備件倉並提供上門服務，是我們的首個服務據點；亞洲其他地區的需求可按項目評估及安排，並會隨業務拓展陸續增設服務據點。',
      },
      {
        q: '甚麼是第三方維保？',
        a: '原廠保養期結束後的維護，範圍對標原廠：現場換件、本地備件，以及 5×8 下一個工作天或 7×24×4 等服務水平。',
      },
      {
        q: '查詢多久會回覆？',
        a: '我們力求在一個工作天內回覆。',
      },
    ],
    ctaTitle: '告訴我們場地、設備與時鐘。',
    ctaBody: '一份基礎設施清單、一份 IT 設備清單，或一個叢集。我們力求一個工作天內回覆。',
  },
  servicesIndex: {
    seoTitle: '數據中心服務 | ONE LINK',
    seoDescription:
      '數據中心服務：營運、基礎設施維保（供電、製冷、消防、給排水）、第三方 IT 維保、GPU 伺服器維修、租賃、技術支援與 GPU 叢集交付。',
    eyebrow: '服務',
    title: '覆蓋數據中心生命周期的服務',
    lead: '基礎設施維保排在 IT 設備維保之前。香港硬件維保現在就可以商談範圍。營運與叢集交付按項目確定，包括日後亞洲其他地方的場地。',
    groups: {
      operate: { title: '營運', text: '設施與資訊系統營運、現場代工，以及指名的駐場經理。' },
      maintain: { title: '維保', text: '先是供電、製冷、消防與給排水，然後是 IT 設備。' },
      deliver: { title: '交付 GPU 叢集', text: '由空機櫃到通過驗收的訓練環境。' },
    },
  },
  services,
  brandsPage: {
    seoTitle: '第三方維保支援品牌 | ONE LINK',
    seoDescription:
      '香港第三方維保品牌：IT 設備包括 Cisco、Huawei、H3C、Dell、Lenovo、Inspur、Fortinet、Dell EMC、Juniper、NetApp 與 F5；基礎設施維保涵蓋 UPS、配電、精密製冷與柴油發電機。',
    keywords:
      'Cisco, Huawei, H3C, Dell, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp, F5, Vertiv, 維諦, Schneider Electric, APC, 施耐德, Eaton, 伊頓, Huawei Digital Power, 華為數字能源, Delta, 台達, ABB, Socomec, 溯高美, Riello, 力博, Legrand, 羅格朗, STULZ, 世圖茲, Mitsubishi Electric, 三菱電機, Daikin, 大金, Envicool, 英維克, Airedale, Rittal, 威圖, Cummins, 康明斯, Caterpillar, 卡特彼勒, MTU, Kohler, 科勒, Perkins, 珀金斯',
    eyebrow: '品牌',
    title: '支援品牌',
    lead: '本頁分兩組：機櫃內的 IT 設備品牌，以及 UPS、配電、精密製冷與柴油發電機的基礎設施維保品牌。範圍是第三方維保。本頁沒有任何原廠授權夥伴的聲明。',
    jump: '本頁目錄',
    disclaimer: '型號清單在盤點設備時確認。免費 EOSL 健康檢查是開始這份清單最簡單的方法。',
    itTitle: 'IT 設備品牌',
    itLead: '伺服器、儲存、網絡與安全。',
    facilityTitle: '基礎設施維保品牌',
    facilityLead: 'UPS、配電、精密製冷與柴油發電機。',
    facilityGroups: {
      'ups-power': 'UPS 與配電',
      'precision-cooling': '精密空調與製冷',
      'diesel-generators': '柴油發電機',
    },
    brandsMore: '查看全部品牌',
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
    vertiv: { name: 'Vertiv（維諦）', short: '前稱 Emerson Network Power / Liebert' },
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
    seoTitle: '服務地區 | ONE LINK Data Centre Service',
    seoDescription: 'ONE LINK 的服務地區。香港已經公布，設有備件倉與現場維保。亞洲其他市場隨後。',
    eyebrow: '地區',
    title: '現在是香港。並面向亞洲。',
    lead: '已公布的營運地點是香港。其他市場列在這裏，讓版圖清楚。尚未有專頁的市場，本網站不刊登辦公室地址。',
    activeLabel: '已公布地點',
    plannedLabel: '稍後的市場',
    plannedNote: '尚未作為已公布的辦公室。該市場可以接受查詢時，才會加入專頁。',
    view: '查看香港',
  },
  marketNames: {
    'hong-kong': '香港',
    singapore: '新加坡',
    malaysia: '馬來西亞',
    thailand: '泰國',
    vietnam: '越南',
    indonesia: '印尼',
    philippines: '菲律賓',
  },
  locations: {
    'hong-kong': {
      name: '香港',
      seoTitle: '數據中心服務 香港 | 備件與服務水平 | ONE LINK',
      seoDescription:
        '香港數據中心服務：本地備件倉、2 至 4 小時現場回應、故障硬碟保留，以及由 5×8 NBD 至 7×24×4 的服務水平套餐。',
      eyebrow: '香港',
      title: '香港',
      lead: '第一個市場。備件倉、現場工程師，以及為生產機房而寫的服務水平。亞洲其他市場的專頁會沿用這一頁的方式。',
      sections: [
        {
          heading: '備件倉',
          paragraphs: [
            '合約零件存放在香港，現場換件不必等候遠方倉庫。到訪規則在協議中確認，不在此公布。',
          ],
        },
        {
          heading: '現場覆蓋',
          paragraphs: [
            '套餐包含到場時，工程師於兩至四小時內到達香港現場。合約會指名場地。具體上門服務範圍按客戶合約商定，歡迎聯絡我們查詢。',
          ],
        },
        {
          heading: '電訊夥伴',
          paragraphs: [
            'ONE LINK 與香港本地電訊夥伴合作。',
          ],
        },
      ],
      faqs: [
        {
          q: '香港有哪些服務水平選項？',
          a: '5×8 下一個工作天、7×24×4，以及自訂。包含現場到場時，目標為兩至四小時。',
        },
        {
          q: '故障硬碟可以留在我們的數據中心嗎？',
          a: '可以。故障硬碟保留會寫進協議。',
        },
        {
          q: '有沒有新加坡專頁？',
          a: '還沒有。新加坡、馬來西亞、泰國、越南、印尼與菲律賓是稍後的市場。已公布的地點是香港。',
        },
      ],
    },
  },
  eosl: {
    seoTitle: '免費 EOSL 健康檢查 香港 | ONE LINK',
    seoDescription: '為香港的伺服器、儲存與網絡設備提供免費的服務終止健康檢查。在選擇維保套餐之前，先看哪些設備已離開原廠支援。',
    eyebrow: 'EOSL',
    title: '免費服務終止健康檢查',
    lead: '對已到或已過原廠服務終止時點的設備，做一次不收費的檢視。你會收到一份書面說明：覆蓋缺口，以及值得討論的維保選項。這不構成必須簽約。',
    points: [
      { title: '不收費', text: '健康檢查本身免費。' },
      { title: '你的清單', text: '品牌、大約數量與場地城市，就足以開始。' },
      { title: '書面結果', text: '哪些設備暴露，以及哪一種服務水平值得下一步討論。' },
      { title: '然後由你決定', text: '維保、支援、租賃，或都不做。檢查不是承諾。' },
    ],
    expectTitle: '我們需要你提供',
    expect: ['一份設備清單或表格，型號不完整也可以。', '品牌與大約數量。', '場地所在城市。街道地址可以稍後再給。', '一位可以回答跟進問題的聯絡人。'],
    formTitle: '預約檢查',
    formLead: '告訴我們設備情況。我們力求一個工作天內回覆。',
    faqs: [
      { q: 'EOSL 健康檢查真的免費嗎？', a: '是。檢視不收費。其後的維保合約是另一項決定。' },
      { q: '我們會收到甚麼？', a: '一份書面摘要：哪些設備看來已到服務終止、覆蓋哪裏偏薄，以及可以討論的維保選項。' },
      { q: '哪些設備可以檢查？', a: '我們維保的品牌旗下的伺服器、儲存、網絡及相關硬件。若平台不在清單內，我們會說明。' },
    ],
  },
  about: {
    seoTitle: '關於 ONE LINK Data Centre Service',
    seoDescription: 'ONE LINK Data Centre Service 是 ONE LINK (HK) TECHNOLOGY CO., LIMITED 旗下的數據中心服務品牌，與深圳網度科技有限公司合作，服務香港及亞洲。',
    eyebrow: '關於',
    title: '陪伴數據中心整個生命周期的夥伴。',
    lead: 'ONE LINK Data Centre Service 為香港及亞洲正在營運機房的團隊，提供日常營運、基礎設施維保、IT 設備維保與 GPU 叢集交付。',
    jvTitle: '合作夥伴',
    jvBody:
      'ONE LINK Data Centre Service 是 ONE LINK (HK) TECHNOLOGY CO., LIMITED 旗下的數據中心服務品牌，與深圳網度科技有限公司合作，致力拓展香港及亞洲市場；在 IT 設備維保服務上，我們依託深圳網度在中國內地的豐富資源與經驗，為香港及亞洲客戶提供服務。',
    visionTitle: '願景',
    vision: '成為人工智能時代領先的數據中心服務夥伴，以我們的資產投入，成就客戶的輕資產營運。',
    missionTitle: '使命',
    mission: '理解人工智能，亦在意碳：為必須持續運行的數據中心，提供耐久而審慎的服務。',
    valuesTitle: '價值觀',
    values: [
      { title: '誠信', text: '服務承諾清晰載於合約，並如實履行。' },
      { title: '簡明', text: '一個夥伴，貫穿數據中心全生命周期。' },
      { title: '嚴謹', text: '每項工作都有完整記錄、驗收測試和專責負責人，可追溯，經得起審計。' },
      { title: '在地', text: '本地備件，本地工程師，快速響應。' },
    ],
    audiencesTitle: '服務對象',
    audiences: [
      { title: '硬件廠商', text: '在原廠保養以外，還需要額外交付和維修產能的廠商。' },
      { title: '營運商', text: '需要可靠交付和維運支援的電訊商及數據中心營運商。' },
      { title: '企業機構', text: '對維修記錄和合規要求嚴格的金融及其他機構。' },
    ],
    pathTitle: '服務流程',
    pathLead: '由單一機房起步，按相同流程逐步擴展到更大範圍。',
    path: [
      { title: '評估', text: '了解用途和容量需求，評估供電、製冷、消防及給排水系統的現況。' },
      { title: '運行', text: '提供設施及資訊系統營運、現場代維服務和每月營運報告。' },
      { title: '基礎設施維保', text: '供電、製冷、消防及給排水系統的定期巡檢、故障診斷、維修和書面報告。' },
      { title: '設備維保', text: '伺服器、儲存及網絡設備的維保、維修和備件支援，服務水平以合約約定為準。' },
    ],
    regionTitle: '服務地區',
    regionBody: '立足香港，服務亞洲。後續將陸續推出新加坡、馬來西亞、泰國、越南、印尼及菲律賓的地區專頁。',
  },
  contact: {
    seoTitle: '聯絡 ONE LINK | 數據中心服務 香港',
    seoDescription: '就基礎設施維保、IT 維保、GPU 伺服器維修、租賃或營運聯絡 ONE LINK Data Centre Service。我們力求一個工作天內回覆。',
    eyebrow: '聯絡',
    title: '聯絡 ONE LINK',
    lead: '請填寫詢價表格，說明設備、場地與時間。我們力求一個工作天內回覆。',
    officeTitle: '香港辦公室',
    phoneLabel: '辦公室電話',
    addressLabel: '辦公室地址',
    warehouseLabel: '倉庫地址',
    reply: '我們力求一個工作天內回覆。',
    thanksTitle: '已收到查詢',
    thanksBody: '謝謝。我們已收到你的查詢，並會盡力在一個工作天內回覆。',
    thanksBack: '返回聯絡頁',
  },
  privacy: {
    seoDescription: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED 如何處理本網站查詢表格及 Google Analytics 4 所收集的個人資料。',
    title: '隱私政策',
    updated: '最後更新：2026年12月16日',
    sections: [
      {
        heading: '我們是誰',
        blocks: [
          {
            kind: 'p',
            text: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED 營運品牌 ONE LINK Data Centre Service，並負責本政策所述的個人資料。我們按照香港《個人資料（私隱）條例》（第486章）處理這些資料。在該條例下，本公司是資料使用者。',
          },
        ],
      },
      {
        heading: '表格收集的資料',
        blocks: [
          { kind: 'p', text: '聯絡頁的查詢表格收集下列資料。' },
          {
            kind: 'ul',
            items: ['姓名（必填）', '公司（如填寫）', '工作電郵（必填）', '電話（如填寫）', '主題', '查詢內容（必填）'],
          },
          { kind: 'p', text: 'EOSL 健康檢查表格收集下列資料。' },
          {
            kind: 'ul',
            items: [
              '姓名（必填）',
              '公司（如填寫）',
              '工作電郵（必填）',
              '電話（如填寫）',
              '設備摘要（必填）',
              '場地城市（如填寫）',
              '方便聯絡的時段（如填寫）',
              '查詢內容（如填寫）',
            ],
          },
          {
            kind: 'p',
            text: '兩種表格都會一併送出頁面語言、頁面路徑及表格類型，以便我們知道查詢從哪個頁面送來。表格另有一個隱藏欄位，只用於識別自動提交，我們不會用它聯絡你。',
          },
        ],
      },
      {
        heading: '網站使用資料',
        blocks: [
          {
            kind: 'p',
            text: '本網站使用 Google Analytics 4 收集使用資料，包括 cookies、裝置及瀏覽器資料、瀏覽過的頁面，以及大約位置。',
          },
          {
            kind: 'link',
            before: '你可以在瀏覽器封鎖 cookies，或使用 Google 的停用外掛（',
            label: 'https://tools.google.com/dlpage/gaoptout',
            href: 'https://tools.google.com/dlpage/gaoptout',
            after: '）。',
          },
          {
            kind: 'p',
            text: '線上對話服務 Tawk.to 會設定對話所需的 cookies 及本地儲存。',
          },
        ],
      },
      {
        heading: '線上對話',
        blocks: [
          {
            kind: 'p',
            text: '本網站使用 Tawk.to（tawk.to，第三方線上對話服務）提供線上對話。當你使用對話時，對話內容，以及你選擇提供的資料（例如姓名、電話、電郵），連同 IP 地址、瀏覽器及瀏覽過的頁面等技術資料，會由 Tawk.to 代我們處理，以便回覆查詢。Tawk.to 會設定對話運作所需的 cookies 及本地儲存。',
          },
          {
            kind: 'link',
            before: 'Tawk.to 的私隱政策：',
            label: 'https://www.tawk.to/privacy-policy/',
            href: 'https://www.tawk.to/privacy-policy/',
            after: '。',
          },
        ],
      },
      {
        heading: '使用目的',
        blocks: [
          {
            kind: 'p',
            text: '我們使用這些資料以回覆查詢、提供報價及服務、跟進服務事宜，以及改善網站。我們不會出售個人資料。',
          },
        ],
      },
      {
        heading: '資料處理者',
        blocks: [
          {
            kind: 'p',
            text: '查詢經第三方表格服務 FormSubmit（formsubmit.co）送達我們。網站使用資料由 Google 處理。本網站由 GitHub Pages 託管。這些供應商可能在香港以外處理資料。線上對話由 Tawk.to（tawk.to）代我們處理。',
          },
        ],
      },
      {
        heading: '保留期限',
        blocks: [
          {
            kind: 'p',
            text: '我們只在達至上述目的所需的期間，或法律要求的期間，保留個人資料。',
          },
        ],
      },
      {
        heading: '你的權利',
        blocks: [
          {
            kind: 'p',
            text: '你可根據《個人資料（私隱）條例》要求查閱及改正你的個人資料。按法律容許，我們或會就查閱資料要求收取合理費用。',
          },
        ],
      },
      {
        heading: '政策更新',
        blocks: [
          { kind: 'p', text: '我們或會更新本政策。更新版本會刊登於本頁。' },
        ],
      },
    ],
    contactHeading: '聯絡我們',
    contactLead: '如對本政策或你的個人資料有查詢，請用以下方式聯絡我們。',
  },
  notFound: {
    title: '這個頁面不在本網站。',
    body: '地址可能已更改。請由英語或繁體中文首頁開始。',
    home: '首頁',
  },
  crumbs: {
    home: '首頁',
    services: '服務',
    locations: '地區',
    brands: '品牌',
  },
} satisfies Dict;

export default zhHk;
