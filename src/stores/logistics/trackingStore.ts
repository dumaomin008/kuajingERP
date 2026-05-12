import type { TrackingRecord } from '@/types/logistics'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-logistics-tracking'

function seed(): TrackingRecord[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'tr-demo-1',
      trackingNo: 'BR123456789BR',
      carrierName: 'Correios / PAC',
      destSummary: 'São Paulo · CEP 01310',
      lastEvent: 'Objeto em trânsito — 分拣中心 GRU',
      riskFlag: '正常',
      updatedAt: d,
    },
    {
      id: 'tr-demo-2',
      trackingNo: 'JD987654321BR',
      carrierName: 'Jadlog',
      destSummary: 'Curitiba · CEP 80010',
      lastEvent: 'Atraso na coleta — 待承运商更新',
      riskFlag: '延误风险',
      updatedAt: d,
    },
  ]
}

export const trackingStore = createLocalListStore<TrackingRecord>(KEY, seed)
