import type { ListingPublishJob } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-listing-publish-v2'

function seed(): ListingPublishJob[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'lp-demo-1',
      sku: 'BR-OCP-5001',
      channel: 'Mercado Livre',
      titlePt: 'Armação óptica titânio — pronta para lentes',
      status: '待刊登',
      scheduledAt: '2026-05-15',
      updatedAt: d,
    },
  ]
}

export const listingPublishStore = createLocalListStore<ListingPublishJob>(KEY, seed)
