import type { ListingPrepTask } from '@/types/business-flow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-sales-listing-prep-v2'

function seed(): ListingPrepTask[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'lp-demo-1',
      sku: 'BR-OCP-5001',
      mediaStatus: '剪辑中',
      langsReady: '中+英+葡',
      priceDraftBrl: 219.9,
      stockPlanNote: '首批镜架 1200 副 + 镜片套装分开发运',
      status: '进行中',
      updatedAt: d,
    },
  ]
}

export const listingPrepStore = createLocalListStore<ListingPrepTask>(KEY, seed)
