import type { ProductDefinition } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-product-definition-v2'

function seed(): ProductDefinition[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'pd-demo-1',
      conceptName: '偏光墨镜 · 巴西夏季款',
      targetMarginPct: 38,
      estRetailBrl: 219.9,
      specSummary: 'TAC 偏光片、UV400、TR90 镜腿',
      differentiation: '镜盒+镜布套装；葡语说明书与 INMETRO 宣称占位',
      status: '评审中',
      updatedAt: d,
    },
  ]
}

export const productDefinitionStore = createLocalListStore<ProductDefinition>(KEY, seed)
