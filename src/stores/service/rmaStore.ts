import type { RmaRecord } from '@/types/service'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-service-rma-v2'

function seed(): RmaRecord[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'rma-demo-1',
      rmaNo: 'RMA-2026-2001',
      relatedOrderId: 'AMZ-500-778821',
      sku: 'BR-OCP-5001',
      reason: '镜腿铰链松动',
      status: '待退货',
      refundAmountBrl: 0,
      updatedAt: d,
    },
    {
      id: 'rma-demo-2',
      rmaNo: 'RMA-2026-2002',
      relatedOrderId: 'SHP-8821-991',
      sku: 'BR-READ-3001',
      reason: '度数不适',
      status: '待审核',
      refundAmountBrl: 189.0,
      updatedAt: d,
    },
  ]
}

export const rmaStore = createLocalListStore<RmaRecord>(KEY, seed)
