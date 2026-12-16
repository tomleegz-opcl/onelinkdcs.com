import type { Dict } from '../types';
import { services } from './services';

const zhHk = {
  introVideo: {
    eyebrow: '简介',
    title: 'ONE LINK 短片',
    lead: '一段关于 ONE LINK 的简介。按下播放才会开始，不会自动播出。',
    pendingFile: '普通话影片尚未放入。海报与字幕已就绪。把 intro-cmn.mp4 放到 public/videos/ 后重新构建即可。',
    pendingYoutube: '已选择 YouTube 嵌入，但尚未填上影片编号。',
    play: '播放简介',
    captions: '普通话字幕',
  },
  meta: {
    siteName: 'ONE LINK',
    legalName: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED',
    description: 'ONE LINK Data Centre Service 营运并维保数据中心，服务香港及亚洲。',
  },
  nav: {
    primary: '主要',
    services: '服务',
    brands: '品牌',
    locations: '地区',
    eosl: 'EOSL 检查',
    about: '关于',
    contact: '联络',
    menu: '选单',
    language: '语言',
  },
  actions: {
    contact: '联络团队',
    eosl: '预约免费 EOSL 检查',
    allServices: '全部服务',
    discuss: '谈谈项目',
  },
  footer: {
    blurb: '覆盖数据中心全生命周期的服务。香港是第一个市场，并服务亚洲。',
    services: '服务',
    company: '公司',
    contact: '联络',
    inquiry: '填写询价表格',
    rights: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED。保留所有权利。',
    region: '香港 · 亚洲',
    privacy: '隐私政策',
  },
  form: {
    name: '姓名',
    company: '公司',
    email: '工作电邮',
    phone: '电话',
    topic: '主题',
    message: '我们可以怎样帮忙？',
    equipment: '设备摘要',
    city: '场地城市',
    window: '方便联络的时段',
    submitInquiry: '送出查询',
    submitEosl: '预约健康检查',
    required: '必填',
    honeypot: '公司网站',
    consentBefore: '提交即表示你同意我们的《',
    consentLink: '隐私政策',
    consentAfter: '》。',
    topics: [
      { value: 'infrastructure', label: '基础设施维保' },
      { value: 'maintenance', label: '维保与备件' },
      { value: 'gpu-repair', label: 'GPU 与运算服务器维修' },
      { value: 'rental', label: '设备租赁' },
      { value: 'support', label: '技术支援' },
      { value: 'operations', label: '营运' },
      { value: 'gpu-delivery', label: 'GPU 全栈交付' },
      { value: 'eosl', label: 'EOSL 健康检查' },
      { value: 'other', label: '其他' },
    ],
  },
  sla: {
    heading: '香港服务水平套餐',
    intro: '选择时钟。工程师团队相同，改变的是时段与回应目标。',
    package: '套餐',
    hours: '时段',
    response: '回应',
    rows: [
      { code: '5×8 NBD', hours: '办公时间，每周五天', response: '下一个工作天' },
      { code: '7×24×4', hours: '全周全天', response: '四小时回应' },
      { code: 'Custom', hours: '由你定义的时段', response: '在合约中约定' },
    ],
    footnote: '套餐包含香港现场到场时，目标一般为 2 至 4 小时。合约会写明场地与计时方式。',
  },
  advantages: [
    { title: '香港备件仓', text: '合约平台的零件在本地存放。' },
    { title: '2 至 4 小时现场回应', text: '在对应的服务水平下，工程师于两至四小时内到达香港现场。' },
    { title: '故障硬盘保留', text: '故障硬盘可以留在你的场地，不必离开建筑物。' },
    { title: '商业保险', text: 'ONE LINK 会为维保服务购买相应的商业保险。' },
    { title: '服务水平套餐', text: '5×8 下一个工作天、7×24×4，或按场地撰写的自订时段。' },
    { title: '免费 EOSL 健康检查', text: '对即将或已经离开原厂支援的设备，做一次不收费的检视。' },
  ],
  home: {
    seoTitle: '数据中心服务 香港 | ONE LINK',
    seoDescription:
      '香港及亚洲的数据中心服务：营运、基础设施维保（供电、制冷、消防、给排水），以及第三方 IT 维保。包括 GPU 服务器维修、设备租赁与多品牌技术支援。',
    eyebrow: '数据中心服务 · 香港与亚洲',
    title: '数据中心全生命周期的一个伙伴。',
    lead: 'ONE LINK Data Centre Service 为香港及亚洲的数据中心提供营运与维保。香港是第一个市场。工作涵盖日常营运、基础设施维保（供电、制冷、消防、给排水），然后是第三方维保、备件、租赁、晶片级维修，以及多品牌技术支援。',
    lifecycleTitle: '完整生命周期',
    lifecycleLead: '目录涵盖日常营运、维持机房运行的设施系统，以及原厂保养期结束后仍要维持的 IT 设备。',
    hkTitle: '为生产机房而设的香港维保',
    hkLead:
      '第一阶段在香港的硬件服务最完整：本地仓库、写明的到场目标，以及可以写进合约的服务水平。ONE LINK 与香港本地电讯伙伴合作。',
    whyTitle: '关于 ONE LINK',
    whyBody:
      'ONE LINK Data Centre Service 是 ONE LINK (HK) TECHNOLOGY CO., LIMITED 旗下的数据中心服务品牌，与深圳网度科技有限公司合作，依托深圳网度在中国内地的 IT 设备维保经验，为香港及亚洲客户提供服务。',
    brandsTitle: '我们维保的平台',
    brandsLead: '为你机柜里已有的 IT 品牌做第三方维保，并涵盖 UPS、配电、精密制冷与柴油发电机的基础设施维保品牌。这不是原厂授权的声明。',
    audiencesTitle: '服务对象',
    audiences: [
      { title: '服务器与硬件厂商', text: '需要交付、保养跟进与维修产能的厂商计划。' },
      { title: '电讯商与数据中心营运商', text: '向自己的客户交付容量的托管营运商。' },
      { title: '金融与企业资讯部门', text: '修复过程的记录，与修复本身同样重要。' },
    ],
    faqTitle: '最先会问的问题',
    faqs: [
      {
        q: '你们覆盖数据中心生命周期的哪些部分？',
        a: '营运、基础设施维保（供电、制冷、消防、给排水）、第三方维保与备件、GPU 与运算服务器维修、设备租赁、多品牌技术支援，以及 GPU 丛集交付。',
      },
      {
        q: '这是一家只做香港的公司吗？',
        a: '不是。ONE LINK Data Centre Service 立足香港，服务香港及亚洲客户。香港设有本地备件仓并提供上门服务，是我们的首个服务据点；亚洲其他地区的需求可按项目评估及安排，并会随业务拓展陆续增设服务据点。',
      },
      {
        q: '甚么是第三方维保？',
        a: '原厂保养期结束后的维护，范围对标原厂：现场换件、本地备件，以及 5×8 下一个工作天或 7×24×4 等服务水平。',
      },
      {
        q: '查询多久会回复？',
        a: '我们力求在一个工作天内回复。',
      },
    ],
    ctaTitle: '告诉我们场地、设备与时钟。',
    ctaBody: '一份基础设施清单、一份 IT 设备清单，或一个丛集。我们力求一个工作天内回复。',
  },
  servicesIndex: {
    seoTitle: '数据中心服务 | ONE LINK',
    seoDescription:
      '数据中心服务：营运、基础设施维保（供电、制冷、消防、给排水）、第三方 IT 维保、GPU 服务器维修、租赁、技术支援与 GPU 丛集交付。',
    eyebrow: '服务',
    title: '覆盖数据中心生命周期的服务',
    lead: '基础设施维保排在 IT 设备维保之前。香港硬件维保现在就可以商谈范围。营运与丛集交付按项目确定，包括日后亚洲其他地方的场地。',
    groups: {
      operate: { title: '营运', text: '设施与资讯系统营运、现场代工，以及指名的驻场经理。' },
      maintain: { title: '维保', text: '先是供电、制冷、消防与给排水，然后是 IT 设备。' },
      deliver: { title: '交付 GPU 丛集', text: '由空机柜到通过验收的训练环境。' },
    },
  },
  services,
  brandsPage: {
    seoTitle: '第三方维保支援品牌 | ONE LINK',
    seoDescription:
      '香港第三方维保品牌：IT 设备包括 Cisco、Huawei、H3C、Dell、Lenovo、Inspur、Fortinet、Dell EMC、Juniper、NetApp 与 F5；基础设施维保涵盖 UPS、配电、精密制冷与柴油发电机。',
    keywords:
      'Cisco, Huawei, H3C, Dell, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp, F5, Vertiv, 维谛, Schneider Electric, APC, 施耐德, Eaton, 伊顿, Huawei Digital Power, 华为数字能源, Delta, 台达, ABB, Socomec, 溯高美, Riello, 力博, Legrand, 罗格朗, STULZ, 世图兹, Mitsubishi Electric, 三菱电机, Daikin, 大金, Envicool, 英维克, Airedale, Rittal, 威图, Cummins, 康明斯, Caterpillar, 卡特彼勒, MTU, Kohler, 科勒, Perkins, 珀金斯',
    eyebrow: '品牌',
    title: '支援品牌',
    lead: '本页分两组：机柜内的 IT 设备品牌，以及 UPS、配电、精密制冷与柴油发电机的基础设施维保品牌。范围是第三方维保。本页没有任何原厂授权伙伴的声明。',
    jump: '本页目录',
    disclaimer: '型号清单在盘点设备时确认。免费 EOSL 健康检查是开始这份清单最简单的方法。',
    itTitle: 'IT 设备品牌',
    itLead: '服务器、储存、网络与安全。',
    facilityTitle: '基础设施维保品牌',
    facilityLead: 'UPS、配电、精密制冷与柴油发电机。',
    facilityGroups: {
      'ups-power': 'UPS 与配电',
      'precision-cooling': '精密空调与制冷',
      'diesel-generators': '柴油发电机',
    },
    brandsMore: '查看全部品牌',
  },
  brands: {
    cisco: { name: 'Cisco（思科）', short: '' },
    huawei: { name: 'Huawei（华为）', short: '' },
    h3c: { name: 'H3C（新华三）', short: '' },
    dell: { name: 'Dell（戴尔）', short: '' },
    lenovo: { name: 'Lenovo（联想）', short: '' },
    inspur: { name: 'Inspur（浪潮）', short: '' },
    fortinet: { name: 'Fortinet（飞塔）', short: '' },
    'dell-emc': { name: 'Dell EMC', short: '' },
    juniper: { name: 'Juniper', short: '' },
    netapp: { name: 'NetApp', short: '' },
    f5: { name: 'F5', short: '' },
  },
  facilityBrands: {
    vertiv: { name: 'Vertiv（维谛）', short: '前称 Emerson Network Power / Liebert' },
    'schneider-apc': { name: 'Schneider Electric / APC（施耐德）', short: '' },
    eaton: { name: 'Eaton（伊顿）', short: '' },
    'huawei-digital-power': { name: 'Huawei Digital Power（华为数字能源）', short: '' },
    delta: { name: 'Delta（台达）', short: '' },
    abb: { name: 'ABB', short: '' },
    socomec: { name: 'Socomec（溯高美）', short: '' },
    riello: { name: 'Riello（力博）', short: '' },
    legrand: { name: 'Legrand（罗格朗）', short: '' },
    stulz: { name: 'STULZ（世图兹）', short: '' },
    'mitsubishi-electric': { name: 'Mitsubishi Electric（三菱电机）', short: '' },
    daikin: { name: 'Daikin（大金）', short: '' },
    envicool: { name: 'Envicool（英维克）', short: '' },
    airedale: { name: 'Airedale', short: '' },
    rittal: { name: 'Rittal（威图）', short: '' },
    cummins: { name: 'Cummins（康明斯）', short: '' },
    caterpillar: { name: 'Caterpillar（卡特彼勒）', short: '' },
    mtu: { name: 'MTU', short: '' },
    kohler: { name: 'Kohler（科勒）', short: '' },
    perkins: { name: 'Perkins（珀金斯）', short: '' },
  },
  locationsIndex: {
    seoTitle: '服务地区 | ONE LINK Data Centre Service',
    seoDescription: 'ONE LINK 的服务地区。香港已经公布，设有备件仓与现场维保。亚洲其他市场随后。',
    eyebrow: '地区',
    title: '现在是香港。并面向亚洲。',
    lead: '已公布的营运地点是香港。其他市场列在这里，让版图清楚。尚未有专页的市场，本网站不刊登办公室地址。',
    activeLabel: '已公布地点',
    plannedLabel: '稍后的市场',
    plannedNote: '尚未作为已公布的办公室。该市场可以接受查询时，才会加入专页。',
    view: '查看香港',
  },
  marketNames: {
    'hong-kong': '香港',
    singapore: '新加坡',
    malaysia: '马来西亚',
    thailand: '泰国',
    vietnam: '越南',
    indonesia: '印尼',
    philippines: '菲律宾',
  },
  locations: {
    'hong-kong': {
      name: '香港',
      seoTitle: '数据中心服务 香港 | 备件与服务水平 | ONE LINK',
      seoDescription:
        '香港数据中心服务：本地备件仓、2 至 4 小时现场回应、故障硬盘保留，以及由 5×8 NBD 至 7×24×4 的服务水平套餐。',
      eyebrow: '香港',
      title: '香港',
      lead: '第一个市场。备件仓、现场工程师，以及为生产机房而写的服务水平。亚洲其他市场的专页会沿用这一页的方式。',
      sections: [
        {
          heading: '备件仓',
          paragraphs: [
            '合约零件存放在香港，现场换件不必等候远方仓库。到访规则在协议中确认，不在此公布。',
          ],
        },
        {
          heading: '现场覆盖',
          paragraphs: [
            '套餐包含到场时，工程师于两至四小时内到达香港现场。合约会指名场地。具体上门服务范围按客户合约商定，欢迎联系我们查询。',
          ],
        },
        {
          heading: '电讯伙伴',
          paragraphs: [
            'ONE LINK 与香港本地电讯伙伴合作。',
          ],
        },
      ],
      faqs: [
        {
          q: '香港有哪些服务水平选项？',
          a: '5×8 下一个工作天、7×24×4，以及自订。包含现场到场时，目标为两至四小时。',
        },
        {
          q: '故障硬盘可以留在我们的数据中心吗？',
          a: '可以。故障硬盘保留会写进协议。',
        },
        {
          q: '有没有新加坡专页？',
          a: '还没有。新加坡、马来西亚、泰国、越南、印尼与菲律宾是稍后的市场。已公布的地点是香港。',
        },
      ],
    },
  },
  eosl: {
    seoTitle: '免费 EOSL 健康检查 香港 | ONE LINK',
    seoDescription: '为香港的服务器、储存与网络设备提供免费的服务终止健康检查。在选择维保套餐之前，先看哪些设备已离开原厂支援。',
    eyebrow: 'EOSL',
    title: '免费服务终止健康检查',
    lead: '对已到或已过原厂服务终止时点的设备，做一次不收费的检视。你会收到一份书面说明：覆盖缺口，以及值得讨论的维保选项。这不构成必须签约。',
    points: [
      { title: '不收费', text: '健康检查本身免费。' },
      { title: '你的清单', text: '品牌、大约数量与场地城市，就足以开始。' },
      { title: '书面结果', text: '哪些设备暴露，以及哪一种服务水平值得下一步讨论。' },
      { title: '然后由你决定', text: '维保、支援、租赁，或都不做。检查不是承诺。' },
    ],
    expectTitle: '我们需要你提供',
    expect: ['一份设备清单或表格，型号不完整也可以。', '品牌与大约数量。', '场地所在城市。街道地址可以稍后再给。', '一位可以回答跟进问题的联络人。'],
    formTitle: '预约检查',
    formLead: '告诉我们设备情况。我们力求一个工作天内回复。',
    faqs: [
      { q: 'EOSL 健康检查真的免费吗？', a: '是。检视不收费。其后的维保合约是另一项决定。' },
      { q: '我们会收到甚么？', a: '一份书面摘要：哪些设备看来已到服务终止、覆盖哪里偏薄，以及可以讨论的维保选项。' },
      { q: '哪些设备可以检查？', a: '我们维保的品牌旗下的服务器、储存、网络及相关硬件。若平台不在清单内，我们会说明。' },
    ],
  },
  about: {
    seoTitle: '关于 ONE LINK Data Centre Service',
    seoDescription: 'ONE LINK Data Centre Service 是 ONE LINK (HK) TECHNOLOGY CO., LIMITED 旗下的数据中心服务品牌，与深圳网度科技有限公司合作，服务香港及亚洲。',
    eyebrow: '关于',
    title: '陪伴数据中心整个生命周期的伙伴。',
    lead: 'ONE LINK Data Centre Service 为香港及亚洲正在营运机房的团队，提供日常营运、基础设施维保、IT 设备维保与 GPU 丛集交付。',
    jvTitle: '合作伙伴',
    jvBody:
      'ONE LINK Data Centre Service 是 ONE LINK (HK) TECHNOLOGY CO., LIMITED 旗下的数据中心服务品牌，与深圳网度科技有限公司合作，致力于拓展香港及亚洲市场；在 IT 设备维保服务上，我们依托深圳网度在中国内地的丰富资源与经验，为香港及亚洲客户提供服务。',
    visionTitle: '愿景',
    vision: '成为人工智能时代领先的数据中心服务伙伴，以我们的资产投入，成就客户的轻资产运营。',
    missionTitle: '使命',
    mission: '理解人工智能，亦在意碳：为必须持续运行的数据中心，提供耐久而审慎的服务。',
    valuesTitle: '价值观',
    values: [
      { title: '诚信', text: '服务承诺清晰载于合约，并如实履行。' },
      { title: '简明', text: '一个伙伴，贯穿数据中心全生命周期。' },
      { title: '严谨', text: '每项工作都有完整记录、验收测试和专责负责人，可追溯，经得起审计。' },
      { title: '在地', text: '本地备件，本地工程师，快速响应。' },
    ],
    audiencesTitle: '服务对象',
    audiences: [
      { title: '硬件厂商', text: '在原厂保养以外，还需要额外交付和维修产能的厂商。' },
      { title: '营运商', text: '需要可靠交付和维运支援的电讯商及数据中心营运商。' },
      { title: '企业机构', text: '对维修记录和合规要求严格的金融及其他机构。' },
    ],
    pathTitle: '服务流程',
    pathLead: '由单一机房起步，按相同流程逐步扩展到更大范围。',
    path: [
      { title: '评估', text: '了解用途和容量需求，评估供电、制冷、消防及给排水系统的现况。' },
      { title: '运行', text: '提供设施及资讯系统营运、现场代维服务和每月营运报告。' },
      { title: '基础设施维保', text: '供电、制冷、消防及给排水系统的定期巡检、故障诊断、维修和书面报告。' },
      { title: '设备维保', text: '服务器、储存及网络设备的维保、维修和备件支援，服务水平以合约约定为准。' },
    ],
    regionTitle: '服务地区',
    regionBody: '立足香港，服务亚洲。后续将陆续推出新加坡、马来西亚、泰国、越南、印尼及菲律宾的地区专页。',
  },
  contact: {
    seoTitle: '联络 ONE LINK | 数据中心服务 香港',
    seoDescription: '就基础设施维保、IT 维保、GPU 服务器维修、租赁或营运联络 ONE LINK Data Centre Service。我们力求一个工作天内回复。',
    eyebrow: '联络',
    title: '联络 ONE LINK',
    lead: '请填写询价表格，说明设备、场地与时间。我们力求一个工作天内回复。',
    officeTitle: '香港办公室',
    phoneLabel: '办公室电话',
    addressLabel: '办公室地址',
    warehouseLabel: '仓库地址',
    reply: '我们力求一个工作天内回复。',
    thanksTitle: '已收到查询',
    thanksBody: '谢谢。我们已收到你的查询，并会尽力在一个工作天内回复。',
    thanksBack: '返回联络页',
  },
  privacy: {
    seoDescription: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED 如何处理本网站查询表格及 Google Analytics 4 所收集的个人资料。',
    title: '隐私政策',
    updated: '最后更新：2026年12月16日',
    sections: [
      {
        heading: '我们是谁',
        blocks: [
          {
            kind: 'p',
            text: 'ONE LINK (HK) TECHNOLOGY CO., LIMITED 营运品牌 ONE LINK Data Centre Service，并负责本政策所述的个人资料。我们按照香港《个人资料（私隐）条例》（第486章）处理这些资料。在该条例下，本公司是资料使用者。',
          },
        ],
      },
      {
        heading: '表格收集的资料',
        blocks: [
          { kind: 'p', text: '联络页的查询表格收集下列资料。' },
          {
            kind: 'ul',
            items: ['姓名（必填）', '公司（如填写）', '工作电邮（必填）', '电话（如填写）', '主题', '查询内容（必填）'],
          },
          { kind: 'p', text: 'EOSL 健康检查表格收集下列资料。' },
          {
            kind: 'ul',
            items: [
              '姓名（必填）',
              '公司（如填写）',
              '工作电邮（必填）',
              '电话（如填写）',
              '设备摘要（必填）',
              '场地城市（如填写）',
              '方便联络的时段（如填写）',
              '查询内容（如填写）',
            ],
          },
          {
            kind: 'p',
            text: '两种表格都会一并送出页面语言、页面路径及表格类型，以便我们知道查询从哪个页面送来。表格另有一个隐藏字段，只用于识别自动提交，我们不会用它联络你。',
          },
        ],
      },
      {
        heading: '网站使用资料',
        blocks: [
          {
            kind: 'p',
            text: '本网站使用 Google Analytics 4 收集使用资料，包括 cookies、装置及浏览器资料、浏览过的页面，以及大约位置。',
          },
          {
            kind: 'link',
            before: '你可以在浏览器阻止 cookies，或使用 Google 的停用附加组件（',
            label: 'https://tools.google.com/dlpage/gaoptout',
            href: 'https://tools.google.com/dlpage/gaoptout',
            after: '）。',
          },
          {
            kind: 'p',
            text: '在线对话服务 Tawk.to 会设定对话所需的 cookies 及本地存储。',
          },
        ],
      },
      {
        heading: '在线对话',
        blocks: [
          {
            kind: 'p',
            text: '本网站使用 Tawk.to（tawk.to，第三方在线对话服务）提供在线对话。当你使用对话时，对话内容，以及你选择提供的资料（例如姓名、电话、电邮），连同 IP 地址、浏览器及浏览过的页面等技术资料，会由 Tawk.to 代我们处理，以便回复查询。Tawk.to 会设定对话运作所需的 cookies 及本地存储。',
          },
          {
            kind: 'link',
            before: 'Tawk.to 的私隐政策：',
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
            text: '我们使用这些资料以回复查询、提供报价及服务、跟进服务事宜，以及改善网站。我们不会出售个人资料。',
          },
        ],
      },
      {
        heading: '资料处理者',
        blocks: [
          {
            kind: 'p',
            text: '查询经第三方表格服务 FormSubmit（formsubmit.co）送达我们。网站使用资料由 Google 处理。本网站由 GitHub Pages 托管。这些供应商可能在香港以外处理资料。在线对话由 Tawk.to（tawk.to）代我们处理。',
          },
        ],
      },
      {
        heading: '保留期限',
        blocks: [
          {
            kind: 'p',
            text: '我们只在达至上述目的所需的期间，或法律要求的期间，保留个人资料。',
          },
        ],
      },
      {
        heading: '你的权利',
        blocks: [
          {
            kind: 'p',
            text: '你可根据《个人资料（私隐）条例》要求查阅及改正你的个人资料。按法律允许，我们或会就查阅资料要求收取合理费用。',
          },
        ],
      },
      {
        heading: '政策更新',
        blocks: [
          { kind: 'p', text: '我们或会更新本政策。更新版本会刊登于本页。' },
        ],
      },
    ],
    contactHeading: '联络我们',
    contactLead: '如对本政策或你的个人资料有查询，请用以下方式联络我们。',
  },
  notFound: {
    title: '这个页面不在本网站。',
    body: '地址可能已更改。请由英语或繁体中文首页开始。',
    home: '首页',
  },
  crumbs: {
    home: '首页',
    services: '服务',
    locations: '地区',
    brands: '品牌',
  },
} satisfies Dict;

export default zhHk;
