import type { FinanceCashFlow } from '@/types/finance'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-finance-cashflow'

function seed(): FinanceCashFlow[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'cf-demo-1',
      txnRef: 'PP-20260512-88921',
      account: 'PingPong',
      direction: '流入',
      amountBrl: 15230.55,
      counterparty: 'Amazon BR 结算',
      summary: '平台回款（示意）',
      txnAt: d,
      updatedAt: d,
    },
    {
      id: 'cf-demo-2',
      txnRef: 'PP-20260511-44102',
      account: 'PingPong',
      direction: '流出',
      amountBrl: 3200.0,
      counterparty: '供应商货款',
      summary: '采购付款',
      txnAt: d,
      updatedAt: d,
    },
  ]
}

export const cashFlowStore = createLocalListStore<FinanceCashFlow>(KEY, seed)
