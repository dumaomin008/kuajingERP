import type { WarehouseLocation } from '@/types/warehouse'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wh-locations'

function seed(): WarehouseLocation[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'wh-loc-1',
      code: 'SP-01',
      name: '圣保罗中心仓',
      kind: '物理仓',
      city: 'São Paulo',
      zoneCount: 6,
      binCount: 842,
      status: '启用',
      updatedAt: d,
    },
    {
      id: 'wh-loc-2',
      code: 'RJ-HUB',
      name: '里约前置逻辑仓',
      kind: '逻辑仓',
      city: 'Rio de Janeiro',
      zoneCount: 2,
      binCount: 0,
      status: '启用',
      updatedAt: d,
    },
  ]
}

export const warehouseLocationStore = createLocalListStore<WarehouseLocation>(KEY, seed)
