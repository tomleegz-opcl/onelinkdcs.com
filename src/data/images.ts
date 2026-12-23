import type { LandingSlug, ServiceSlug } from './catalog';

export const imageIds = [
  'home-hero',
  'operations',
  'infrastructure',
  'maintenance-spares',
  'gpu-repair',
  'equipment-rental',
  'technical-support',
  'gpu-full-stack',
  'about',
  'locations',
  'eosl-health-check',
  'brands',
  'contact',
] as const;

export type ImageId = (typeof imageIds)[number];

type LocaleKey = 'zh-hk' | 'zh-cn' | 'en';

export const images: Record<ImageId, { src: string; width: number; height: number }> = {
  'home-hero': { src: '/images/home-hero.webp', width: 2400, height: 1350 },
  operations: { src: '/images/operations.webp', width: 1600, height: 900 },
  infrastructure: { src: '/images/infrastructure.webp', width: 1600, height: 900 },
  'maintenance-spares': { src: '/images/maintenance-spares.webp', width: 1600, height: 900 },
  'gpu-repair': { src: '/images/gpu-repair.webp', width: 1600, height: 900 },
  'equipment-rental': { src: '/images/equipment-rental.webp', width: 1600, height: 900 },
  'technical-support': { src: '/images/technical-support.webp', width: 1600, height: 900 },
  'gpu-full-stack': { src: '/images/gpu-full-stack.webp', width: 1600, height: 900 },
  about: { src: '/images/about.webp', width: 1600, height: 900 },
  locations: { src: '/images/locations.webp', width: 1600, height: 900 },
  'eosl-health-check': { src: '/images/eosl-health-check.webp', width: 1600, height: 900 },
  brands: { src: '/images/brands.webp', width: 1600, height: 900 },
  contact: { src: '/images/contact.webp', width: 1600, height: 900 },
};

