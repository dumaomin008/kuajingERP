import type { FirstMilePlan } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-first-mile-v3'

function seed(): FirstMilePlan[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'fm-demo-1',
      planNo: 'FM-BR-2026-0501',
      destCountry: 'BR',
      mode: '海运',
      skuSummary: 'BR-OCP-5001 ×1200；BR-SUN-2001 ×600',
      cartonCount: 40,
      customsStatus: '国际在途',
      etaDate: '2026-06-10',
      forwarderName: '中外运跨境（示意）',
      destWarehouseCode: 'BR-SP-GRU-01',
      volumeCbm: 62.4,
      grossWeightKg: 8840,
      declareAmountUsd: 118200,
      remark: 'ANVISA 资料随票；商业发票 HS 8518.30',
      updatedAt: d,
    },
    {
      id: 'fm-demo-2',
      planNo: 'FM-BR-2026-0512',
      destCountry: 'BR',
      mode: '空运',
      skuSummary: 'BR-LNS-CR39 ×5000；BR-READ-3001 ×800',
      cartonCount: 18,
      customsStatus: '未报关',
      etaDate: '2026-05-28',
      forwarderName: 'DHL Global Forwarding',
      destWarehouseCode: 'BR-SP-VCP-02',
      volumeCbm: 8.2,
      grossWeightKg: 920,
      declareAmountUsd: 18600,
      remark: '加急线，需优先预约卡车送仓',
      updatedAt: d,
    },
  ]
}

export const firstMilePlanStore = createLocalListStore<FirstMilePlan>(KEY, seed)
