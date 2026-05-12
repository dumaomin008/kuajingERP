import type { InboundOrder } from '@/types/warehouse'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wh-inbound-v2'

function seed(): InboundOrder[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'wh-in-1',
      inboundNo: 'IB-PO-77821',
      bizType: '采购入库',
      warehouseCode: 'SP-01',
      relatedNo: 'PO-00912',
      sku: 'BR-OCP-5001',
      qty: 200,
      status: '待收货',
      updatedAt: d,
    },
    {
      id: 'wh-in-2',
      inboundNo: 'IB-TR-221',
      bizType: '调拨入库',
      warehouseCode: 'RJ-HUB',
      relatedNo: 'TR-SP-RJ',
      sku: 'BR-SUN-2001',
      qty: 50,
      status: '已上架',
      updatedAt: d,
    },
  ]
}

export const inboundStore = createLocalListStore<InboundOrder>(KEY, seed)
