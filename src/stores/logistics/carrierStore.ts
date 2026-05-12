import type { LogisticsCarrier } from '@/types/logistics'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-logistics-carriers'

function seed(): LogisticsCarrier[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'lc-demo-1',
      name: 'Correios / PAC',
      code: 'COR-PAC',
      integrationStatus: '已对接',
      serviceTypes: '经济线、逆向退件',
      apiEndpointHint: 'https://api.correios.* / v2（脱敏）',
      updatedAt: d,
    },
    {
      id: 'lc-demo-2',
      name: 'DHL Express Brasil',
      code: 'DHL-EXP',
      integrationStatus: '调试中',
      serviceTypes: '加急、文件、B2C 小包',
      apiEndpointHint: 'https://xmlpi.*.dhl.com（脱敏）',
      updatedAt: d,
    },
  ]
}

export const carrierStore = createLocalListStore<LogisticsCarrier>(KEY, seed)
