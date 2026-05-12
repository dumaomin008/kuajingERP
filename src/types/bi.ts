/** 标准报表（固定模板） */
export type BiStandardReport = {
  id: string
  code: string
  name: string
  category: '销售' | '库存' | '利润' | '采购'
  schedule: '手动' | '每日' | '每周'
  owner: string
  status: '启用' | '停用'
  primaryMetric: string
  updatedAt: string
}

/** 自定义报表配置 */
export type BiCustomReport = {
  id: string
  name: string
  dimensions: string
  metrics: string
  chartType: '表格' | '折线图' | '柱图' | '饼图'
  visibility: '私有' | '部门' | '全公司'
  owner: string
  updatedAt: string
}

/** 数据看板 */
export type BiDashboard = {
  id: string
  name: string
  description: string
  refreshSeconds: number
  owner: string
  widgetSummary: string
  status: '草稿' | '已发布'
  updatedAt: string
}
