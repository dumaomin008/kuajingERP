/** 营收归集（示意） */
export type FinanceRevenue = {
  id: string
  orderRef: string
  platform: string
  grossBrl: number
  commissionBrl: number
  adsSpendBrl: number
  netProfitBrl: number
  periodMonth: string
  updatedAt: string
}

/** 成本归集 */
export type FinanceCost = {
  id: string
  costCode: string
  category: '运费' | '仓储' | '操作费' | '采购成本' | '其他'
  sourceRef: string
  amountBrl: number
  allocOrderRef: string
  status: '待核对' | '已归集' | '已锁定'
  remark: string
  updatedAt: string
}

/** 应付账款 */
export type FinancePayable = {
  id: string
  apNo: string
  vendorName: string
  billType: '采购货款' | '物流费用' | '服务费' | '其他'
  totalBrl: number
  paidBrl: number
  dueDate: string
  status: '待审批' | '待付款' | '部分付款' | '已结清' | '逾期'
  updatedAt: string
}

/** 资金流水 */
export type FinanceCashFlow = {
  id: string
  txnRef: string
  account: 'PingPong' | 'Payoneer' | '支付宝' | '本地银行'
  direction: '流入' | '流出'
  amountBrl: number
  counterparty: string
  summary: string
  txnAt: string
  updatedAt: string
}
