import type { OnlineShipment } from '@/types/logistics'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-logistics-online-shipping'

function seed(): OnlineShipment[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'os-demo-1',
      labelBatchNo: 'LBL-20260512-01',
      carrierName: 'Correios / PAC',
      platformOrderRef: 'AMZ-500-778821',
      trackingNo: 'BR123456789BR',
      shipStatus: '已揽收',
      updatedAt: d,
    },
    {
      id: 'os-demo-2',
      labelBatchNo: 'LBL-20260512-02',
      carrierName: 'DHL Express Brasil',
      platformOrderRef: 'SHP-8821-991',
      trackingNo: '',
      shipStatus: '待打单',
      updatedAt: d,
    },
  ]
}

export const onlineShippingStore = createLocalListStore<OnlineShipment>(KEY, seed)
