import type { AdAutomationRule } from '@/types/operations'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-ops-ad-automation'

function seed(): AdAutomationRule[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'ad-demo-1',
      name: 'ACOS 超阈值降出价',
      platform: 'Amazon SP',
      scopeLabel: '活动 SP-BR-001',
      triggerSummary: '近 7 日 ACOS > 35% 且点击 > 200',
      actionSummary: '关键词出价 -8%，最低至底价',
      enabled: true,
      priority: 10,
      updatedAt: d,
    },
    {
      id: 'ad-demo-2',
      name: '分时预算上调',
      platform: 'Amazon SP',
      scopeLabel: 'SKU BR-SUN-2001',
      triggerSummary: '巴西时间 19:00–23:00',
      actionSummary: '日预算 +15%',
      enabled: false,
      priority: 20,
      updatedAt: d,
    },
  ]
}

export const adAutomationStore = createLocalListStore<AdAutomationRule>(KEY, seed)
