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
    highlights: input.scope.slice(0, 4).map((item) => ({ title: item, text: '按合同约定的服务范围。' })),
    sections: input.sections ?? [],
    stepsTitle: '服务范围',
    steps: input.scope.map((item) => ({ title: item, text: '列入本服务可约定的工作。' })),
    faqs: input.faqs,
  };
}

const technical = '技术及项目服务';
const operations = '运营管理服务';
const assets = '设备维保及资产服务';

export const services: Dict['services'] = {
  'testing-commissioning': page({
    name: '测试及验收',
    menu: '测试及验收',
    seoTitle: '香港数据中心测试及验收（T&C） | ONE LINK',
    seoDescription: '为香港新建、扩容及升级中的数据中心提供设备测试、系统验收及运营准备支持，协助基础设施顺利移交运营团队。',
    serviceType: 'Data centre testing and commissioning in Hong Kong',
    eyebrow: technical,
    title: '测试及验收',
    lead: '为新建、扩容及升级中的数据中心提供设备测试、系统验收及运营准备支持，确保基础设施符合项目要求，并顺利移交运营团队。',
    scope: ['测试及验收计划与协调', '设备功能测试', '系统集成测试', '综合系统测试支持', '缺陷整改及跟进管理', '测试记录及验收文件管理', '运营准备及交接管理'],
    faqs: [
      {
        q: '香港有提供数据中心测试及验收（Testing & Commissioning）服务的公司吗？',
        a: '有。ONE LINK Data Centre Service 为香港新建、扩容及升级中的数据中心提供设备测试、系统验收及运营准备支持，协助基础设施符合项目要求，并顺利移交运营团队。',
      },
      {
        q: '数据中心测试及验收包括哪些工作？',
        a: '可约定的工作包括测试及验收计划与协调、设备功能测试、系统集成测试、综合系统测试支持、缺陷整改及跟进管理、测试记录及验收文件管理，以及运营准备及交接管理。实际范围以合同写明为准。',
      },
      {
        q: '数据中心扩容或升级后，需要重新做测试及验收吗？',
        a: 'ONE LINK 的测试及验收服务同时适用于新建、扩容及升级中的数据中心，具体是否需要及测试范围按项目要求及合同约定。',
      },
      {
        q: '测试及验收完成后，如何交接给运营团队？',
        a: '服务范围包括测试记录及验收文件管理，以及运营准备及交接管理，目的是让数据中心顺利移交运营团队。',
      },
      {
        q: '如何咨询数据中心测试及验收服务？',
        a: '可通过 https://www.onelinkdcs.com/zh-cn/contact/ 的联系表单咨询，或拨打办公室电话 +852 2138 9377。',
      },
    ],
  }),
  'white-space-fit-out': page({
    name: '机房建设及综合布线',
    menu: '机房建设及综合布线',
    seoTitle: '香港数据中心机房建设及综合布线（White Space Fit-out） | ONE LINK',
    seoDescription: '为香港数据中心运营商及企业客户提供机柜、冷热通道、配电及光纤铜缆综合布线服务，配合机房交付与扩容。',
    serviceType: 'Data centre white-space fit-out and structured cabling in Hong Kong',
    eyebrow: technical,
    title: '机房建设及综合布线',
    lead: '为数据中心运营商及企业客户提供机房内部基础设施建设、设备安装及综合布线服务，配合客户的机房交付及扩容需求。',
    scope: ['机柜安装及配置', '冷热通道封闭系统', '机柜配电设备安装', '线槽及线缆管理系统', '光纤及铜缆综合布线', '网络互连线路安装', '线路测试及标签管理', '机房扩容及改造工程'],
    faqs: [
      {
        q: '香港有做数据中心机房建设（White Space Fit-out）的公司吗？',
        a: '有。ONE LINK Data Centre Service 为数据中心运营商及企业客户提供机房内部基础设施建设、设备安装及综合布线服务，配合客户的机房交付及扩容需求。',
      },
      {
        q: '机房建设及综合布线包括哪些工作？',
        a: '可约定的工作包括机柜安装及配置、冷热通道封闭系统、机柜配电设备安装、线槽及线缆管理系统、光纤及铜缆综合布线、网络互连线路安装、线路测试及标签管理，以及机房扩容及改造工程。实际范围以合同写明为准。',
      },
      {
        q: '数据中心扩容或改造，可以找外包团队做吗？',
        a: '可以。ONE LINK 的服务范围包括机房扩容及改造工程，以项目形式按项目要求提供工程及交付资源。',
      },
      {
        q: '综合布线完成后会做线路测试吗？',
        a: '服务范围包括线路测试及标签管理，是否列入由合同写明。',
      },
      {
        q: '机房建设服务适合哪些客户？',
        a: '主要服务数据中心运营商及企业客户，配合机房交付及扩容需求。',
      },
    ],
  }),
  'it-ai-deployment': page({
    name: 'IT 及 AI 基础设施部署',
    menu: 'IT 及 AI 基础设施部署',
    seoTitle: '香港 IT 及 AI 基础设施部署｜GPU 服务器安装与交付 | ONE LINK',
    seoDescription: '为香港数据中心及 AI 算力平台提供服务器、存储、网络及 GPU 服务器安装、连接与测试交付服务。',
    serviceType: 'IT and AI infrastructure deployment in Hong Kong',
    eyebrow: technical,
    title: 'IT 及 AI 基础设施部署',
    lead: '为传统数据中心及 AI 算力平台提供 IT 设备安装、系统部署、网络连接及测试交付服务，协助客户加快基础设施投入运营。',
    scope: ['服务器及存储设备部署', 'IT 设备上架及安装', '网络设备部署', 'GPU 服务器安装及部署', 'AI 算力集群部署支持', '高速运算网络部署支持', '液冷设备安装及部署支持', '设备测试及交付验收'],
    faqs: [
      {
        q: '香港有公司可以帮忙安装及部署 GPU 服务器吗？',
        a: '有。ONE LINK Data Centre Service 的 IT 及 AI 基础设施部署服务包括 GPU 服务器安装及部署、AI 算力集群部署支持，以及高速运算网络部署支持。',
      },
      {
        q: 'IT 及 AI 基础设施部署包括哪些工作？',
        a: '可约定的工作包括服务器及存储设备部署、IT 设备上架及安装、网络设备部署、GPU 服务器安装及部署、AI 算力集群部署支持、高速运算网络部署支持、液冷设备安装及部署支持，以及设备测试及交付验收。实际范围以合同写明为准。',
      },
      {
        q: 'AI 算力平台的设备部署和传统数据中心有区别吗？',
        a: 'ONE LINK 同时为传统数据中心及 AI 算力平台提供 IT 设备安装、系统部署、网络连接及测试交付服务。AI 算力平台可约定的工作另包括 AI 算力集群部署支持、高速运算网络部署支持，以及液冷设备安装及部署支持。',
      },
      {
        q: '设备厂商或系统集成商可以找本地团队做香港的安装和部署吗？',
        a: '可以。官网“行业方案”把设备厂商及系统集成商列为服务对象之一，对应本地安装、测试、设备部署及售后服务。',
      },
      {
        q: '部署完成后会做测试及交付验收吗？',
        a: '会。服务范围包括设备测试及交付验收，是否列入由合同写明。',
      },
    ],
  }),
  'facilities-management': page({
    name: '数据中心设施运营管理',
    menu: '数据中心设施运营管理',
    seoTitle: '香港数据中心设施运营管理与驻场运维 | ONE LINK',
    seoDescription: '为香港数据中心提供专业的关键设施运营管理及驻场运维服务，通过标准化运维流程、专业团队与 SLA 管理，提升机房可靠性与运营效率。',
    serviceType: 'Data centre facilities management in Hong Kong',
    eyebrow: operations,
    title: '数据中心设施运营管理',
    lead: '为数据中心提供专业的关键设施运营管理及驻场服务，通过标准化运营流程、专业技术团队及服务水平管理，提升设施可靠性及运营效率。',
    scope: ['运营筹备及服务接管', '全天候设施运营管理', '日常巡检及设施监控', '预防性维护管理', '标准、维护及紧急操作流程管理', '故障及紧急事故管理', '原厂及专业分包商管理', '能源效益及运营优化', '服务水平及绩效管理'],
    faqs: [
      {
        q: '香港有公司提供数据中心设施运营管理（Facilities Management）外包服务吗？',
        a: '有。ONE LINK Data Centre Service 为数据中心提供关键设施运营管理及驻场服务，通过标准化运营流程、专业技术团队及服务水平管理，提升设施可靠性及运营效率。',
      },
      {
        q: '数据中心设施运营管理包括哪些工作？',
        a: '可约定的工作包括运营筹备及服务接管、全天候设施运营管理、日常巡检及设施监控、预防性维护管理、标准、维护及紧急操作流程管理、故障及紧急事故管理、原厂及专业分包商管理、能源效益及运营优化，以及服务水平及绩效管理。实际范围以合同写明为准。',
      },
      {
        q: '可以只把数据中心设施运营外包，维保另外安排吗？',
        a: '可以。ONE LINK 提供三种安排：只做设施运营管理、只做关键机电维保，或两者一并的综合服务。',
      },
      {
        q: '接管现有数据中心的运营，会先做什么？',
        a: '服务范围包括运营筹备及服务接管。按官网“关于我们”的服务流程，第一步是评估：了解用途和容量需求，并评估供电、制冷、消防及给排水系统的现状。',
      },
      {
        q: '设施运营管理会提供运营报告吗？',
        a: '会。按官网“关于我们”的服务流程，“运行”阶段提供设施及信息系统运营、现场代维服务和每月运营报告。',
      },
    ],
  }),
  'it-managed-services': page({
    name: 'IT 运维及现场技术支持',
    menu: 'IT 运维及现场支持',
    seoTitle: '香港数据中心 IT 运维及现场技术支持（Remote Hands） | ONE LINK',
    seoDescription: '为香港数据中心运营商、电信运营商及企业客户提供专业 IT 运维、驻场技术人员及按需现场技术支持（Remote Hands）服务。',
    serviceType: 'IT managed services and onsite technical support in Hong Kong',
    eyebrow: operations,
    title: 'IT 运维及现场技术支持',
    lead: '为数据中心运营商、电信运营商及企业客户提供专业 IT 运维、驻场技术人员及按需现场支持服务，灵活配合不同规模的运营需求。',
    scope: ['专属 IT 运维团队', 'IT 技术人员外包服务', '远程指示及现场技术支持', '服务器及网络设备运维', 'AI 算力设备运维支持', '故障诊断及处理', '设备迁移、增设及变更管理', 'IT 资产盘点及管理'],
    faqs: [
      {
        q: '香港数据中心可以找外包团队做 IT 运维及驻场技术支持吗？',
        a: '可以。ONE LINK Data Centre Service 为数据中心运营商、电信运营商及企业客户提供 IT 运维、驻场技术人员及按需现场支持服务，灵活配合不同规模的运营需求。',
      },
      {
        q: 'IT 运维及现场技术支持包括哪些工作？',
        a: '可约定的工作包括专属 IT 运维团队、IT 技术人员外包服务、远程指示及现场技术支持（Remote Hands / Smart Hands）、服务器及网络设备运维、AI 算力设备运维支持、故障诊断及处理、设备迁移、增设及变更管理，以及 IT 资产盘点及管理。实际范围以合同写明为准。',
      },
      {
        q: '香港有提供 Remote Hands / Smart Hands 的服务商吗？',
        a: '有。ONE LINK 的服务范围包括远程指示及现场技术支持，即可按客户需求提供远程指示及现场支持、故障处理、设备更换及短期技术支持。',
      },
      {
        q: 'AI 算力设备可以交由外包团队运维吗？',
        a: '可以。服务范围包括 AI 算力设备运维支持。',
      },
      {
        q: 'IT 资产盘点可以外包吗？',
        a: '可以。服务范围包括 IT 资产盘点及管理，以及设备迁移、增设及变更管理。',
      },
    ],
  }),
  'critical-facilities-maintenance': page({
    name: '关键机电设施维保',
    menu: '关键机电设施维保',
    seoTitle: '香港数据中心关键机电设施维保（UPS/精密空调/消防） | ONE LINK',
    seoDescription: '为香港数据中心提供供电（UPS/配电/柴发）、精密空调制冷、消防及给排水漏水监测等关键机电设施的定期维护、故障维修与备件更换服务。',
    serviceType: 'Critical data centre facilities maintenance in Hong Kong',
    eyebrow: assets,
    title: '关键机电设施维保',
    lead: '为数据中心关键机电设施提供定期维护保养、故障维修及零部件更换服务，整合原厂及专业维保资源，确保设备维持良好运行状态。',
    scope: ['高低压供配电系统', '不间断电源及电池系统', '后备发电机系统', '冷水机组、精密空调及冷却系统', '消防及火警探测系统', '给排水及漏水探测系统', '楼宇管理、基础设施管理及环境监控系统', '液冷及冷却液分配系统维保支持'],
    sections: [{ heading: '三种安排', paragraphs: ['只做设施运营管理、只做关键机电维保，或两者一并的综合服务。不少客户保留自己的运营团队，并把维保外包。'] }],
    faqs: [
      {
        q: '香港数据中心的供电、制冷、消防及给排水系统维保可以找哪类公司？',
        a: 'ONE LINK Data Centre Service 为数据中心关键机电设施提供定期维护保养、故障维修及零部件更换服务，整合原厂及专业维保资源。',
      },
      {
        q: '关键机电设施维保涵盖哪些系统？',
        a: '可约定的范围包括高低压供配电系统、不间断电源及电池系统、后备发电机系统、冷水机组、精密空调及冷却系统、消防及火警探测系统、给排水及漏水探测系统、楼宇管理、基础设施管理及环境监控系统，以及液冷及冷却液分配系统维保支持。实际范围以合同写明为准。',
      },
      {
        q: '数据中心 UPS 及蓄电池、后备发电机可以外包维保吗？',
        a: '可以。不间断电源及电池系统、后备发电机系统都在关键机电设施维保可约定的范围内。',
      },
      {
        q: '精密空调或液冷系统的维保可以外包吗？',
        a: '可以。冷水机组、精密空调及冷却系统，以及液冷及冷却液分配系统维保支持，都在可约定的范围内。',
      },
      {
        q: '支持哪些 UPS、精密空调及发电机品牌？',
        a: '官网“品牌”页列出基础设施维保品牌。UPS 与配电包括 Vertiv、Schneider Electric / APC、Eaton、Huawei Digital Power、Delta、ABB、Socomec、Riello、Legrand；精密空调与制冷包括 STULZ、Mitsubishi Electric、Daikin、Envicool、Airedale、Rittal；柴油发电机包括 Cummins、Caterpillar、MTU、Kohler、Perkins。该页说明范围是第三方维保，并没有任何原厂授权合作伙伴的声明。',
      },
      {
        q: '保留自己的运营团队，只把机电维保外包可以吗？',
        a: '可以。ONE LINK 提供三种安排：只做设施运营管理、只做关键机电维保，或两者一并的综合服务。不少客户保留自己的运营团队，并把维保外包。',
      },
    ],
  }),
  'it-hardware-maintenance': page({
    name: 'IT 设备维保及备件管理',
    menu: 'IT 设备维保及备件',
    seoTitle: '香港第三方 IT 维保（TPM）｜过保/EOSL 服务器・存储・网络及备件 | ONE LINK',
    seoDescription: '面向香港及亚洲企业提供多品牌过保/EOSL 服务器、存储、交换机、防火墙及 GPU 设备第三方维保、本地备件与上门换件服务。',
    serviceType: 'Third-party IT hardware maintenance and spare parts in Hong Kong',
    eyebrow: assets,
    title: 'IT 设备维保及备件管理',
    lead: '为多品牌 IT 设备提供第三方维保、备件供应及设备生命周期管理服务，协助客户延长设备使用寿命及优化 IT 运营成本。',
    scope: ['第三方设备维保', '多品牌设备技术支持', '服务器、存储及网络设备维保', 'GPU 设备维保', '备件供应及库存管理', '原厂过保设备支持', '设备维修及零部件更换', 'IT 设备租赁', '设备退役及资产处置支持'],
    sections: [{
      heading: '香港维保安排',
      paragraphs: [
        '合同平台的零件在香港本地存放。最快 2–4 小时上门，实际时效按客户 SLA 及合同约定。',
        '故障硬盘留存可按合同约定提供。',
        '服务水平包括 5×8 下一个工作日、7×24×4，或按场地制定的自定义时段。具体上门服务范围按客户合同商定，欢迎联系我们咨询。',
      ],
    }],
    faqs: [
      {
        q: '香港有做服务器、存储及网络设备第三方维保的公司吗？',
        a: '有。ONE LINK Data Centre Service 为多品牌 IT 设备提供第三方维保、备件供应及设备生命周期管理服务，涵盖服务器、存储及网络设备维保。',
      },
      {
        q: '服务器或存储过了原厂保修（EOSL），还可以继续维保吗？',
        a: '可以。服务范围包括原厂过保设备支持。ONE LINK 另提供免费 EOSL 过保体检：对已到或已过原厂服务终止时点的设备做一次不收费的检查，并提供书面说明，检查不构成必须签约。',
      },
      {
        q: '第三方维保支持哪些 IT 品牌？',
        a: '官网“品牌”页列出的 IT 设备品牌包括 Cisco、Huawei、H3C、Dell、Lenovo、Inspur、Fortinet、Dell EMC、Juniper、NetApp、F5。型号清单在盘点设备时确认。',
      },
      {
        q: '香港 IT 设备维保的上门时效是多久？',
        a: '最快 2–4 小时上门，实际时效按客户 SLA 及合同约定。服务水平包括 5×8 下一个工作日、7×24×4，或按场地制定的自定义时段。合同平台的零件在香港本地存放。',
      },
      {
        q: '故障硬盘可以留在我们的数据中心吗？',
        a: '硬盘留存可按合同约定提供。',
      },
      {
        q: 'IT 设备维保还包括哪些服务？',
        a: '服务范围还包括 GPU 设备维保、多品牌设备技术支持、备件供应及库存管理、设备维修及零部件更换、IT 设备租赁，以及设备退役及资产处置支持。',
      },
    ],
  }),
};