/** Alt text supplied with the image bundle. */
const alts: Record<ImageId, Record<LocaleKey, string>> = {
  'home-hero': {
    'zh-hk': '深藍燈光下的數據中心機房，一排排伺服器機櫃延伸至遠處',
    'zh-cn': '深蓝灯光下的数据中心机房，一排排服务器机柜延伸至远处',
    en: 'Data centre hall with rows of server racks lit in deep blue',
  },
  operations: {
    'zh-hk': '工程師背向鏡頭，在數據中心監控室監察大屏幕上的運行圖表',
    'zh-cn': '工程师背向镜头，在数据中心监控室查看大屏幕上的运行图表',
    en: 'Engineer seen from behind monitoring dashboards in a data centre control room',
  },
  infrastructure: {
    'zh-hk': '數據中心基礎設施機房：UPS 電源櫃、精密製冷機組、紅色消防管道及冷凍水管道',
    'zh-cn': '数据中心基础设施机房：UPS 电源柜、精密制冷机组、红色消防管道及冷冻水管道',
    en: 'Facility plant room with UPS cabinets, precision cooling units, red fire-suppression pipes and chilled-water pipes',
  },
  'maintenance-spares': {
    'zh-hk': '技術人員戴手套更換機櫃中的熱插拔硬碟，旁邊是整齊的備件儲存架',
    'zh-cn': '技术人员戴手套更换机柜中的热插拔硬盘，旁边是整齐的备件存储架',
    en: "Technician's gloved hands swapping a hot-swap drive in a rack beside a tidy spare-parts storage rack",
  },
  'gpu-repair': {
    'zh-hk': 'GPU 加速卡置於防靜電工作台上，在顯微鏡檢查燈下進行晶片級檢測維修',
    'zh-cn': 'GPU 加速卡放置在防静电工作台上，在显微镜检查灯下进行芯片级检测维修',
    en: 'GPU accelerator board on an ESD workbench under a microscope inspection light',
  },
  'equipment-rental': {
    'zh-hk': '整潔的設備準備區，整齊擺放待部署的伺服器、儲存設備及網絡交換機',
    'zh-cn': '整洁的设备准备区，整齐摆放待部署的服务器、存储设备及网络交换机',
    en: 'Clean staging area with neat rows of servers, storage arrays and network switches ready for deployment',
  },
  'technical-support': {
    'zh-hk': '工程師在機櫃旁用手提電腦連接交換機進行技術支援，線纜整齊梳理',
    'zh-cn': '工程师在机柜旁用笔记本电脑连接交换机进行技术支持，线缆整齐梳理',
    en: 'Engineer with a laptop connected to network equipment in a rack with neatly managed cabling',
  },
  'gpu-full-stack': {
    'zh-hk': '高密度 GPU 運算集群，配有液冷分歧管及高速線纜',
    'zh-cn': '高密度 GPU 计算集群，配有液冷分集水器及高速线缆',
    en: 'Dense GPU compute cluster with liquid-cooling manifolds and high-speed cabling',
  },
  about: {
    'zh-hk': '黃昏時分的香港維多利亞港天際線，疊加藍色數據網絡光線',
    'zh-cn': '黄昏时分的香港维多利亚港天际线，叠加蓝色数据网络光线',
    en: 'Hong Kong Victoria Harbour skyline at dusk overlaid with blue data-network light lines',
  },
  locations: {
    'zh-hk': '亞洲地圖抽象視覺化，發光連線由香港延伸至亞洲各地',
    'zh-cn': '亚洲地图抽象可视化，发光连线由香港延伸至亚洲各地',
    en: 'Abstract map of Asia with glowing connection lines radiating from Hong Kong',
  },
  'eosl-health-check': {
    'zh-hk': '工程師手持平板電腦，在舊一代伺服器機櫃前查看設備健康檢查圖表',
    'zh-cn': '工程师手持平板电脑，在旧一代服务器机柜前查看设备健康检查图表',
    en: "Engineer's hand holding a tablet showing health-check gauges in front of older server racks",
  },
  brands: {
    'zh-hk': '數據中心機房內的 IT 伺服器機櫃，以及 UPS、配電設備與精密空調',
    'zh-cn': '数据中心机房内的 IT 服务器机柜，以及 UPS、配电设备与精密空调',
    en: 'Data centre hall with IT server racks together with UPS, power distribution and precision air conditioning',
  },
  contact: {
    'zh-hk': '柔和虛化的藍色數據中心走廊',
    'zh-cn': '柔和虚化的蓝色数据中心走廊',
    en: 'Soft, blurred blue data centre corridor',
  },
};

const serviceImageIds: Record<ServiceSlug, ImageId> = {
  'testing-commissioning': 'operations',
  'white-space-fit-out': 'infrastructure',
  'it-ai-deployment': 'gpu-full-stack',
  'facilities-management': 'operations',
  'it-managed-services': 'technical-support',
  'critical-facilities-maintenance': 'infrastructure',
  'it-hardware-maintenance': 'maintenance-spares',
};

export function localeKey(locale: string): LocaleKey {
  const value = locale.toLowerCase();
  if (value === 'zh-cn' || value === 'zh-hans-cn') return 'zh-cn';
  if (value === 'en' || value.startsWith('en')) return 'en';
  return 'zh-hk';
}

export function altFor(id: ImageId, locale: string): string {
  return alts[id][localeKey(locale)];
}

export function serviceImage(slug: ServiceSlug) {
  const id = serviceImageIds[slug];
  return { id, ...images[id] };
}

const landingImageIds: Record<LandingSlug, ImageId> = {
  'third-party-maintenance-hong-kong': 'maintenance-spares',
  'eosl-end-of-support-maintenance': 'eosl-health-check',
  'server-maintenance': 'maintenance-spares',
  'storage-maintenance': 'maintenance-spares',
  'network-firewall-maintenance': 'technical-support',
  'onsite-parts-replacement': 'maintenance-spares',
  'hardware-support-contract-sla': 'operations',
  'gpu-equipment-maintenance': 'gpu-repair',
  'hpe-maintenance': 'maintenance-spares',
};

export function landingImage(slug: LandingSlug) {
  const id = landingImageIds[slug];
  return { id, ...images[id] };
}
