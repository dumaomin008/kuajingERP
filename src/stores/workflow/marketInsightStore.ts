import type { MarketInsight } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-market-insight-v2'

function seed(): MarketInsight[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'mi-demo-1',
      title: '美客多 Óculos de sol 太阳镜类目',
      platform: 'Mercado Livre',
      niche: '蓝海',
      competitorNote: '前 3 卖家主打 UV400、偏光与轻量化 TR90',
      keywordSummary: 'óculos de sol polarizado, UV400, armação leve',
      status: '已结论',
      updatedAt: d,
    },
  ]
}

export const marketInsightStore = createLocalListStore<MarketInsight>(KEY, seed)
