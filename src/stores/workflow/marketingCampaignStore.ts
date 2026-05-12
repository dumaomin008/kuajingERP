import type { MarketingCampaign } from '@/types/workflow'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-wf-marketing-v3'

function seed(): MarketingCampaign[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'mc-demo-1',
      name: '墨镜旺季-SP 关键词',
      channel: '站内广告',
      sku: 'BR-SUN-2001',
      budgetBrl: 1200,
      status: '投放中',
      creativeType: 'banner',
      bannerUrl:
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=960&h=320&fit=crop&q=80',
      videoUrl: '',
      updatedAt: d,
    },
    {
      id: 'mc-demo-2',
      name: '新品开箱-短视频投放',
      channel: '社媒',
      sku: 'BR-BAG-8801',
      budgetBrl: 800,
      status: '筹划',
      creativeType: 'video',
      bannerUrl: '',
      videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      updatedAt: d,
    },
  ]
}

export const marketingCampaignStore = createLocalListStore<MarketingCampaign>(KEY, seed)
