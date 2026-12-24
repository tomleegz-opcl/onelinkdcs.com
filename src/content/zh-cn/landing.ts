import type { Dict } from '../types';

const brands =
  'Cisco、Huawei、H3C、Dell、HPE、Lenovo、Inspur、Fortinet、Dell EMC、Juniper、NetApp、F5';

const independent =
  'ONE LINK Data Centre Service 提供独立第三方维保，并非原厂授权伙伴。';

const response = '最快 2–4 小时上门，实际时效按客户 SLA 及合同约定。';
const drives = '硬盘留存可按合同约定提供。';

export const landingIndex: Dict['landingIndex'] = {
  title: '第三方维保专页',
  lead: '服务器、存储、网络及 GPU 设备在原厂支持结束后的香港第三方维保。',
};

export const landing: Dict['landing'] = {
  'third-party-maintenance-hong-kong': {
    name: '香港第三方维保',
    menu: '香港第三方维保',
    seoTitle: '香港第三方维保｜过保服务器、存储、网络设备 | ONE LINK',
    seoDescription: '香港 IT 设备第三方维保：服务器、存储、交换机及防火墙过保后继续维保。本地备件，上门时效按合同。',
    serviceType: 'Third-party IT hardware maintenance in Hong Kong',
    eyebrow: '第三方维保',
    title: '香港 IT 设备第三方维保',
    answer: 'ONE LINK 在香港为服务器、存储、交换机及防火墙提供原厂支持结束后的第三方维保。',
    lead: `${independent}范围可包括现场换件、本地备件，以及写进合同的服务水平。`,
    highlights: [
      { title: '过保后继续维保', text: '原厂维保或 EOSL 之后，仍可按合同维持设备。' },
      { title: '香港备件仓', text: '合同平台的零件在香港本地存放。' },
      { title: '上门时效', text: response },
      { title: '服务水平', text: '5×8 NBD、7×24×4，或按场地制定的自定义时段。' },
    ],
    sections: [
      {
        heading: '什么是第三方维保',
        paragraphs: [
          '第三方维保是在原厂维保期或原厂支持结束后，由独立服务商按合同维护设备。工作可以包括故障诊断、零部件更换及备件供应。',
          independent,
        ],
      },
    ],
    brandsTitle: '支持品牌',
    brandsLead: `IT 设备品牌包括 ${brands}。型号在盘点设备时确认。`,
    arrangementTitle: '香港服务安排',
    arrangement: [
      '合同平台的零件在香港本地存放。',
      response,
      drives,
      '请用本网站的咨询表单说明设备、场地与服务水平。',
    ],
    faqs: [
      {
        q: '香港有第三方维保公司吗？',
        a: '有。ONE LINK Data Centre Service 在香港提供服务器、存储、交换机及防火墙的第三方维保。这是独立第三方服务，并非原厂授权。',
      },
      {
        q: '第三方维保和原厂维保有什么区别？',
        a: '原厂维保由设备制造商或其授权渠道提供。第三方维保由独立服务商按合同提供。ONE LINK 并非原厂授权伙伴。',
      },
      { q: '最快多久可以上门？', a: response },
      { q: '硬盘可以留存吗？', a: drives },
      {
        q: '支持哪些品牌？',
        a: `品牌页列出的 IT 设备品牌包括 ${brands}。型号清单在盘点设备时确认。`,
      },
    ],
  },
  'eosl-end-of-support-maintenance': {
    name: '原厂过保设备维保',
    menu: 'EOSL 过保维保',
    seoTitle: '香港原厂过保（EOSL）设备第三方维保 | ONE LINK',
    seoDescription: '香港服务器、存储及网络设备过了原厂 EOSL 后，仍可以第三方维保继续使用。可先预约免费 EOSL 过保体检。',
    serviceType: 'EOSL and end-of-support hardware maintenance in Hong Kong',
    eyebrow: 'EOSL',
    title: '原厂过保后，设备如何继续维保',
    answer: '设备过了原厂 EOSL 之后，仍可以在香港以第三方维保继续使用，不必即时更换整批硬件。',
    lead: 'EOL、EOSL 与 LDoS 是不同时点。先确认哪些设备已离开原厂支持，再决定续原厂、转第三方维保，或更新设备。',
    highlights: [
      { title: '先盘点', text: '品牌、大约数量与场地城市，就足以开始免费 EOSL 过保体检。' },
      { title: '三个选择', text: '续原厂支持、转第三方维保，或更换设备。由你决定。' },
      { title: '书面结果', text: '过保体检提供覆盖缺口及可讨论的维保选项，不构成必须签约。' },
      { title: '香港安排', text: response },
    ],
    sections: [
      {
        heading: 'EOL、EOSL 与 LDoS',
        paragraphs: [
          'EOL 通常指产品停止销售或停止生产。EOSL 指原厂服务终止，其后原厂不再提供标准支持。LDoS 是部分厂商使用的最后支持日期，意思相近。实际日期以该品牌公布为准。',
        ],
      },
      {
        heading: '过保后的三个选择',
        paragraphs: [
          '可以尝试续原厂支持（如该平台仍提供）、转为第三方维保，或更换设备。三者的成本、零件来源与服务时段不同，应按场地风险选择。',
          independent,
        ],
      },
    ],
    brandsTitle: '可检查及维保的品牌',
    brandsLead: `免费 EOSL 过保体检及第三方维保涵盖品牌页列出的 IT 设备品牌，包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: [
      '合同平台的零件在香港本地存放。',
      response,
      drives,
      '预约免费 EOSL 过保体检，或用咨询表单查询维保合同。',
    ],
    faqs: [
      {
        q: '过了 EOSL 还可以维保吗？',
        a: '可以。ONE LINK 为已离开原厂支持的服务器、存储及网络设备提供第三方维保。实际范围以合同写明为准。',
      },
      {
        q: '如何知道设备有没有过保？',
        a: '可核对品牌公布的 EOSL 或 LDoS 日期，或预约免费 EOSL 过保体检。开始时提供品牌、大约数量与场地城市即可。',
      },
      {
        q: '免费 EOSL 过保体检要提供什么？',
        a: '一份设备清单或表格（型号不完整也可以）、品牌与大约数量、场地所在城市，以及一位可以回答跟进问题的联系人。',
      },
      { q: '检查之后是否必须签约？', a: '不是。过保体检不收费，其后的维保合同是另一项决定。' },
      { q: '最快多久可以上门？', a: response },
    ],
  },
  'server-maintenance': {
    name: '服务器维保',
    menu: '服务器维保',
    seoTitle: '香港服务器第三方维保｜Dell PowerEdge、HPE ProLiant、Lenovo | ONE LINK',
    seoDescription: '香港服务器第三方维保，涵盖 Dell PowerEdge、HPE ProLiant、Lenovo、Inspur。过保后可继续维保。',
    serviceType: 'Third-party server maintenance in Hong Kong',
    eyebrow: '服务器',
    title: '服务器第三方维保',
    answer: 'ONE LINK 在香港为 Dell PowerEdge、HPE ProLiant、Lenovo、Inspur 等服务器提供第三方维保。',
    lead: `${independent}适合仍在生产、但已离开或即将离开原厂支持的服务器。`,
    highlights: [
      { title: '多品牌服务器', text: 'Dell PowerEdge、HPE ProLiant、Lenovo、Inspur 等。' },
      { title: '过保支持', text: '原厂 EOSL 之后仍可按合同维保。' },
      { title: '本地备件', text: '合同平台的零件在香港本地存放。' },
      { title: '上门换件', text: response },
    ],
    sections: [
      {
        heading: '服务器维保包括什么',
        paragraphs: [
          '可约定的工作包括故障诊断、零部件更换、备件供应，以及按服务水平上门。实际范围以合同写明为准。',
          independent,
        ],
      },
    ],
    brandsTitle: '服务器品牌',
    brandsLead: `服务器相关品牌包括 Dell、HPE、Lenovo、Inspur。完整 IT 品牌清单亦包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: ['合同平台的零件在香港本地存放。', response, drives, '请用咨询表单提供服务器品牌、数量与场地城市。'],
    faqs: [
      {
        q: '香港可以做 Dell PowerEdge 或 HPE ProLiant 第三方维保吗？',
        a: '可以。ONE LINK 为 Dell PowerEdge、HPE ProLiant、Lenovo 及 Inspur 等服务器提供第三方维保。这不是原厂授权服务。',
      },
      {
        q: '服务器过了原厂维保还可以维保吗？',
        a: '可以。服务范围包括原厂服务终止设备支持。可先预约免费 EOSL 过保体检。',
      },
      {
        q: '5×8 NBD 与 7×24×4 如何选？',
        a: '5×8 NBD 适合可接受下一个工作日处理的设备。7×24×4 适合需要全周全天、四小时响应目标的生产系统。最终以合同为准。',
      },
      { q: '最快多久可以上门？', a: response },
      { q: '硬盘可以留存吗？', a: drives },
    ],
  },
  'storage-maintenance': {
    name: '存储设备维保',
    menu: '存储设备维保',
    seoTitle: '香港存储设备第三方维保｜NetApp、Dell EMC、HPE | ONE LINK',
    seoDescription: '香港存储设备第三方维保，涵盖 NetApp、Dell EMC 及 HPE 存储。过保后可继续维保，硬盘留存按合同。',
    serviceType: 'Third-party storage hardware maintenance in Hong Kong',
    eyebrow: '存储',
    title: '存储设备维保',
    answer: 'ONE LINK 在香港为 NetApp、Dell EMC、HPE 等存储设备提供第三方维保。',
    lead: `${independent}过保后仍可按合同维持存储平台，并按约定处理故障硬盘。`,
    highlights: [
      { title: '存储平台', text: 'NetApp、Dell EMC、HPE 存储等。' },
      { title: '硬盘留存', text: drives },
      { title: '本地备件', text: '合同平台的零件在香港本地存放。' },
      { title: '服务水平', text: '5×8 NBD、7×24×4，或自定义时段。' },
    ],
    sections: [
      {
        heading: '存储过保之后',
        paragraphs: [
          '存储阵列过了原厂支持后，控制器、硬盘及电源等零件仍可能需要更换。第三方维保按合同提供这些支持。',
          independent,
        ],
      },
    ],
    brandsTitle: '存储品牌',
    brandsLead: `存储相关品牌包括 NetApp、Dell EMC、HPE。完整 IT 品牌清单亦包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: ['合同平台的零件在香港本地存放。', response, drives, '请用咨询表单说明存储品牌、数量与场地城市。'],
    faqs: [
      {
        q: '香港可以做 NetApp 或 Dell EMC 存储维保吗？',
        a: '可以。ONE LINK 为 NetApp、Dell EMC 及 HPE 等存储设备提供第三方维保。这不是原厂授权服务。',
      },
      { q: '故障硬盘可以留在我们的数据中心吗？', a: drives },
      {
        q: '存储过了 EOSL 还可以维保吗？',
        a: '可以。可先预约免费 EOSL 过保体检，确认哪些存储设备已离开原厂支持。',
      },
      { q: '最快多久可以上门？', a: response },
      { q: '备件放在哪里？', a: '合同平台的零件存放在香港本地备件仓。' },
    ],
  },
  'network-firewall-maintenance': {
    name: '交换机及防火墙维保',
    menu: '网络及防火墙维保',
    seoTitle: '香港交换机及防火墙第三方维保｜Cisco、Fortinet、Juniper | ONE LINK',
    seoDescription: '香港交换机及防火墙第三方维保，涵盖 Cisco、Fortinet、Juniper、H3C、Huawei。过保后可继续维保。',
    serviceType: 'Third-party network switch and firewall maintenance in Hong Kong',
    eyebrow: '网络与安全',
    title: '交换机与防火墙第三方维保',
    answer: 'ONE LINK 在香港为 Cisco、Fortinet、Juniper、H3C、Huawei 及 F5 等网络与安全设备提供第三方维保。',
    lead: `${independent}交换机、路由器及防火墙过保后，仍可按合同更换零件及上门支持。`,
    highlights: [
      { title: '交换机与防火墙', text: 'Cisco、Fortinet、Juniper、H3C、Huawei、F5。' },
      { title: '过保支持', text: '原厂 EOSL 之后仍可按合同维保。' },
      { title: '本地备件', text: '合同平台的零件在香港本地存放。' },
      { title: '上门时效', text: response },
    ],
    sections: [
      {
        heading: '网络设备过保之后',
        paragraphs: [
          '交换机及防火墙过了原厂支持后，电源、风扇、模块及整机仍可能需要更换。第三方维保按合同提供零件及现场支持。',
          independent,
        ],
      },
    ],
    brandsTitle: '网络及安全品牌',
    brandsLead: `网络与安全品牌包括 Cisco、Huawei、H3C、Fortinet、Juniper、F5、HPE。完整清单亦包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: ['合同平台的零件在香港本地存放。', response, drives, '请用咨询表单说明网络设备品牌、数量与场地城市。'],
    faqs: [
      {
        q: '香港可以做 Cisco 或 Fortinet 第三方维保吗？',
        a: '可以。ONE LINK 为 Cisco、Fortinet、Juniper、H3C、Huawei 及 F5 等设备提供第三方维保。这不是原厂授权服务。',
      },
      {
        q: '防火墙过了原厂支持还可以维保吗？',
        a: '可以。服务范围包括原厂服务终止设备支持。实际型号在盘点时确认。',
      },
      { q: '最快多久可以上门？', a: response },
      {
        q: '5×8 NBD 与 7×24×4 如何选？',
        a: '核心交换或边界防火墙若不能等到下一个工作日，可讨论 7×24×4。其余设备可用 5×8 NBD。最终以合同为准。',
      },
      { q: '支持哪些品牌？', a: `品牌页列出的 IT 设备品牌包括 ${brands}。` },
    ],
  },
  'onsite-parts-replacement': {
    name: '香港上门换件',
    menu: '上门换件',
    seoTitle: '香港 IT 设备上门换件｜本地备件及现场更换 | ONE LINK',
    seoDescription: '香港 IT 设备上门换件：合同零件本地存放。最快 2–4 小时上门，实际时效按客户 SLA 及合同约定。',
    serviceType: 'Onsite IT parts replacement in Hong Kong',
    eyebrow: '上门换件',
    title: '香港上门换件及本地备件',
    answer: 'ONE LINK 在香港提供 IT 设备上门换件，合同零件存放在本地备件仓。',
    lead: `${independent}${response}`,
    highlights: [
      { title: '本地备件', text: '合同平台的零件在香港本地存放。' },
      { title: '上门时效', text: response },
      { title: '硬盘留存', text: drives },
      { title: '服务水平', text: '5×8 NBD、7×24×4，或自定义时段。' },
    ],
    sections: [
      {
        heading: '换件如何安排',
        paragraphs: [
          '报障后按合同服务水平安排诊断及零件。现场更换的范围、到访规则及零件清单以合同为准。',
          independent,
        ],
      },
    ],
    brandsTitle: '支持品牌',
    brandsLead: `上门换件适用于品牌页列出的 IT 设备品牌，包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: [
      '合同平台的零件在香港本地存放。',
      response,
      drives,
      '具体上门服务范围按客户合同商定。请用咨询表单查询。',
    ],
    faqs: [
      { q: '最快多久可以上门换件？', a: response },
      { q: '备件放在哪里？', a: '合同平台的零件存放在香港本地备件仓。' },
      { q: '硬盘可以留存吗？', a: drives },
      {
        q: '哪些设备可以上门换件？',
        a: `合同涵盖的服务器、存储、交换机及防火墙。品牌包括 ${brands}。`,
      },
      { q: '如何开始？', a: '可先预约免费 EOSL 过保体检，或用本网站的咨询表单说明设备与场地。' },
    ],
  },
  'hardware-support-contract-sla': {
    name: '维保合同及 SLA',
    menu: '维保合同及 SLA',
    seoTitle: '香港 IT 设备维保合同及 SLA｜5×8 NBD、7×24×4 | ONE LINK',
    seoDescription: '香港 IT 设备维保合同：5×8 NBD、7×24×4 或自定义时段。上门时效按客户 SLA 及合同约定。',
    serviceType: 'IT hardware support contracts and SLA options in Hong Kong',
    eyebrow: '服务水平',
    title: '维保合同与服务水平',
    answer: '香港 IT 设备维保合同可选 5×8 NBD、7×24×4，或按场地制定的自定义时段。',
    lead: '工程师团队相同，改变的是时段与响应目标。实际时效按客户 SLA 及合同约定。',
    highlights: [
      { title: '5×8 NBD', text: '办公时间，每周五天，下一个工作日。' },
      { title: '7×24×4', text: '全周全天，四小时响应。' },
      { title: '自定义', text: '由你定义的时段，在合同中约定。' },
      { title: '上门时效', text: response },
    ],
    sections: [
      {
        heading: '如何选择服务水平',
        paragraphs: [
          '生产系统若不能等到下一个工作日，可讨论 7×24×4。开发或可短暂中断的设备，可用 5×8 NBD。同一合同可以按设备角色分开约定。',
          independent,
        ],
      },
    ],
    brandsTitle: '合同可涵盖的品牌',
    brandsLead: `维保合同可涵盖品牌页列出的 IT 设备品牌，包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: ['合同平台的零件在香港本地存放。', response, drives, '请用咨询表单说明设备、场地与希望的服务水平。'],
    faqs: [
      {
        q: '5×8 NBD 与 7×24×4 如何选？',
        a: '5×8 NBD 是办公时间、下一个工作日。7×24×4 是全周全天、四小时响应。选择取决于设备能否等到下一个工作日。',
      },
      { q: '最快多久可以上门？', a: response },
      {
        q: '合同是否包括备件？',
        a: '备件供应及库存管理可列入 IT 设备维保范围。实际是否包括，以合同写明为准。',
      },
      { q: '硬盘留存可以写进合同吗？', a: drives },
      { q: '如何索取合同讨论？', a: '请用本网站的咨询表单，或先预约免费 EOSL 过保体检。' },
    ],
  },
  'gpu-equipment-maintenance': {
    name: 'GPU 设备维保',
    menu: 'GPU 设备维保',
    seoTitle: '香港 GPU 设备第三方维保 | ONE LINK',
    seoDescription: '香港 GPU 设备维保：服务器及加速设备的第三方维保与备件支持。范围以合同写明为准。',
    serviceType: 'GPU equipment maintenance in Hong Kong',
    eyebrow: 'GPU 设备维保',
    title: 'GPU 设备维保',
    answer: 'ONE LINK 在香港提供 GPU 设备维保，涵盖 GPU 服务器及相关硬件的第三方维保。',
    lead: `${independent}实际范围以合同写明为准。`,
    highlights: [
      { title: 'GPU 设备维保', text: 'GPU 服务器及相关硬件的维保与备件支持。' },
      { title: '过保支持', text: '原厂支持结束后仍可按合同维保。' },
      { title: '本地安排', text: '合同平台的零件在香港本地存放。' },
      { title: '上门时效', text: response },
    ],
    sections: [
      {
        heading: 'GPU 设备维保包括什么',
        paragraphs: [
          '可约定的工作包括故障诊断、零部件更换及备件支持。实际范围以合同写明为准。',
          independent,
        ],
      },
    ],
    brandsTitle: '相关品牌',
    brandsLead: `GPU 设备维保按盘点确认的平台安排。IT 设备品牌清单包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: ['合同平台的零件在香港本地存放。', response, drives, '请用咨询表单说明 GPU 设备品牌、数量与场地城市。'],
    faqs: [
      {
        q: 'GPU 设备维保包含什么？',
        a: '可约定的工作包括 GPU 服务器及相关硬件的故障诊断、零部件更换及备件支持。实际范围以合同写明为准。',
      },
      {
        q: 'GPU 设备过了原厂支持还可以维保吗？',
        a: '可以按合同提供第三方维保。可先预约免费 EOSL 过保体检。',
      },
      { q: '最快多久可以上门？', a: response },
      { q: '这是原厂授权服务吗？', a: '不是。ONE LINK 提供独立第三方维保，并非原厂授权伙伴。' },
      { q: '如何查询？', a: '请用本网站的咨询表单，说明设备、场地与服务水平。' },
    ],
  },
  'hpe-maintenance': {
    name: 'HPE 设备维保',
    menu: 'HPE 维保',
    seoTitle: '香港 HPE 第三方维保｜ProLiant 服务器、存储及网络 | ONE LINK',
    seoDescription: '香港 HPE 第三方维保：ProLiant 服务器、存储及网络设备。过保后可继续维保。并非原厂授权。',
    serviceType: 'Third-party HPE ProLiant, storage and network maintenance in Hong Kong',
    eyebrow: 'HPE',
    title: 'HPE 设备第三方维保',
    answer: 'ONE LINK 在香港为 HPE ProLiant 服务器、HPE 存储及网络设备提供第三方维保。',
    lead: `${independent}适合仍在生产、但已离开或即将离开原厂支持的 HPE 设备。`,
    highlights: [
      { title: 'ProLiant 服务器', text: 'HPE ProLiant 服务器的第三方维保。' },
      { title: '存储及网络', text: 'HPE 存储及网络设备可一并盘点。' },
      { title: '过保支持', text: '原厂 EOSL 之后仍可按合同维保。' },
      { title: '上门时效', text: response },
    ],
    sections: [
      {
        heading: 'HPE 过保之后',
        paragraphs: [
          'HPE ProLiant、存储及网络设备过了原厂支持后，仍可按合同更换零件及上门支持。型号在盘点设备时确认。',
          independent,
        ],
      },
    ],
    brandsTitle: 'HPE 与其他支持品牌',
    brandsLead: `HPE 已列入支持品牌。完整 IT 品牌清单包括 ${brands}。`,
    arrangementTitle: '香港服务安排',
    arrangement: ['合同平台的零件在香港本地存放。', response, drives, '请用咨询表单提供 HPE 设备型号、数量与场地城市。'],
    faqs: [
      {
        q: '香港可以做 HPE ProLiant 第三方维保吗？',
        a: '可以。ONE LINK 为 HPE ProLiant 服务器，以及 HPE 存储及网络设备提供第三方维保。这不是原厂授权服务。',
      },
      {
        q: 'HPE 设备过了 EOSL 还可以维保吗？',
        a: '可以。可先预约免费 EOSL 过保体检，确认哪些 HPE 设备已离开原厂支持。',
      },
      { q: '最快多久可以上门？', a: response },
      { q: '硬盘可以留存吗？', a: drives },
      {
        q: '如何开始？',
        a: '请用本网站的咨询表单，或预约免费 EOSL 过保体检。开始时提供品牌、大约数量与场地城市即可。',
      },
    ],
  },
};
