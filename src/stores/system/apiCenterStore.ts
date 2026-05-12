import type { ApiConnection } from '@/types/system'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-system-api-center'

function seed(): ApiConnection[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'api-demo-1',
      code: 'WMS-BR-01',
      name: '巴西仓 WMS',
      targetSystem: 'WMS',
      endpointBase: 'https://wms.partner.example/v2',
      authType: 'OAuth2',
      env: '生产',
      status: '已启用',
      updatedAt: d,
    },
    {
      id: 'api-demo-2',
      code: 'TMS-CEL',
      name: '承运轨迹 TMS',
      targetSystem: 'TMS',
      endpointBase: 'https://tms.cel.example/api',
      authType: 'API Key',
      env: '沙箱',
      status: '已停用',
      updatedAt: d,
    },
  ]
}

export const apiCenterStore = createLocalListStore<ApiConnection>(KEY, seed)
