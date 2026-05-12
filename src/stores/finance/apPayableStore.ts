import type { FinancePayable } from '@/types/finance'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-finance-ap'

function seed(): FinancePayable[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'ap-demo-1',
      apNo: 'AP-2026-0512-01',
      vendorName: 'Shenzhen Parts Co.',
      billType: '采购货款',
      totalBrl: 12800.0,
      paidBrl: 6400.0,
      dueDate: '2026-05-25',
      status: '部分付款',
      updatedAt: d,
    },
    {
      id: 'ap-demo-2',
      apNo: 'AP-2026-0510-08',
      vendorName: 'CEL Logística',
      billType: '物流费用',
      totalBrl: 2150.4,
      paidBrl: 0,
      dueDate: '2026-05-18',
      status: '待付款',
      updatedAt: d,
    },
  ]
}

export const apPayableStore = createLocalListStore<FinancePayable>(KEY, seed)
