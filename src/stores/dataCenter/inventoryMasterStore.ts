import type { InventoryMaster } from '@/types/data-center'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-dc-inventory-master-v2'

function seed(): InventoryMaster[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'i-demo-1',
      sku: 'BR-OCP-5001',
      warehouseName: '圣保罗仓 SP-01',
      qty: 420,
      reservedQty: 35,
      isVirtual: false,
      updatedAt: d,
    },
    {
      id: 'i-demo-2',
      sku: 'BR-SUN-2001',
      warehouseName: '圣保罗仓 SP-01',
      qty: 680,
      reservedQty: 48,
      isVirtual: false,
      updatedAt: d,
    },
    {
      id: 'i-demo-3',
      sku: 'BR-READ-3001',
      warehouseName: '里约前置仓 RJ-HUB',
      qty: 120,
      reservedQty: 0,
      isVirtual: true,
      updatedAt: d,
    },
    {
      id: 'i-demo-4',
      sku: 'BR-LNS-CR39',
      warehouseName: '圣保罗仓 SP-01',
      qty: 1550,
      reservedQty: 220,
      isVirtual: false,
      updatedAt: d,
    },
    {
      id: 'i-demo-5',
      sku: 'BR-SUN-2002',
      warehouseName: '里约前置仓 RJ-HUB',
      qty: 210,
      reservedQty: 12,
      isVirtual: false,
      updatedAt: d,
    },
  ]
}

export const inventoryMasterStore = createLocalListStore<InventoryMaster>(KEY, seed)
