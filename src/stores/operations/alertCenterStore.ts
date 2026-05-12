import type { OperationAlert } from '@/types/operations'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-ops-alert-center'

function seed(): OperationAlert[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'al-demo-1',
      title: 'FNSKU 可售库存低于安全线',
      category: '库存',
      severity: '严重',
      shopName: 'BR-店铺-A',
      detail: 'MSKU X 在 POA1 可售 12，低于安全库存 40。',
      status: '待处理',
      assignee: '运营-小李',
      updatedAt: d,
    },
    {
      id: 'al-demo-2',
      title: 'Listing 主图被平台标记',
      category: 'Listing',
      severity: '注意',
      shopName: 'BR-店铺-B',
      detail: 'ASIN B0XXXX 主图需补充包装六面图。',
      status: '处理中',
      assignee: '设计组',
      updatedAt: d,
    },
  ]
}

export const alertCenterStore = createLocalListStore<OperationAlert>(KEY, seed)
