/** 平台同步订单（订单管理与同步） */
export type OrderSyncRecord = {
  id: string
  platform: string
  platformOrderId: string
  buyerName: string
  amountBrl: number
  orderStatus: '待付款' | '待发货' | '已发货' | '已完成' | '已取消'
  lastSyncAt: string
  updatedAt: string
}

/** 订单处理流程任务 */
export type OrderWorkflowTask = {
  id: string
  platformOrderId: string
  platform: string
  stage: '待审单' | '风控中' | '待拣货' | '待打单' | '已发运' | '异常件'
  assignee: string
  priority: '普通' | '加急'
  remark: string
  updatedAt: string
}
