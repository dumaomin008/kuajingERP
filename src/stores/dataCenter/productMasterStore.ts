import type { ProductMaster } from '@/types/data-center'
import { DEMO_EYEWEAR_IMAGES } from '@/constants/demoEyewear'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-dc-product-master-v3'

function sanitizeLoaded(rows: ProductMaster[]): ProductMaster[] {
  const pool = Object.values(DEMO_EYEWEAR_IMAGES)
  return rows.map((r, i) => {
    const u = typeof r.mainImageUrl === 'string' ? r.mainImageUrl.trim() : ''
    const missing = u.length === 0
    const legacyUnsplash = u.includes('images.unsplash.com')
    if (!missing && !legacyUnsplash) return r
    return { ...r, mainImageUrl: pool[i % pool.length]! }
  })
}

function seed(): ProductMaster[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  const { opticalMetal, sunglassesClassic, readingGlasses, lensesPair, sunglassesLifestyle, opticalTr90 } =
    DEMO_EYEWEAR_IMAGES
  return [
    {
      id: 'p-demo-ocp-1',
      sku: 'BR-OCP-5001',
      msku: '猫头鹰-OCP-TI-BK',
      brand: '猫头鹰',
      nameZh: '钛合金圆框光学镜架（不含镜片）',
      namePt: 'Armação óptica redonda em titânio',
      category: 'Health > Eyewear > Frames',
      fnsku: 'X001OCP501',
      mainImageUrl: opticalMetal,
      sellableQty: 860,
      grossMarginPct: 38.5,
      status: '启用',
      saleStatus: '在售',
      updatedAt: d,
    },
    {
      id: 'p-demo-sun-1',
      sku: 'BR-SUN-2001',
      msku: '猫头鹰-SUN-POL-BK',
      brand: '猫头鹰',
      nameZh: '偏光墨镜 · 经典方框',
      namePt: 'Óculos de sol polarizado — armação clássica',
      category: 'Apparel > Sunglasses',
      fnsku: 'X001SUN201',
      mainImageUrl: sunglassesClassic,
      sellableQty: 1240,
      grossMarginPct: 42.0,
      status: '启用',
      saleStatus: '在售',
      updatedAt: d,
    },
    {
      id: 'p-demo-read-1',
      sku: 'BR-READ-3001',
      msku: '猫头鹰-READ-250-GD',
      brand: '猫头鹰',
      nameZh: '老花镜 +2.50 · 轻盈阅读款',
      namePt: 'Óculos de leitura +2,50 — leve',
      category: 'Health > Eyewear > Reading Glasses',
      fnsku: 'X001READ01',
      mainImageUrl: readingGlasses,
      sellableQty: 520,
      grossMarginPct: 36.2,
      status: '启用',
      saleStatus: '在售',
      updatedAt: d,
    },
    {
      id: 'p-demo-lns-1',
      sku: 'BR-LNS-CR39',
      msku: '猫头鹰-LNS-CR39-PAIR',
      brand: '猫头鹰',
      nameZh: 'CR39 单光镜片（一副，现片）',
      namePt: 'Lentes monofocais CR39 (par)',
      category: 'Health > Eyewear > Lenses',
      fnsku: 'X001LNSCR39',
      mainImageUrl: lensesPair,
      sellableQty: 2100,
      grossMarginPct: 31.0,
      status: '启用',
      saleStatus: '在售',
      updatedAt: d,
    },
    {
      id: 'p-demo-sun-2',
      sku: 'BR-SUN-2002',
      msku: '猫头鹰-SUN-CAT-ROSE',
      brand: '猫头鹰',
      nameZh: '猫眼墨镜 · 玫瑰金镜腿',
      namePt: 'Óculos gatinho — hastes rose gold',
      category: 'Apparel > Sunglasses',
      fnsku: 'X001SUN202',
      mainImageUrl: sunglassesLifestyle,
      sellableQty: 680,
      grossMarginPct: 40.5,
      status: '启用',
      saleStatus: '在售',
      updatedAt: d,
    },
    {
      id: 'p-demo-ocp-2',
      sku: 'BR-OCP-5002',
      msku: '猫头鹰-OCP-TR90-CL',
      brand: '猫头鹰',
      nameZh: 'TR90 光学镜架 · 超轻耐摔',
      namePt: 'Armação TR90 — leve e resistente',
      category: 'Health > Eyewear > Frames',
      fnsku: 'X001OCP502',
      mainImageUrl: opticalTr90,
      sellableQty: 940,
      grossMarginPct: 35.8,
      status: '启用',
      saleStatus: '在售',
      updatedAt: d,
    },
  ]
}

export const productMasterStore = createLocalListStore<ProductMaster>(KEY, seed, { sanitizeLoaded })
