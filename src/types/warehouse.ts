/** 多仓库 / 仓位主数据 */
export type WarehouseLocation = {
  id: string
  code: string
  name: string
  kind: '逻辑仓' | '物理仓'
  city: string
  zoneCount: number
  binCount: number
  status: '启用' | '停用'
  updatedAt: string
}

/** 库存盘点单 */
export type StocktakeDoc = {
  id: string
  docNo: string
  mode: '周期盘点' | '动态盘点' | '全盘'
  warehouseCode: string
  status: '草稿' | '进行中' | '已完成'
  diffSkuCount: number
  updatedAt: string
}

/** 入库单 */
export type InboundOrder = {
  id: string
  inboundNo: string
  bizType: '采购入库' | '调拨入库' | '退货入库'
  warehouseCode: string
  relatedNo: string
  sku: string
  qty: number
  status: '待收货' | '已上架' | '已关闭'
  updatedAt: string
}

/** 出库单 */
export type OutboundOrder = {
  id: string
  outboundNo: string
  bizType: '销售出库' | '调拨出库'
  warehouseCode: string
  relatedNo: string
  sku: string
  qty: number
  status: '待拣货' | '已发运' | '已关闭'
  updatedAt: string
}

/** 库存调拨单 */
export type TransferOrder = {
  id: string
  transferNo: string
  fromWarehouse: string
  toWarehouse: string
  sku: string
  qty: number
  status: '草稿' | '在途' | '已完成'
  updatedAt: string
}
