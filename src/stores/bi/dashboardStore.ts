import type { BiDashboard } from '@/types/bi'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-bi-dashboards'

function seed(): BiDashboard[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'db-demo-1',
      name: '巴西站经营总览',
      description: '销售、库存、物流时效与利润关键指标。',
      refreshSeconds: 300,
      owner: 'ops.br',
      widgetSummary: '4 KPI + 2 趋势 + 1 地图占位',
      status: '已发布',
      updatedAt: d,
    },
  ]
}

export const dashboardStore = createLocalListStore<BiDashboard>(KEY, seed)
