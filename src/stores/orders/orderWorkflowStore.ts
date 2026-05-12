import type { OrderWorkflowTask } from '@/types/orders'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-orders-workflow'

function seed(): OrderWorkflowTask[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'ow-demo-1',
      platformOrderId: 'AMZ-114-99201',
      platform: 'Amazon',
      stage: '待拣货',
      assignee: '张敏',
      priority: '加急',
      remark: '含电池，走特货渠道',
      updatedAt: d,
    },
    {
      id: 'ow-demo-2',
      platformOrderId: 'SHP-221-8831',
      platform: 'Shopify',
      stage: '待审单',
      assignee: '李华',
      priority: '普通',
      remark: '',
      updatedAt: d,
    },
  ]
}

export const orderWorkflowStore = createLocalListStore<OrderWorkflowTask>(KEY, seed)
