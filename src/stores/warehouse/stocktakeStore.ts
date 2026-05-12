import type { StocktakeDoc } from '@/types/warehouse'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wh-stocktake'

function seed(): StocktakeDoc[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'wh-st-1',
      docNo: 'ST-2026-001',
      mode: '周期盘点',
      warehouseCode: 'SP-01',
      status: '进行中',
      diffSkuCount: 3,
      updatedAt: d,
    },
    {
      id: 'wh-st-2',
      docNo: 'ST-2026-002',
      mode: '全盘',
      warehouseCode: 'RJ-HUB',
      status: '已完成',
      diffSkuCount: 0,
      updatedAt: d,
    },
  ]
}

export const stocktakeStore = createLocalListStore<StocktakeDoc>(KEY, seed)
