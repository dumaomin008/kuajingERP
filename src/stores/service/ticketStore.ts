import type { ServiceTicket } from '@/types/service'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-service-tickets'

function seed(): ServiceTicket[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'tk-demo-1',
      ticketNo: 'CS-2026-1001',
      channel: 'Amazon',
      subject: '物流显示已签收但买家未收到',
      customerName: 'Carlos Oliveira',
      status: '处理中',
      priority: '高',
      assignee: '张敏',
      relatedOrderId: 'AMZ-500-778821',
      updatedAt: d,
    },
    {
      id: 'tk-demo-2',
      ticketNo: 'CS-2026-1002',
      channel: 'Mercado Livre',
      subject: '商品与描述不符咨询',
      customerName: 'Ana Costa',
      status: '待受理',
      priority: '中',
      assignee: '—',
      relatedOrderId: 'ML-8829102',
      updatedAt: d,
    },
  ]
}

export const ticketStore = createLocalListStore<ServiceTicket>(KEY, seed)
