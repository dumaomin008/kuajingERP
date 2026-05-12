import type { TransferOrder } from '@/types/warehouse'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wh-transfer-v2'

function seed(): TransferOrder[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'wh-tr-1',
      transferNo: 'TR-SP-RJ',
      fromWarehouse: 'SP-01',
      toWarehouse: 'RJ-HUB',
      sku: 'BR-SUN-2001',
      qty: 50,
      status: '在途',
      updatedAt: d,
    },
    {
      id: 'wh-tr-2',
      transferNo: 'TR-RJ-SP-02',
      fromWarehouse: 'RJ-HUB',
      toWarehouse: 'SP-01',
      sku: 'BR-OCP-5001',
      qty: 30,
      status: '草稿',
      updatedAt: d,
    },
  ]
}

export const transferStore = createLocalListStore<TransferOrder>(KEY, seed)
