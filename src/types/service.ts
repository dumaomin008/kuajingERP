/** 客服工单 */
export type ServiceTicket = {
  id: string
  ticketNo: string
  channel: string
  subject: string
  customerName: string
  status: '待受理' | '处理中' | '待买家' | '已关闭'
  priority: '低' | '中' | '高'
  assignee: string
  relatedOrderId: string
  updatedAt: string
}

/** 邮件会话（列表行） */
export type ServiceEmailThread = {
  id: string
  threadNo: string
  fromAddr: string
  toAddr: string
  subject: string
  status: '未读' | '已读' | '已回复' | '已归档'
  folder: '收件箱' | '已发送' | '草稿'
  updatedAt: string
}

/** 退货退款单 */
export type RmaRecord = {
  id: string
  rmaNo: string
  relatedOrderId: string
  sku: string
  reason: string
  status: '待审核' | '待退货' | '已收货' | '已退款' | '已拒绝'
  refundAmountBrl: number
  updatedAt: string
}
