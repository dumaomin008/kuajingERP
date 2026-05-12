import type { OutboundOrder } from '@/types/warehouse'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wh-outbound-v2'

function seed(): OutboundOrder[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'wh-out-1',
      outboundNo: 'OB-SO-991',
      bizType: '销售出库',
      warehouseCode: 'SP-01',
      relatedNo: 'AMZ-500-778821',
      sku: 'BR-SUN-2001',
      qty: 12,
      status: '待拣货',
      updatedAt: d,
    },
    {
      id: 'wh-out-2',
      outboundNo: 'OB-TR-105',
      bizType: '调拨出库',
      warehouseCode: 'SP-01',
      relatedNo: 'TR-SP-RJ',
      sku: 'BR-LNS-CR39',
      qty: 50,
      status: '已发运',
      updatedAt: d,
    },
  ]
}

export const outboundStore = createLocalListStore<OutboundOrder>(KEY, seed)
