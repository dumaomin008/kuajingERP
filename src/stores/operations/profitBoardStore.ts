import type { ProfitBoardSnapshot } from '@/types/operations'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-ops-profit-board'

function seed(): ProfitBoardSnapshot[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'pb-demo-1',
      shopName: 'BR-店铺-A',
      snapshotDate: '2026-05-11',
      ordersCount: 128,
      revenueBrl: 18640,
      costBrl: 11200,
      adSpendBrl: 920,
      profitBrl: 6520,
      marginPct: 35,
      remark: '含促销券冲减',
      updatedAt: d,
    },
    {
      id: 'pb-demo-2',
      shopName: 'BR-店铺-B',
      snapshotDate: '2026-05-11',
      ordersCount: 54,
      revenueBrl: 8120,
      costBrl: 5100,
      adSpendBrl: 410,
      profitBrl: 2610,
      marginPct: 32.1,
      remark: '—',
      updatedAt: d,
    },
  ]
}

export const profitBoardStore = createLocalListStore<ProfitBoardSnapshot>(KEY, seed)
