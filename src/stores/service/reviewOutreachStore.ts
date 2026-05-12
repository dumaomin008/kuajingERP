import type { ReviewOutreachCase } from '@/types/business-flow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-service-review-outreach'

function seed(): ReviewOutreachCase[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'ro-demo-1',
      platform: 'Mercado Livre',
      orderId: 'MLB-778899001',
      buyerMasked: 'Jo*** Silva',
      ratingStars: 2,
      reviewSnippet: 'Embalagem amassada...',
      owner: '客服-A',
      status: '沟通中',
      updatedAt: d,
    },
  ]
}

export const reviewOutreachStore = createLocalListStore<ReviewOutreachCase>(KEY, seed)
