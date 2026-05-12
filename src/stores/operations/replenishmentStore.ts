import type { ReplenishmentLine } from '@/types/operations'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-ops-replenishment-v2'

function seed(): ReplenishmentLine[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'rp-demo-1',
      sku: 'BR-OCP-5001',
      channel: 'Amazon BR',
      avgDailySales7d: 12,
      daysOfCover: 9,
      safetyStock: 80,
      onHandQty: 45,
      inTransitQty: 120,
      suggestPoQty: 200,
      status: '待确认',
      remark: '旺季前安全库存上调',
      updatedAt: d,
    },
    {
      id: 'rp-demo-2',
      sku: 'BR-READ-3001',
      channel: 'Shopee BR',
      avgDailySales7d: 6,
      daysOfCover: 22,
      safetyStock: 40,
      onHandQty: 180,
      inTransitQty: 0,
      suggestPoQty: 0,
      status: '已忽略',
      remark: '覆盖天数充足',
      updatedAt: d,
    },
  ]
}

export const replenishmentStore = createLocalListStore<ReplenishmentLine>(KEY, seed)
