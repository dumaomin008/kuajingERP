import type { ServiceEmailThread } from '@/types/service'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-service-email-threads'

function seed(): ServiceEmailThread[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'em-demo-1',
      threadNo: 'EM-2026-501',
      fromAddr: 'buyer.br@example.com',
      toAddr: 'support@owl-erp.demo',
      subject: 'Re: Pedido atrasado — preciso do rastreio',
      status: '未读',
      folder: '收件箱',
      updatedAt: d,
    },
    {
      id: 'em-demo-2',
      threadNo: 'EM-2026-502',
      fromAddr: 'support@owl-erp.demo',
      toAddr: 'seller@partner.com',
      subject: '模板：巴西仓发货 SLA 提醒',
      status: '已回复',
      folder: '已发送',
      updatedAt: d,
    },
  ]
}

export const emailThreadStore = createLocalListStore<ServiceEmailThread>(KEY, seed)
