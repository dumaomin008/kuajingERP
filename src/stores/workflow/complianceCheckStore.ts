import type { ComplianceCheck } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-compliance-v2'

function seed(): ComplianceCheck[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'cc-demo-1',
      skuOrConcept: 'BR-SUN-2001',
      market: '巴西',
      anatelRequired: false,
      patentRisk: '低',
      taxDutyNote: 'NCM 9004 系列（太阳镜/矫正眼镜）按材质与功能细分申报',
      certSummary: '宣称 UV 防护需标签与说明书一致；进口镜片注意医疗器械边界',
      status: '待评估',
      updatedAt: d,
    },
  ]
}

export const complianceCheckStore = createLocalListStore<ComplianceCheck>(KEY, seed)
