/** 市场调研：平台热销、蓝海、竞品、关键词 */
export type MarketInsight = {
  id: string
  title: string
  platform: string
  niche: '红海' | '蓝海' | '待评估'
  competitorNote: string
  keywordSummary: string
  status: '收集中' | '已结论' | '已立项'
  updatedAt: string
}

/** 产品定义：规格、售价、目标利润、差异化 */
export type ProductDefinition = {
  id: string
  conceptName: string
  targetMarginPct: number
  estRetailBrl: number
  specSummary: string
  differentiation: string
  status: '草稿' | '评审中' | '已锁定'
  updatedAt: string
}

/** 合规预判：认证、专利、税率（如巴西 ANATEL） */
export type ComplianceCheck = {
  id: string
  skuOrConcept: string
  market: string
  anatelRequired: boolean
  patentRisk: '低' | '中' | '高'
  taxDutyNote: string
  certSummary: string
  status: '待评估' | '可通过' | '需整改'
  updatedAt: string
}

/** 供应商开发：询价、拿样、比价 */
export type SupplierPipeline = {
  id: string
  supplierName: string
  source: '1688' | '展会' | '推荐' | '其他'
  linkedSku: string
  stage: '询价' | '拿样' | '比价' | '已入围' | '已淘汰'
  quoteBrl: number
  sampleNote: string
  updatedAt: string
}

/** 上架发布：各平台 / 独立站链接创建与状态 */
export type ListingPublishJob = {
  id: string
  sku: string
  channel: string
  titlePt: string
  status: '素材中' | '待刊登' | '已发布' | '异常'
  scheduledAt: string
  updatedAt: string
}

/** 广告创意：横幅图或视频素材 */
export type MarketingCreativeType = 'banner' | 'video'

/** 营销推广：广告、社媒、红人 */
export type MarketingCampaign = {
  id: string
  name: string
  channel: '站内广告' | '社媒' | '红人' | '其他'
  sku: string
  budgetBrl: number
  status: '筹划' | '投放中' | '已结束'
  /** 列表/详情中的主展示形式 */
  creativeType: MarketingCreativeType
  /** 横幅图直链（jpg/png/webp 等） */
  bannerUrl: string
  /** 视频直链（如 mp4）或 HLS 地址 */
  videoUrl: string
  updatedAt: string
}

/** 头程：发货计划贯穿贴标、报关、国际运输、目的国清关 */
export type FirstMilePlan = {
  id: string
  planNo: string
  destCountry: string
  mode: '海运' | '空运' | '铁路' | '多式'
  skuSummary: string
  cartonCount: number
  customsStatus: '未报关' | '已出口报关' | '国际在途' | '清关完成' | '已入仓'
  etaDate: string
  forwarderName: string
  destWarehouseCode: string
  volumeCbm: number
  grossWeightKg: number
  declareAmountUsd: number
  remark: string
  updatedAt: string
}
