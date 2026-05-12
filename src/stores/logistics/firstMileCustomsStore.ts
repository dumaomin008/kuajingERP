import type { FirstMileCustomsLeg } from '@/types/business-flow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-logistics-first-mile-customs'

function seed(): FirstMileCustomsLeg[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'fmc-demo-1',
      batchNo: 'BATCH-BR-2405',
      planNo: 'FM-2026-0512-01',
      stage: '国际在途',
      forwarder: '合作货代 A',
      invoiceNo: 'INV-CN-88901',
      dutyVatPaid: false,
      remark: '预计到港 GRU 2026-06-18',
      status: '进行中',
      updatedAt: d,
    },
  ]
}

export const firstMileCustomsStore = createLocalListStore<FirstMileCustomsLeg>(KEY, seed)
