export type CarrierIntegration = '已对接' | '调试中' | '未接入'

export type LogisticsCarrier = {
  id: string
  name: string
  code: string
  integrationStatus: CarrierIntegration
  serviceTypes: string
  apiEndpointHint: string
  updatedAt: string
}

export type ShippingQuoteStatus = '草稿' | '已采用' | '已过期'

export type ShippingQuote = {
  id: string
  quoteNo: string
  fromWarehouse: string
  destCountry: string
  weightKg: number
  winnerCarrier: string
  totalBrl: number
  etaDays: number
  status: ShippingQuoteStatus
  updatedAt: string
}

export type OnlineShipStatus = '待打单' | '已打单' | '已揽收' | '异常'

export type OnlineShipment = {
  id: string
  labelBatchNo: string
  carrierName: string
  platformOrderRef: string
  trackingNo: string
  shipStatus: OnlineShipStatus
  updatedAt: string
}

export type TrackingRisk = '正常' | '延误风险' | '异常'

export type TrackingRecord = {
  id: string
  trackingNo: string
  carrierName: string
  destSummary: string
  lastEvent: string
  riskFlag: TrackingRisk
  updatedAt: string
}
