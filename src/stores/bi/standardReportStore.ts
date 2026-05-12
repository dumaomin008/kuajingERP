import type { BiStandardReport } from '@/types/bi'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-bi-standard-reports'

function seed(): BiStandardReport[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'sr-demo-1',
      code: 'RPT-SALES-01',
      name: '平台销售汇总（按日）',
      category: '销售',
      schedule: '每日',
      owner: 'BI@owl',
      status: '启用',
      primaryMetric: 'GMV (BRL)',
      updatedAt: d,
    },
    {
      id: 'sr-demo-2',
      code: 'RPT-INV-01',
      name: '多仓库存周转',
      category: '库存',
      schedule: '每周',
      owner: 'WMS@owl',
      status: '启用',
      primaryMetric: '周转天数',
      updatedAt: d,
    },
  ]
}

export const standardReportStore = createLocalListStore<BiStandardReport>(KEY, seed)
