import type { SupplierPipeline } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-supplier-pipeline-v2'

function seed(): SupplierPipeline[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'sp-demo-1',
      supplierName: '丹阳 Alpha 镜业有限公司',
      source: '1688',
      linkedSku: 'BR-OCP-5001',
      stage: '比价',
      quoteBrl: 41.2,
      sampleNote: '二样铰链开合与镀层已确认',
      updatedAt: d,
    },
  ]
}

export const supplierPipelineStore = createLocalListStore<SupplierPipeline>(KEY, seed)
