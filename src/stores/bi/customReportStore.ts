import type { BiCustomReport } from '@/types/bi'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-bi-custom-reports'

function seed(): BiCustomReport[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'cr-demo-1',
      name: '类目 × 平台 毛利穿透',
      dimensions: '类目, 平台, 店铺',
      metrics: '订单量, 营收, 毛利, 毛利率',
      chartType: '柱图',
      visibility: '部门',
      owner: 'finance.lead',
      updatedAt: d,
    },
  ]
}

export const customReportStore = createLocalListStore<BiCustomReport>(KEY, seed)
