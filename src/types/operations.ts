/** 利润看板：按店铺 / 日的利润快照（演示数据，可接订单与财务明细） */
export type ProfitBoardSnapshot = {
  id: string
  shopName: string
  snapshotDate: string
  ordersCount: number
  revenueBrl: number
  costBrl: number
  adSpendBrl: number
  profitBrl: number
  marginPct: number
  remark: string
  updatedAt: string
}

/** 智能补货：SKU 维度建议（演示） */
export type ReplenishmentLine = {
  id: string
  sku: string
  channel: string
  avgDailySales7d: number
  daysOfCover: number
  safetyStock: number
  onHandQty: number
  inTransitQty: number
  suggestPoQty: number
  status: '待确认' | '已下单' | '已忽略'
  remark: string
  updatedAt: string
}

/** 运营预警：单条事件（演示） */
export type OperationAlert = {
  id: string
  title: string
  category: '库存' | 'Listing' | '店铺' | '资金' | '物流' | '其他'
  severity: '信息' | '注意' | '严重'
  shopName: string
  detail: string
  status: '待处理' | '处理中' | '已关闭'
  assignee: string
  updatedAt: string
}

/** 广告规则自动化（演示） */
export type AdAutomationRule = {
  id: string
  name: string
  platform: string
  scopeLabel: string
  triggerSummary: string
  actionSummary: string
  enabled: boolean
  priority: number
  updatedAt: string
}
