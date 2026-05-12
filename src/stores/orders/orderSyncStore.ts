import type { OrderSyncRecord } from '@/types/orders'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-orders-sync'

function seed(): OrderSyncRecord[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'os-demo-1',
      platform: 'Amazon',
      platformOrderId: 'AMZ-114-99201',
      buyerName: 'Carlos Oliveira',
      amountBrl: 412.5,
      orderStatus: '待发货',
      lastSyncAt: d,
      updatedAt: d,
    },
    {
      id: 'os-demo-2',
      platform: 'Mercado Livre',
      platformOrderId: 'ML-7788123',
      buyerName: 'Ana Costa',
      amountBrl: 156.0,
      orderStatus: '待付款',
      lastSyncAt: d,
      updatedAt: d,
    },
  ]
}

export const orderSyncStore = createLocalListStore<OrderSyncRecord>(KEY, seed)
