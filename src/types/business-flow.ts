/** Listing 素材与多语言准备（上架前） */
export type ListingPrepTask = {
  id: string
  sku: string
  mediaStatus: '待拍摄' | '剪辑中' | '已定稿'
  langsReady: '中文' | '中+英' | '中+英+葡'
  priceDraftBrl: number
  stockPlanNote: string
  status: '进行中' | '可上架' | '阻塞'
  updatedAt: string
}

/** 报关、国际运输、目的国清关一条线台账 */
export type FirstMileCustomsLeg = {
  id: string
  batchNo: string
  planNo: string
  stage: '出口报关' | '国际在途' | '目的国清关' | '已入海外仓'
  forwarder: string
  invoiceNo: string
  dutyVatPaid: boolean
  remark: string
  status: '进行中' | '异常' | '已完成'
  updatedAt: string
}

/** 差评沟通与挽回 */
export type ReviewOutreachCase = {
  id: string
  platform: string
  orderId: string
  buyerMasked: string
  ratingStars: number
  reviewSnippet: string
  owner: string
  status: '待联系' | '沟通中' | '已解决' | '已放弃'
  updatedAt: string
}
