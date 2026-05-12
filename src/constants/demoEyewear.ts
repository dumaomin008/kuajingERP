/**
 * 演示数据：商品主图 URL（Picsum 固定 seed，全球 CDN，不依赖 Referer；本地持久化缺字段时会回退至此）
 * 商品主数据与各模块 SKU 引用请与此处编码对齐。
 */
export const DEMO_EYEWEAR_IMAGES = {
  opticalMetal: 'https://picsum.photos/seed/mty-br-ocp-metal/400/400',
  sunglassesClassic: 'https://picsum.photos/seed/mty-br-sun-classic/400/400',
  sunglassesLifestyle: 'https://picsum.photos/seed/mty-br-sun-life/400/400',
  readingGlasses: 'https://picsum.photos/seed/mty-br-read/400/400',
  lensesPair: 'https://picsum.photos/seed/mty-br-lens/400/400',
  opticalTr90: 'https://picsum.photos/seed/mty-br-ocp-tr90/400/400',
} as const

/** 跨模块演示用的「第二 SKU」（镜片/配件行） */
export const DEMO_SKU_LENS_KIT = 'BR-LNS-CR39'

/** 列表/详情主图：空串或未定义时回退，避免 el-image 无有效 src */
export function productMainImageSrc(url: string | undefined | null): string {
  const t = typeof url === 'string' ? url.trim() : ''
  return t.length > 0 ? t : DEMO_EYEWEAR_IMAGES.opticalMetal
}
