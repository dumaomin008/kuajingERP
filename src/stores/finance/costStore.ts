import type { FinanceCost } from '@/types/finance'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-finance-cost'

function seed(): FinanceCost[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'cost-demo-1',
      costCode: 'COST-FRT-001',
      category: '运费',
      sourceRef: 'CEL-BR-77821',
      amountBrl: 42.5,
      allocOrderRef: 'AMZ-500-778821',
      status: '已归集',
      remark: '跨境段运费',
      updatedAt: d,
    },
    {
      id: 'cost-demo-2',
      costCode: 'COST-WH-014',
      category: '仓储',
      sourceRef: 'WH-SAO-03',
      amountBrl: 18.0,
      allocOrderRef: '—',
      status: '待核对',
      remark: '月度仓储费分摊',
      updatedAt: d,
    },
  ]
}

export const costStore = createLocalListStore<FinanceCost>(KEY, seed)
