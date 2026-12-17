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
    highlights: input.scope.slice(0, 4).map((item) => ({ title: item, text: '按合约约定的服务范围。' })),
    sections: input.sections ?? [],
    stepsTitle: '服务范围',
    steps: input.scope.map((item) => ({ title: item, text: '列入本服务可约定的工作。' })),
    faqs: [
      { q: '服务范围如何确定？', a: '以本页所列项目为基础，并在合约中写明实际范围。' },
      { q: '如何提出查询？', a: '请使用网站上的联络表格。' },
    ],
  };
}

const technical = '技术及项目服务';
const operations = '营运管理服务';
const assets = '设备维保及资产服务';

export const services: Dict['services'] = {
  'testing-commissioning': page({
    name: '测试及验收',
    menu: '测试及验收',
    eyebrow: technical,
    title: '测试及验收',
    lead: '为新建、扩容及升级中的数据中心提供设备测试、系统验收及营运准备支援，确保基础设施符合项目要求，并顺利移交营运团队。',
    scope: ['测试及验收计划与协调', '设备功能测试', '系统整合测试', '综合系统测试支援', '缺陷整改及跟进管理', '测试记录及验收文件管理', '营运准备及交接管理'],
  }),
  'white-space-fit-out': page({
    name: '机房建置及综合布线',
    menu: '机房建置及综合布线',
    eyebrow: technical,
    title: '机房建置及综合布线',
    lead: '为数据中心营运商及企业客户提供机房内部基础设施建置、设备安装及综合布线服务，配合客户的机房交付及扩容需求。',
    scope: ['机柜安装及配置', '冷热通道封闭系统', '机柜配电设备安装', '线槽及线缆管理系统', '光纤及铜缆综合布线', '网络互连线路安装', '线路测试及标签管理', '机房扩容及改造工程'],
  }),
  'it-ai-deployment': page({
    name: 'IT 及 AI 基础设施部署',
    menu: 'IT 及 AI 基础设施部署',
    eyebrow: technical,
    title: 'IT 及 AI 基础设施部署',
    lead: '为传统数据中心及 AI 算力平台提供 IT 设备安装、系统部署、网络连接及测试交付服务，协助客户加快基础设施投入营运。',
    scope: ['服务器及储存设备部署', 'IT 设备上架及安装', '网络设备部署', 'GPU 服务器安装及部署', 'AI 算力集群部署支援', '高速运算网络部署支援', '液冷设备安装及部署支援', '设备测试及交付验收'],
  }),
  'facilities-management': page({
    name: '数据中心设施营运管理',
    menu: '设施营运管理',
    eyebrow: operations,
    title: '数据中心设施营运管理',
    lead: '为数据中心提供专业的关键设施营运管理及驻场服务，透过标准化营运流程、专业技术团队及服务水平管理，提升设施可靠性及营运效率。',
    scope: ['营运筹备及服务接管', '全天候设施营运管理', '日常巡检及设施监控', '预防性保养管理', '标准、维护及紧急操作流程管理', '故障及紧急事故管理', '原厂及专业分包商管理', '能源效益及营运优化', '服务水平及绩效管理'],
  }),
  'it-managed-services': page({
    name: 'IT 运维及现场技术支援',
    menu: 'IT 运维及现场支援',
    eyebrow: operations,
    title: 'IT 运维及现场技术支援',
    lead: '为数据中心营运商、电讯商及企业客户提供专业 IT 运维、驻场技术人员及按需现场支援服务，灵活配合不同规模的营运需求。',
    scope: ['专属 IT 运维团队', 'IT 技术人员外判服务', '远端指示及现场技术支援', '服务器及网络设备运维', 'AI 算力设备运维支援', '故障诊断及处理', '设备迁移、增设及变更管理', 'IT 资产盘点及管理'],
  }),
  'critical-facilities-maintenance': page({
    name: '关键机电设施维保',
    menu: '关键机电设施维保',
    eyebrow: assets,
    title: '关键机电设施维保',
    lead: '为数据中心关键机电设施提供定期保养、故障维修及零部件更换服务，整合原厂及专业维保资源，确保设备维持良好运作状态。',
    scope: ['高低压供配电系统', '不间断电源及电池系统', '后备发电机系统', '冷水机组、精密空调及冷却系统', '消防及火警侦测系统', '给排水及漏水侦测系统', '楼宇管理、基础设施管理及环境监控系统', '液冷及冷却液分配系统维保支援'],
    sections: [{ heading: '三种安排', paragraphs: ['只做设施营运管理、只做关键机电维保，或两者一并的综合服务。不少客户保留自己的营运团队，并把维保外判。'] }],
  }),
  'it-hardware-maintenance': page({
    name: 'IT 设备维保及备件管理',
    menu: 'IT 设备维保及备件',
    eyebrow: assets,
    title: 'IT 设备维保及备件管理',
    lead: '为多品牌 IT 设备提供第三方维保、备件供应及设备生命周期管理服务，协助客户延长设备使用年期及优化 IT 营运成本。',
    scope: ['第三方设备维保', '多品牌设备技术支援', '服务器、储存及网络设备维保', 'GPU 设备维保', '备件供应及库存管理', '原厂服务终止设备支援', '设备维修及零部件更换', 'IT 设备租赁', '设备退役及资产处置支援'],
    sections: [{
      heading: '香港维保安排',
      paragraphs: [
        '合约平台的零件在香港本地存放。在对应的服务水平下，工程师于两至四小时内到达香港现场。',
        '故障硬盘可以留在你的场地，不必离开建筑物。ONE LINK 会为维保服务购买相应的商业保险。',
        '服务水平包括 5×8 下一个工作天、7×24×4，或按场地撰写的自订时段。具体上门服务范围按客户合约商定，欢迎联系我们查询。',
      ],
    }],
  }),
};
