import type { Dict } from '../types';

const brands =
  'Cisco、Huawei、H3C、Dell、HPE、Lenovo、Inspur、Fortinet、Dell EMC、Juniper、NetApp、F5';

const independent =
  'ONE LINK Data Centre Service 提供獨立第三方維保，並非原廠授權夥伴。';

const response = '最快 2–4 小時上門，實際時效按客戶 SLA 及合約約定。';
const drives = '硬碟留存可按合約約定提供。';

export const landingIndex: Dict['landingIndex'] = {
  title: '第三方維保專頁',
  lead: '伺服器、儲存、網絡及 GPU 設備在原廠支援結束後的香港第三方維保。',
};

export const landing: Dict['landing'] = {
  'third-party-maintenance-hong-kong': {
    name: '香港第三方維保',
    menu: '香港第三方維保',
    seoTitle: '香港第三方維保｜伺服器、儲存、網絡設備 | ONE LINK',
    seoDescription: '香港 IT 設備第三方維保：伺服器、儲存、交換機及防火牆過保後繼續維保。本地備件，上門時效按合約。',
    serviceType: 'Third-party IT hardware maintenance in Hong Kong',
    eyebrow: '第三方維保',
    title: '香港 IT 設備第三方維保',
    answer: 'ONE LINK 在香港為伺服器、儲存、交換機及防火牆提供原廠支援結束後的第三方維保。',
    lead: `${independent}範圍可包括現場換件、本地備件，以及寫進合約的服務水平。`,
    highlights: [
      { title: '過保後繼續維保', text: '原廠保養或 EOSL 之後，仍可按合約維持設備。' },
      { title: '香港備件倉', text: '合約平台的零件在香港本地存放。' },
      { title: '上門時效', text: response },
      { title: '服務水平', text: '5×8 NBD、7×24×4，或按場地撰寫的自訂時段。' },
    ],
    sections: [
      {
        heading: '甚麼是第三方維保',
        paragraphs: [
          '第三方維保是在原廠保養期或原廠支援結束後，由獨立服務商按合約維護設備。工作可以包括故障診斷、零部件更換及備件供應。',
          independent,
        ],
      },
    ],
    brandsTitle: '支援品牌',
    brandsLead: `IT 設備品牌包括 ${brands}。型號在盤點設備時確認。`,
    arrangementTitle: '香港服務安排',
    arrangement: [
      '合約平台的零件在香港本地存放。',
      response,
      drives,
      '請用本網站的聯絡表格說明設備、場地與服務水平。',
    ],
    faqs: [
      {
        q: '香港有冇第三方維保公司？',
        a: '有。ONE LINK Data Centre Service 在香港提供伺服器、儲存、交換機及防火牆的第三方維保。這是獨立第三方服務，並非原廠授權。',
      },
      {
        q: '第三方維保和原廠維保有甚麼分別？',
        a: '原廠維保由設備製造商或其授權渠道提供。第三方維保由獨立服務商按合約提供。ONE LINK 並非原廠授權夥伴。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '硬碟可以留存嗎？',
        a: drives,
      },
      {
        q: '支援哪些品牌？',
        a: `品牌頁列出的 IT 設備品牌包括 ${brands}。型號清單在盤點設備時確認。`,
      },
    ],
  },
  'eosl-end-of-support-maintenance': {
    name: '原廠過保設備維保',
    menu: 'EOSL 過保維保',
    seoTitle: '原廠過保（EOSL）設備維保｜香港 | ONE LINK',
    seoDescription: '香港伺服器、儲存及網絡設備過了原廠 EOSL 後，仍可以第三方維保繼續使用。可先預約免費健康檢查。',
    serviceType: 'EOSL and end-of-support hardware maintenance in Hong Kong',
    eyebrow: 'EOSL',
    title: '原廠過保後，設備怎樣繼續維保',
    answer: '設備過了原廠 EOSL 之後，仍可以在香港以第三方維保繼續使用，不必即時更換整批硬件。',
    lead: 'EOL、EOSL 與 LDoS 是不同時點。先確認哪些設備已離開原廠支援，再決定續原廠、轉第三方維保，或更新設備。',
    highlights: [
      { title: '先盤點', text: '品牌、大約數量與場地城市，就足以開始免費 EOSL 健康檢查。' },
      { title: '三個選擇', text: '續原廠支援、轉第三方維保，或更換設備。由你決定。' },
      { title: '書面結果', text: '健康檢查提供覆蓋缺口及可討論的維保選項，不構成必須簽約。' },
      { title: '香港安排', text: response },
    ],
    sections: [
      {
        heading: 'EOL、EOSL 與 LDoS',
        paragraphs: [
          'EOL 通常指產品停止銷售或停止生產。EOSL 指原廠服務終止，其後原廠不再提供標準支援。LDoS 是部分廠商使用的最後支援日期，意思相近。實際日期以該品牌公布為準。',
        ],
      },
      {
        heading: '過保後的三個選擇',
        paragraphs: [
          '可以嘗試續原廠支援（如該平台仍提供）、轉為第三方維保，或更換設備。三者的成本、零件來源與服務時段不同，應按場地風險選擇。',
          independent,
        ],
      },
    ],
    brandsTitle: '可檢查及維保的品牌',
    brandsLead: `免費 EOSL 健康檢查及第三方維保涵蓋品牌頁列出的 IT 設備品牌，包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: [
      '合約平台的零件在香港本地存放。',
      response,
      drives,
      '預約免費 EOSL 健康檢查，或用聯絡表格查詢維保合約。',
    ],
    faqs: [
      {
        q: '過了 EOSL 還可以維保嗎？',
        a: '可以。ONE LINK 為已離開原廠支援的伺服器、儲存及網絡設備提供第三方維保。實際範圍以合約寫明為準。',
      },
      {
        q: '怎樣知道設備有沒有過保？',
        a: '可核對品牌公布的 EOSL 或 LDoS 日期，或預約免費 EOSL 健康檢查。開始時提供品牌、大約數量與場地城市即可。',
      },
      {
        q: '免費 EOSL 健康檢查要提供甚麼？',
        a: '一份設備清單或表格（型號不完整也可以）、品牌與大約數量、場地所在城市，以及一位可以回答跟進問題的聯絡人。',
      },
      {
        q: '檢查之後是否必須簽約？',
        a: '不是。健康檢查不收費，其後的維保合約是另一項決定。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
    ],
  },
  'server-maintenance': {
    name: '伺服器維保',
    menu: '伺服器維保',
    seoTitle: '伺服器維保香港｜Dell PowerEdge、HPE ProLiant、Lenovo | ONE LINK',
    seoDescription: '香港伺服器第三方維保，涵蓋 Dell PowerEdge、HPE ProLiant、Lenovo、Inspur。過保後可繼續維保。',
    serviceType: 'Third-party server maintenance in Hong Kong',
    eyebrow: '伺服器',
    title: '伺服器第三方維保',
    answer: 'ONE LINK 在香港為 Dell PowerEdge、HPE ProLiant、Lenovo、Inspur 等伺服器提供第三方維保。',
    lead: `${independent}適合仍在生產、但已離開或即將離開原廠支援的伺服器。`,
    highlights: [
      { title: '多品牌伺服器', text: 'Dell PowerEdge、HPE ProLiant、Lenovo、Inspur 等。' },
      { title: '過保支援', text: '原廠 EOSL 之後仍可按合約維保。' },
      { title: '本地備件', text: '合約平台的零件在香港本地存放。' },
      { title: '上門換件', text: response },
    ],
    sections: [
      {
        heading: '伺服器維保包括甚麼',
        paragraphs: [
          '可約定的工作包括故障診斷、零部件更換、備件供應，以及按服務水平上門。實際範圍以合約寫明為準。',
          independent,
        ],
      },
    ],
    brandsTitle: '伺服器品牌',
    brandsLead: `伺服器相關品牌包括 Dell、HPE、Lenovo、Inspur。完整 IT 品牌清單亦包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: ['合約平台的零件在香港本地存放。', response, drives, '請用聯絡表格提供伺服器品牌、數量與場地城市。'],
    faqs: [
      {
        q: '香港可以做 Dell PowerEdge 或 HPE ProLiant 第三方維保嗎？',
        a: '可以。ONE LINK 為 Dell PowerEdge、HPE ProLiant、Lenovo 及 Inspur 等伺服器提供第三方維保。這不是原廠授權服務。',
      },
      {
        q: '伺服器過了原廠保養還可以維保嗎？',
        a: '可以。服務範圍包括原廠服務終止設備支援。可先預約免費 EOSL 健康檢查。',
      },
      {
        q: '5×8 NBD 與 7×24×4 怎樣選？',
        a: '5×8 NBD 適合可接受下一個工作天處理的設備。7×24×4 適合需要全週全天、四小時回應目標的生產系統。最終以合約為準。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '硬碟可以留存嗎？',
        a: drives,
      },
    ],
  },
  'storage-maintenance': {
    name: '儲存設備維保',
    menu: '儲存設備維保',
    seoTitle: '儲存設備維保香港｜NetApp、Dell EMC、HPE | ONE LINK',
    seoDescription: '香港儲存設備第三方維保，涵蓋 NetApp、Dell EMC 及 HPE 儲存。過保後可繼續維保，硬碟留存按合約。',
    serviceType: 'Third-party storage hardware maintenance in Hong Kong',
    eyebrow: '儲存',
    title: '儲存設備維保',
    answer: 'ONE LINK 在香港為 NetApp、Dell EMC、HPE 等儲存設備提供第三方維保。',
    lead: `${independent}過保後仍可按合約維持儲存平台，並按約定處理故障硬碟。`,
    highlights: [
      { title: '儲存平台', text: 'NetApp、Dell EMC、HPE 儲存等。' },
      { title: '硬碟留存', text: drives },
      { title: '本地備件', text: '合約平台的零件在香港本地存放。' },
      { title: '服務水平', text: '5×8 NBD、7×24×4，或自訂時段。' },
    ],
    sections: [
      {
        heading: '儲存過保之後',
        paragraphs: [
          '儲存陣列過了原廠支援後，控制器、硬碟及電源等零件仍可能需要更換。第三方維保按合約提供這些支援。',
          independent,
        ],
      },
    ],
    brandsTitle: '儲存品牌',
    brandsLead: `儲存相關品牌包括 NetApp、Dell EMC、HPE。完整 IT 品牌清單亦包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: ['合約平台的零件在香港本地存放。', response, drives, '請用聯絡表格說明儲存品牌、數量與場地城市。'],
    faqs: [
      {
        q: '香港可以做 NetApp 或 Dell EMC 儲存維保嗎？',
        a: '可以。ONE LINK 為 NetApp、Dell EMC 及 HPE 等儲存設備提供第三方維保。這不是原廠授權服務。',
      },
      {
        q: '故障硬碟可以留在我們的數據中心嗎？',
        a: drives,
      },
      {
        q: '儲存過了 EOSL 還可以維保嗎？',
        a: '可以。可先預約免費 EOSL 健康檢查，確認哪些儲存設備已離開原廠支援。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '備件放在哪裏？',
        a: '合約平台的零件存放在香港本地備件倉。',
      },
    ],
  },
  'network-firewall-maintenance': {
    name: '交換機及防火牆維保',
    menu: '網絡及防火牆維保',
    seoTitle: '交換機及防火牆維保香港｜Cisco、Fortinet、Juniper | ONE LINK',
    seoDescription: '香港交換機及防火牆第三方維保，涵蓋 Cisco、Fortinet、Juniper、H3C、Huawei。過保後可繼續維保。',
    serviceType: 'Third-party network switch and firewall maintenance in Hong Kong',
    eyebrow: '網絡與安全',
    title: '交換機與防火牆第三方維保',
    answer: 'ONE LINK 在香港為 Cisco、Fortinet、Juniper、H3C、Huawei 及 F5 等網絡與安全設備提供第三方維保。',
    lead: `${independent}交換機、路由器及防火牆過保後，仍可按合約更換零件及上門支援。`,
    highlights: [
      { title: '交換機與防火牆', text: 'Cisco、Fortinet、Juniper、H3C、Huawei、F5。' },
      { title: '過保支援', text: '原廠 EOSL 之後仍可按合約維保。' },
      { title: '本地備件', text: '合約平台的零件在香港本地存放。' },
      { title: '上門時效', text: response },
    ],
    sections: [
      {
        heading: '網絡設備過保之後',
        paragraphs: [
          '交換機及防火牆過了原廠支援後，電源、風扇、模組及整機仍可能需要更換。第三方維保按合約提供零件及現場支援。',
          independent,
        ],
      },
    ],
    brandsTitle: '網絡及安全品牌',
    brandsLead: `網絡與安全品牌包括 Cisco、Huawei、H3C、Fortinet、Juniper、F5、HPE。完整清單亦包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: ['合約平台的零件在香港本地存放。', response, drives, '請用聯絡表格說明網絡設備品牌、數量與場地城市。'],
    faqs: [
      {
        q: '香港可以做 Cisco 或 Fortinet 第三方維保嗎？',
        a: '可以。ONE LINK 為 Cisco、Fortinet、Juniper、H3C、Huawei 及 F5 等設備提供第三方維保。這不是原廠授權服務。',
      },
      {
        q: '防火牆過了原廠支援還可以維保嗎？',
        a: '可以。服務範圍包括原廠服務終止設備支援。實際型號在盤點時確認。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '5×8 NBD 與 7×24×4 怎樣選？',
        a: '核心交換或邊界防火牆若不能等到下一個工作天，可討論 7×24×4。其餘設備可用 5×8 NBD。最終以合約為準。',
      },
      {
        q: '支援哪些品牌？',
        a: `品牌頁列出的 IT 設備品牌包括 ${brands}。`,
      },
    ],
  },
  'onsite-parts-replacement': {
    name: '香港上門換件',
    menu: '上門換件',
    seoTitle: '香港上門換件｜本地備件及現場更換 | ONE LINK',
    seoDescription: '香港 IT 設備上門換件：合約零件本地存放。最快 2–4 小時上門，實際時效按客戶 SLA 及合約約定。',
    serviceType: 'Onsite IT parts replacement in Hong Kong',
    eyebrow: '上門換件',
    title: '香港上門換件及本地備件',
    answer: 'ONE LINK 在香港提供 IT 設備上門換件，合約零件存放在本地備件倉。',
    lead: `${independent}${response}`,
    highlights: [
      { title: '本地備件', text: '合約平台的零件在香港本地存放。' },
      { title: '上門時效', text: response },
      { title: '硬碟留存', text: drives },
      { title: '服務水平', text: '5×8 NBD、7×24×4，或自訂時段。' },
    ],
    sections: [
      {
        heading: '換件怎樣安排',
        paragraphs: [
          '報障後按合約服務水平安排診斷及零件。現場更換的範圍、到訪規則及零件清單以合約為準。',
          independent,
        ],
      },
    ],
    brandsTitle: '支援品牌',
    brandsLead: `上門換件適用於品牌頁列出的 IT 設備品牌，包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: [
      '合約平台的零件在香港本地存放。',
      response,
      drives,
      '具體上門服務範圍按客戶合約商定。請用聯絡表格查詢。',
    ],
    faqs: [
      {
        q: '最快多久可以上門換件？',
        a: response,
      },
      {
        q: '備件放在哪裏？',
        a: '合約平台的零件存放在香港本地備件倉。',
      },
      {
        q: '硬碟可以留存嗎？',
        a: drives,
      },
      {
        q: '哪些設備可以上門換件？',
        a: `合約涵蓋的伺服器、儲存、交換機及防火牆。品牌包括 ${brands}。`,
      },
      {
        q: '怎樣開始？',
        a: '可先預約免費 EOSL 健康檢查，或用本網站的聯絡表格說明設備與場地。',
      },
    ],
  },
  'hardware-support-contract-sla': {
    name: '維保合約及 SLA',
    menu: '維保合約及 SLA',
    seoTitle: 'IT 設備維保合約及 SLA｜5×8 NBD、7×24×4 香港 | ONE LINK',
    seoDescription: '香港 IT 設備維保合約：5×8 NBD、7×24×4 或自訂時段。上門時效按客戶 SLA 及合約約定。',
    serviceType: 'IT hardware support contracts and SLA options in Hong Kong',
    eyebrow: '服務水平',
    title: '維保合約與服務水平',
    answer: '香港 IT 設備維保合約可選 5×8 NBD、7×24×4，或按場地撰寫的自訂時段。',
    lead: '工程師團隊相同，改變的是時段與回應目標。實際時效按客戶 SLA 及合約約定。',
    highlights: [
      { title: '5×8 NBD', text: '辦公時間，每週五天，下一個工作天。' },
      { title: '7×24×4', text: '全週全天，四小時回應。' },
      { title: '自訂', text: '由你定義的時段，在合約中約定。' },
      { title: '上門時效', text: response },
    ],
    sections: [
      {
        heading: '怎樣選擇服務水平',
        paragraphs: [
          '生產系統若不能等到下一個工作天，可討論 7×24×4。開發或可短暫中斷的設備，可用 5×8 NBD。同一合約可以按設備角色分開約定。',
          independent,
        ],
      },
    ],
    brandsTitle: '合約可涵蓋的品牌',
    brandsLead: `維保合約可涵蓋品牌頁列出的 IT 設備品牌，包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: ['合約平台的零件在香港本地存放。', response, drives, '請用聯絡表格說明設備、場地與希望的服務水平。'],
    faqs: [
      {
        q: '5×8 NBD 與 7×24×4 怎樣選？',
        a: '5×8 NBD 是辦公時間、下一個工作天。7×24×4 是全週全天、四小時回應。選擇取決於設備能否等到下一個工作天。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '合約是否包括備件？',
        a: '備件供應及庫存管理可列入 IT 設備維保範圍。實際是否包括，以合約寫明為準。',
      },
      {
        q: '硬碟留存可以寫進合約嗎？',
        a: drives,
      },
      {
        q: '怎樣索取合約討論？',
        a: '請用本網站的聯絡表格，或先預約免費 EOSL 健康檢查。',
      },
    ],
  },
  'gpu-equipment-maintenance': {
    name: 'GPU 設備維保',
    menu: 'GPU 設備維保',
    seoTitle: 'GPU 設備維保｜香港 | ONE LINK',
    seoDescription: '香港 GPU 設備維保：伺服器及加速設備的第三方維保與備件支援。範圍以合約寫明為準。',
    serviceType: 'GPU equipment maintenance in Hong Kong',
    eyebrow: 'GPU 設備維保',
    title: 'GPU 設備維保',
    answer: 'ONE LINK 在香港提供 GPU 設備維保，涵蓋 GPU 伺服器及相關硬件的第三方維保。',
    lead: `${independent}實際範圍以合約寫明為準。`,
    highlights: [
      { title: 'GPU 設備維保', text: 'GPU 伺服器及相關硬件的維保與備件支援。' },
      { title: '過保支援', text: '原廠支援結束後仍可按合約維保。' },
      { title: '本地安排', text: '合約平台的零件在香港本地存放。' },
      { title: '上門時效', text: response },
    ],
    sections: [
      {
        heading: 'GPU 設備維保包括甚麼',
        paragraphs: [
          '可約定的工作包括故障診斷、零部件更換及備件支援。實際範圍以合約寫明為準。',
          independent,
        ],
      },
    ],
    brandsTitle: '相關品牌',
    brandsLead: `GPU 設備維保按盤點確認的平台安排。IT 設備品牌清單包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: ['合約平台的零件在香港本地存放。', response, drives, '請用聯絡表格說明 GPU 設備品牌、數量與場地城市。'],
    faqs: [
      {
        q: 'GPU 設備維保包含甚麼？',
        a: '可約定的工作包括 GPU 伺服器及相關硬件的故障診斷、零部件更換及備件支援。實際範圍以合約寫明為準。',
      },
      {
        q: 'GPU 設備過了原廠支援還可以維保嗎？',
        a: '可以按合約提供第三方維保。可先預約免費 EOSL 健康檢查。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '這是原廠授權服務嗎？',
        a: '不是。ONE LINK 提供獨立第三方維保，並非原廠授權夥伴。',
      },
      {
        q: '怎樣查詢？',
        a: '請用本網站的聯絡表格，說明設備、場地與服務水平。',
      },
    ],
  },
  'hpe-maintenance': {
    name: 'HPE 設備維保',
    menu: 'HPE 維保',
    seoTitle: 'HPE 維保香港｜ProLiant 伺服器、儲存及網絡 | ONE LINK',
    seoDescription: '香港 HPE 第三方維保：ProLiant 伺服器、儲存及網絡設備。過保後可繼續維保。並非原廠授權。',
    serviceType: 'Third-party HPE ProLiant, storage and network maintenance in Hong Kong',
    eyebrow: 'HPE',
    title: 'HPE 設備第三方維保',
    answer: 'ONE LINK 在香港為 HPE ProLiant 伺服器、HPE 儲存及網絡設備提供第三方維保。',
    lead: `${independent}適合仍在生產、但已離開或即將離開原廠支援的 HPE 設備。`,
    highlights: [
      { title: 'ProLiant 伺服器', text: 'HPE ProLiant 伺服器的第三方維保。' },
      { title: '儲存及網絡', text: 'HPE 儲存及網絡設備可一併盤點。' },
      { title: '過保支援', text: '原廠 EOSL 之後仍可按合約維保。' },
      { title: '上門時效', text: response },
    ],
    sections: [
      {
        heading: 'HPE 過保之後',
        paragraphs: [
          'HPE ProLiant、儲存及網絡設備過了原廠支援後，仍可按合約更換零件及上門支援。型號在盤點設備時確認。',
          independent,
        ],
      },
    ],
    brandsTitle: 'HPE 與其他支援品牌',
    brandsLead: `HPE 已列入支援品牌。完整 IT 品牌清單包括 ${brands}。`,
    arrangementTitle: '香港服務安排',
    arrangement: ['合約平台的零件在香港本地存放。', response, drives, '請用聯絡表格提供 HPE 設備型號、數量與場地城市。'],
    faqs: [
      {
        q: '香港可以做 HPE ProLiant 第三方維保嗎？',
        a: '可以。ONE LINK 為 HPE ProLiant 伺服器，以及 HPE 儲存及網絡設備提供第三方維保。這不是原廠授權服務。',
      },
      {
        q: 'HPE 設備過了 EOSL 還可以維保嗎？',
        a: '可以。可先預約免費 EOSL 健康檢查，確認哪些 HPE 設備已離開原廠支援。',
      },
      {
        q: '最快多久可以上門？',
        a: response,
      },
      {
        q: '硬碟可以留存嗎？',
        a: drives,
      },
      {
        q: '怎樣開始？',
        a: '請用本網站的聯絡表格，或預約免費 EOSL 健康檢查。開始時提供品牌、大約數量與場地城市即可。',
      },
    ],
  },
};
