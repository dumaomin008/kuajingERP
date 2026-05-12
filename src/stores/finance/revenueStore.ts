import type { FinanceRevenue } from '@/types/finance'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-finance-revenue'

function seed(): FinanceRevenue[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'rev-demo-1',
      orderRef: 'AMZ-500-778821',
      platform: 'Amazon',
      grossBrl: 329.9,
      commissionBrl: 49.48,
      adsSpendBrl: 12.0,
      netProfitBrl: 178.2,
      periodMonth: '2026-05',
      updatedAt: d,
    },
    {
      id: 'rev-demo-2',
      orderRef: 'SHP-8821-991',
      platform: 'Shopify',
      grossBrl: 189.0,
      commissionBrl: 5.67,
      adsSpendBrl: 0,
      netProfitBrl: 102.3,
      periodMonth: '2026-05',
      updatedAt: d,
    },
  ]
}

export const revenueStore = createLocalListStore<FinanceRevenue>(KEY, seed)
