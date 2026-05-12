/** 产品主数据（字段习惯对齐常见跨境 ERP 商品 / Listing 主档） */
export type ProductMaster = {
  id: string
  sku: string
  /** 刊登侧 SKU */
  msku: string
  brand: string
  nameZh: string
  namePt: string
  category: string
  fnsku: string
  /** 商品主图 URL（列表缩略图 / 详情首图） */
  mainImageUrl: string
  /** 可售库存快照 */
  sellableQty: number
  grossMarginPct: number
  status: '启用' | '停用'
  saleStatus: '在售' | '停售' | '清仓'
  updatedAt: string
}

export type OrderPaymentStatus = '未付款' | '已付款' | '部分退款' | '已退款'

export type OrderLogisticsStatus =
  | '未发货'
  | '已发货'
  | '运输中'
  | '已签收'
  | '异常'

/** 订单主数据（多平台订单列表常见列 + 下钻详情用） */
export type OrderMaster = {
  id: string
  /** 系统订单号 */
  erpOrderNo: string
  platformOrderId: string
  platform: string
  shopName: string
  msku: string
  orderTime: string
  /** 平台要求发货截止时间 */
  shipDeadline: string
  buyerName: string
  buyerEmailMasked: string
  countryCode: string
  currency: string
  amountBrl: number
  /** 预估订单利润（演示用固定算法或手填种子） */
  estimatedProfitBrl: number
  orderStatus: '待付款' | '待发货' | '已发货' | '已完成' | '已取消' | '异常'
  refundStatus: '无' | '退款中' | '已退款'
  paymentStatus: OrderPaymentStatus
  logisticsStatus: OrderLogisticsStatus
  shipChannel: string
  trackingNo: string
  updatedAt: string
}

/** 库存主数据 */
export type InventoryMaster = {
  id: string
  sku: string
  warehouseName: string
  qty: number
  reservedQty: number
  isVirtual: boolean
  updatedAt: string
}

/** 产品开发资料库条目 */
export type DevLibraryItem = {
  id: string
  code: string
  linkedSku: string
  titleZh: string
  titlePt: string
  sourceLang: '中文源稿' | '英文源稿' | '葡语源稿'
  status: '草稿' | '已定稿' | '已刊登'
  remark: string
  updatedAt: string
}

/** 采购单 */
export type ProcurementOrder = {
  id: string
  poNo: string
  supplierName: string
  sku: string
  qty: number
  unitCostBrl: number
  status: '草稿' | '待审批' | '已下单' | '在途' | '已完成' | '已取消'
  expectedArrivalDate: string
  updatedAt: string
}
