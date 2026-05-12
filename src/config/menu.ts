import type { RouteRecordRaw } from 'vue-router'

export type MenuChild = {
  title: string
  path: string
  /** 功能说明，用于占位页展示 */
  description: string
}

export type MenuGroup = {
  id: string
  title: string
  icon: string
  children: MenuChild[]
}

function dataCenterModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/data-center/product-master') {
    return [
      {
        path: base,
        name: 'data-center-product-master',
        component: () => import('@/views/data-center/product/ProductMasterList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'data-center-product-master-detail',
        component: () => import('@/views/data-center/product/ProductMasterDetail.vue'),
        meta: {
          title: '产品主数据详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/data-center/order-master') {
    return [
      {
        path: base,
        name: 'data-center-order-master',
        component: () => import('@/views/data-center/order/OrderMasterList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'data-center-order-master-detail',
        component: () => import('@/views/data-center/order/OrderMasterDetail.vue'),
        meta: {
          title: '订单主数据详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/data-center/inventory-master') {
    return [
      {
        path: base,
        name: 'data-center-inventory-master',
        component: () => import('@/views/data-center/inventory/InventoryMasterList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'data-center-inventory-master-detail',
        component: () => import('@/views/data-center/inventory/InventoryMasterDetail.vue'),
        meta: {
          title: '库存主数据详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function productProcurementModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/product-procurement/dev-library') {
    return [
      {
        path: base,
        name: 'product-procurement-dev-library',
        component: () => import('@/views/product-procurement/dev-library/DevLibraryList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'product-procurement-dev-library-detail',
        component: () => import('@/views/product-procurement/dev-library/DevLibraryDetail.vue'),
        meta: {
          title: '开发资料详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/product-procurement/procurement') {
    return [
      {
        path: base,
        name: 'product-procurement-order',
        component: () => import('@/views/product-procurement/procurement/ProcurementList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'product-procurement-order-detail',
        component: () => import('@/views/product-procurement/procurement/ProcurementDetail.vue'),
        meta: {
          title: '采购单详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/product-procurement/supplier-pipeline') {
    return [
      {
        path: base,
        name: 'product-procurement-supplier-pipeline',
        component: () => import('@/views/product-procurement/supplier/SupplierPipelineList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'product-procurement-supplier-pipeline-detail',
        component: () => import('@/views/product-procurement/supplier/SupplierPipelineDetail.vue'),
        meta: {
          title: '供应商开发详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function ordersModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/orders/sync') {
    return [
      {
        path: base,
        name: 'orders-sync',
        component: () => import('@/views/orders/OrderSyncList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'orders-sync-detail',
        component: () => import('@/views/orders/OrderSyncDetail.vue'),
        meta: {
          title: '订单同步详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/orders/workflow') {
    return [
      {
        path: base,
        name: 'orders-workflow',
        component: () => import('@/views/orders/OrderWorkflowList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'orders-workflow-detail',
        component: () => import('@/views/orders/OrderWorkflowDetail.vue'),
        meta: {
          title: '订单处理详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function warehouseModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/warehouse/locations') {
    return [
      {
        path: base,
        name: 'warehouse-locations',
        component: () => import('@/views/warehouse/locations/WarehouseLocationList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'warehouse-locations-detail',
        component: () => import('@/views/warehouse/locations/WarehouseLocationDetail.vue'),
        meta: {
          title: '仓库 / 仓位详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/warehouse/stocktake') {
    return [
      {
        path: base,
        name: 'warehouse-stocktake',
        component: () => import('@/views/warehouse/stocktake/StocktakeList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'warehouse-stocktake-detail',
        component: () => import('@/views/warehouse/stocktake/StocktakeDetail.vue'),
        meta: {
          title: '盘点单详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/warehouse/inbound') {
    return [
      {
        path: base,
        name: 'warehouse-inbound',
        component: () => import('@/views/warehouse/inbound/InboundList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'warehouse-inbound-detail',
        component: () => import('@/views/warehouse/inbound/InboundDetail.vue'),
        meta: {
          title: '入库单详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/warehouse/outbound') {
    return [
      {
        path: base,
        name: 'warehouse-outbound',
        component: () => import('@/views/warehouse/outbound/OutboundList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'warehouse-outbound-detail',
        component: () => import('@/views/warehouse/outbound/OutboundDetail.vue'),
        meta: {
          title: '出库单详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/warehouse/transfer') {
    return [
      {
        path: base,
        name: 'warehouse-transfer',
        component: () => import('@/views/warehouse/transfer/TransferList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'warehouse-transfer-detail',
        component: () => import('@/views/warehouse/transfer/TransferDetail.vue'),
        meta: {
          title: '调拨单详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function logisticsModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/logistics/carriers') {
    return [
      {
        path: base,
        name: 'logistics-carriers',
        component: () => import('@/views/logistics/carriers/CarrierList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'logistics-carriers-detail',
        component: () => import('@/views/logistics/carriers/CarrierDetail.vue'),
        meta: {
          title: '物流商对接详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/logistics/shipping-quote') {
    return [
      {
        path: base,
        name: 'logistics-shipping-quote',
        component: () => import('@/views/logistics/shipping-quote/ShippingQuoteList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'logistics-shipping-quote-detail',
        component: () => import('@/views/logistics/shipping-quote/ShippingQuoteDetail.vue'),
        meta: {
          title: '运费方案详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/logistics/online-shipping') {
    return [
      {
        path: base,
        name: 'logistics-online-shipping',
        component: () => import('@/views/logistics/online-shipping/OnlineShippingList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'logistics-online-shipping-detail',
        component: () => import('@/views/logistics/online-shipping/OnlineShippingDetail.vue'),
        meta: {
          title: '线上发货详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/logistics/tracking') {
    return [
      {
        path: base,
        name: 'logistics-tracking',
        component: () => import('@/views/logistics/tracking/TrackingList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'logistics-tracking-detail',
        component: () => import('@/views/logistics/tracking/TrackingDetail.vue'),
        meta: {
          title: '轨迹追踪详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function financeModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/finance/revenue') {
    return [
      {
        path: base,
        name: 'finance-revenue',
        component: () => import('@/views/finance/revenue/RevenueList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'finance-revenue-detail',
        component: () => import('@/views/finance/revenue/RevenueDetail.vue'),
        meta: {
          title: '营收明细',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/finance/cost') {
    return [
      {
        path: base,
        name: 'finance-cost',
        component: () => import('@/views/finance/cost/CostList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'finance-cost-detail',
        component: () => import('@/views/finance/cost/CostDetail.vue'),
        meta: {
          title: '成本明细',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/finance/ap') {
    return [
      {
        path: base,
        name: 'finance-ap',
        component: () => import('@/views/finance/ap/ApPayableList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'finance-ap-detail',
        component: () => import('@/views/finance/ap/ApPayableDetail.vue'),
        meta: {
          title: '应付账款详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/finance/cash-flow') {
    return [
      {
        path: base,
        name: 'finance-cash-flow',
        component: () => import('@/views/finance/cash-flow/CashFlowList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'finance-cash-flow-detail',
        component: () => import('@/views/finance/cash-flow/CashFlowDetail.vue'),
        meta: {
          title: '资金流水详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function serviceModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/service/tickets') {
    return [
      {
        path: base,
        name: 'service-tickets',
        component: () => import('@/views/service/tickets/TicketList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'service-tickets-detail',
        component: () => import('@/views/service/tickets/TicketDetail.vue'),
        meta: {
          title: '工单详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/service/email') {
    return [
      {
        path: base,
        name: 'service-email',
        component: () => import('@/views/service/email/EmailList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'service-email-detail',
        component: () => import('@/views/service/email/EmailDetail.vue'),
        meta: {
          title: '邮件详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/service/rma') {
    return [
      {
        path: base,
        name: 'service-rma',
        component: () => import('@/views/service/rma/RmaList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'service-rma-detail',
        component: () => import('@/views/service/rma/RmaDetail.vue'),
        meta: {
          title: '退货退款详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/service/review-outreach') {
    return [
      {
        path: base,
        name: 'service-review-outreach',
        component: () => import('@/views/service/review-outreach/ReviewOutreachList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'service-review-outreach-detail',
        component: () => import('@/views/service/review-outreach/ReviewOutreachDetail.vue'),
        meta: {
          title: '差评处理详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function biModuleRoutes(g: MenuGroup, c: MenuChild): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/bi/standard-reports') {
    return [
      {
        path: base,
        name: 'bi-standard-reports',
        component: () => import('@/views/bi/standard-reports/StandardReportList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'bi-standard-reports-detail',
        component: () => import('@/views/bi/standard-reports/StandardReportDetail.vue'),
        meta: {
          title: '标准报表详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/bi/custom') {
    return [
      {
        path: base,
        name: 'bi-custom',
        component: () => import('@/views/bi/custom/CustomReportList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'bi-custom-detail',
        component: () => import('@/views/bi/custom/CustomReportDetail.vue'),
        meta: {
          title: '自定义报表详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/bi/dashboard') {
    return [
      {
        path: base,
        name: 'bi-dashboard',
        component: () => import('@/views/bi/dashboard/DashboardList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'bi-dashboard-detail',
        component: () => import('@/views/bi/dashboard/DashboardDetail.vue'),
        meta: {
          title: '数据看板详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function operationsModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/operations/profit-board') {
    return [
      {
        path: base,
        name: 'operations-profit-board',
        component: () => import('@/views/operations/profit/ProfitBoardList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'operations-profit-board-detail',
        component: () => import('@/views/operations/profit/ProfitBoardDetail.vue'),
        meta: {
          title: '利润快照详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/operations/replenishment') {
    return [
      {
        path: base,
        name: 'operations-replenishment',
        component: () => import('@/views/operations/replenishment/ReplenishmentList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'operations-replenishment-detail',
        component: () => import('@/views/operations/replenishment/ReplenishmentDetail.vue'),
        meta: {
          title: '补货建议详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/operations/alert-center') {
    return [
      {
        path: base,
        name: 'operations-alert-center',
        component: () => import('@/views/operations/alerts/AlertCenterList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'operations-alert-center-detail',
        component: () => import('@/views/operations/alerts/AlertCenterDetail.vue'),
        meta: {
          title: '预警详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/operations/ad-automation') {
    return [
      {
        path: base,
        name: 'operations-ad-automation',
        component: () => import('@/views/operations/ad/AdAutomationList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'operations-ad-automation-detail',
        component: () => import('@/views/operations/ad/AdAutomationDetail.vue'),
        meta: {
          title: '广告规则详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function systemModuleRoutes(
  g: MenuGroup,
  c: MenuChild,
): RouteRecordRaw[] | null {
  const base = c.path.replace(/^\//, '')
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/system/users') {
    return [
      {
        path: base,
        name: 'system-users',
        component: () => import('@/views/system/users/UserList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'system-users-detail',
        component: () => import('@/views/system/users/UserDetail.vue'),
        meta: {
          title: '用户详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/system/api-center') {
    return [
      {
        path: base,
        name: 'system-api-center',
        component: () => import('@/views/system/api-center/ApiCenterList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'system-api-center-detail',
        component: () => import('@/views/system/api-center/ApiCenterDetail.vue'),
        meta: {
          title: 'API 连接详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  if (c.path === '/system/basic-config') {
    return [
      {
        path: base,
        name: 'system-basic-config',
        component: () => import('@/views/system/basic-config/BasicConfigList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'system-basic-config-detail',
        component: () => import('@/views/system/basic-config/BasicConfigDetail.vue'),
        meta: {
          title: '基础配置详情',
          ...common,
          activeMenu: c.path,
        },
      },
    ]
  }

  return null
}

function workflowHubRoutes(g: MenuGroup, c: MenuChild): RouteRecordRaw[] | null {
  if (c.path !== '/workflow/hub') return null
  const common = { parentTitle: g.title, description: c.description }
  return [
    {
      path: 'workflow/hub',
      name: 'workflow-hub',
      component: () => import('@/views/workflow/WorkflowHub.vue'),
      meta: { title: c.title, ...common },
    },
  ]
}

function researchModuleRoutes(g: MenuGroup, c: MenuChild): RouteRecordRaw[] | null {
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/research/market-insights') {
    const base = 'research/market-insights'
    return [
      {
        path: base,
        name: 'research-market-insights',
        component: () => import('@/views/research/market/MarketInsightList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'research-market-insights-detail',
        component: () => import('@/views/research/market/MarketInsightDetail.vue'),
        meta: { title: '市场调研详情', ...common, activeMenu: c.path },
      },
    ]
  }

  if (c.path === '/research/product-definition') {
    const base = 'research/product-definition'
    return [
      {
        path: base,
        name: 'research-product-definition',
        component: () => import('@/views/research/product-definition/ProductDefinitionList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'research-product-definition-detail',
        component: () => import('@/views/research/product-definition/ProductDefinitionDetail.vue'),
        meta: { title: '产品定义详情', ...common, activeMenu: c.path },
      },
    ]
  }

  if (c.path === '/research/compliance-brazil') {
    const base = 'research/compliance-brazil'
    return [
      {
        path: base,
        name: 'research-compliance-brazil',
        component: () => import('@/views/research/compliance/ComplianceList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'research-compliance-brazil-detail',
        component: () => import('@/views/research/compliance/ComplianceDetail.vue'),
        meta: { title: '合规预判详情', ...common, activeMenu: c.path },
      },
    ]
  }

  return null
}

function listingModuleRoutes(g: MenuGroup, c: MenuChild): RouteRecordRaw[] | null {
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/listing/asset-prep') {
    const base = 'listing/asset-prep'
    return [
      {
        path: base,
        name: 'listing-asset-prep',
        component: () => import('@/views/sales/ListingPrepList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'listing-asset-prep-detail',
        component: () => import('@/views/sales/ListingPrepDetail.vue'),
        meta: { title: 'Listing 素材准备详情', ...common, activeMenu: c.path },
      },
    ]
  }

  if (c.path === '/listing/publish-queue') {
    const base = 'listing/publish-queue'
    return [
      {
        path: base,
        name: 'listing-publish-queue',
        component: () => import('@/views/listing/publish/PublishQueueList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'listing-publish-queue-detail',
        component: () => import('@/views/listing/publish/PublishQueueDetail.vue'),
        meta: { title: '上架发布详情', ...common, activeMenu: c.path },
      },
    ]
  }

  if (c.path === '/listing/marketing') {
    const base = 'listing/marketing'
    return [
      {
        path: base,
        name: 'listing-marketing',
        component: () => import('@/views/listing/marketing/MarketingList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'listing-marketing-detail',
        component: () => import('@/views/listing/marketing/MarketingDetail.vue'),
        meta: { title: '营销推广详情', ...common, activeMenu: c.path },
      },
    ]
  }

  return null
}

function firstMileModuleRoutes(g: MenuGroup, c: MenuChild): RouteRecordRaw[] | null {
  const common = { parentTitle: g.title, description: c.description }

  if (c.path === '/first-mile/shipment-plans') {
    const base = 'first-mile/shipment-plans'
    return [
      {
        path: base,
        name: 'first-mile-shipment-plans',
        component: () => import('@/views/first-mile/plans/FirstMilePlanList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'first-mile-shipment-plans-detail',
        component: () => import('@/views/first-mile/plans/FirstMilePlanDetail.vue'),
        meta: { title: '头程计划详情', ...common, activeMenu: c.path },
      },
    ]
  }

  if (c.path === '/first-mile/customs-legs') {
    const base = 'first-mile/customs-legs'
    return [
      {
        path: base,
        name: 'first-mile-customs-legs',
        component: () => import('@/views/logistics/first-mile/FirstMileCustomsList.vue'),
        meta: { title: c.title, ...common },
      },
      {
        path: `${base}/:id`,
        name: 'first-mile-customs-legs-detail',
        component: () => import('@/views/logistics/first-mile/FirstMileCustomsDetail.vue'),
        meta: { title: '报关/在途/清关详情', ...common, activeMenu: c.path },
      },
    ]
  }

  return null
}

/**
 * 侧栏按「领星式」跨境 ERP 信息架构组织：工作台 → 销售订单 → 商品刊登 → 广告
 * → 采购供应链 → 头程 → 海外仓与履约 → 尾程 → 财务 → 数据报表 → 客服 → 选品合规
 * → 运营工具（利润/补货/预警/广告规则，本地列表+下钻）→ 系统。路由 path 尽量不变，避免破坏书签与深链。
 */
export const menuGroups: MenuGroup[] = [
  {
    id: 'dashboard',
    title: '工作台',
    icon: 'Monitor',
    children: [
      {
        path: '/workflow/hub',
        title: '运营工作台',
        description:
          '对标领星「首页/工作台」：全链路快捷入口、待办聚合与关键指标跳转（与侧栏各模块一致）。',
      },
    ],
  },
  {
    id: 'sales',
    title: '多平台销售',
    icon: 'ShoppingCart',
    children: [
      {
        path: '/data-center/order-master',
        title: '订单列表（主数据）',
        description: '对标多平台订单聚合视图：全量字段、筛单与批量操作入口。',
      },
      {
        path: '/orders/sync',
        title: '订单同步与回传',
        description: '平台拉单、发货回传与异常单处理（对标订单同步能力）。',
      },
      {
        path: '/orders/workflow',
        title: '审单与发货作业',
        description: '风控审单、拆合单、分仓分物流、拣货复核与出库确认。',
      },
    ],
  },
  {
    id: 'product-listing',
    title: '商品与刊登',
    icon: 'Goods',
    children: [
      {
        path: '/data-center/product-master',
        title: '商品 / Listing 主数据',
        description: 'SKU、多语言 Listing、图片视频与变体维护（对标商品管理）。',
      },
      {
        path: '/listing/asset-prep',
        title: '刊登素材与文案准备',
        description: '拍摄计划、多语言卖点与定价备货策略（上架前工作台）。',
      },
      {
        path: '/listing/publish-queue',
        title: '刊登队列与发布',
        description: '多平台/独立站刊登任务、队列状态与失败重试。',
      },
    ],
  },
  {
    id: 'ads-marketing',
    title: '广告与营销',
    icon: 'Promotion',
    children: [
      {
        path: '/listing/marketing',
        title: '广告投放与活动',
        description: '对标广告模块：站内推广、预算、活动与效果跟踪（可扩展自动规则）。',
      },
    ],
  },
  {
    id: 'supply-procurement',
    title: '采购与供应链',
    icon: 'Box',
    children: [
      {
        path: '/product-procurement/supplier-pipeline',
        title: '供应商开发',
        description: '寻源、询价拿样、比价与供应商准入（对标采购寻源）。',
      },
      {
        path: '/product-procurement/dev-library',
        title: '产品开发与打样',
        description: '打样迭代、工艺与资料沉淀，衔接采购下单。',
      },
      {
        path: '/product-procurement/procurement',
        title: '采购订单',
        description: '采购单、交期、订金、跟单与质检（进销存上游）。',
      },
    ],
  },
  {
    id: 'first-mile',
    title: '头程物流',
    icon: 'Upload',
    children: [
      {
        path: '/first-mile/shipment-plans',
        title: '发货计划与装箱',
        description: '发货计划、贴标装箱、箱唛与体积重（头程发运前）。',
      },
      {
        path: '/first-mile/customs-legs',
        title: '报关 · 在途 · 清关',
        description: '出口报关、国际干线、目的国税费与清关直至入海外仓台账。',
      },
    ],
  },
  {
    id: 'warehouse-fulfill',
    title: '海外仓与库存作业',
    icon: 'OfficeBuilding',
    children: [
      {
        path: '/data-center/inventory-master',
        title: '库存主数据与库龄',
        description: '多仓/子仓、可用锁库、库龄视图（对标库存精细化）。',
      },
      {
        path: '/warehouse/locations',
        title: '仓库与库位',
        description: '逻辑仓、物理库位与分区策略。',
      },
      {
        path: '/warehouse/inbound',
        title: '入库单',
        description: '采购入库、调拨入、退货入仓。',
      },
      {
        path: '/warehouse/outbound',
        title: '出库单',
        description: '拣货、复核、装箱与出库确认。',
      },
      {
        path: '/warehouse/transfer',
        title: '库存调拨',
        description: '跨仓调拨与在途跟踪。',
      },
      {
        path: '/warehouse/stocktake',
        title: '库存盘点',
        description: '周期盘、动态盘与全盘差异处理。',
      },
    ],
  },
  {
    id: 'last-mile',
    title: '尾程与物流跟踪',
    icon: 'Van',
    children: [
      {
        path: '/logistics/carriers',
        title: '物流商与渠道',
        description: '尾程承运商账号、价卡与接口配置。',
      },
      {
        path: '/logistics/shipping-quote',
        title: '运费试算与比价',
        description: '多方案时效成本对比，辅助分单。',
      },
      {
        path: '/logistics/online-shipping',
        title: '打单与面单',
        description: '电子面单、批量打单与预申报。',
      },
      {
        path: '/logistics/tracking',
        title: '物流轨迹与异常',
        description: '轨迹抓取、停滞与签收异常预警。',
      },
    ],
  },
  {
    id: 'finance',
    title: '财务中心',
    icon: 'Money',
    children: [
      {
        path: '/finance/cost',
        title: '成本与利润核算',
        description: '对标业财一体：货品、头程、佣金、广告、尾程等归集与毛利分析。',
      },
      {
        path: '/finance/revenue',
        title: '收入与平台费用',
        description: '销售收入、平台扣费结构与订单级收入确认。',
      },
      {
        path: '/finance/ap',
        title: '应付账款',
        description: '供应商/物流商应付、付款计划与账期。',
      },
      {
        path: '/finance/cash-flow',
        title: '资金流水与对账',
        description: '收款、提现、网关流水与对账（对标资金管理）。',
      },
    ],
  },
  {
    id: 'bi',
    title: '数据与报表',
    icon: 'DataAnalysis',
    children: [
      {
        path: '/bi/dashboard',
        title: '经营看板',
        description: '销售、库存、利润等核心 KPI 一览（对标数据看板）。',
      },
      {
        path: '/bi/standard-reports',
        title: '标准报表',
        description: '利润、采购、库存、业绩等固定维度报表。',
      },
      {
        path: '/bi/custom',
        title: '自定义分析（BI）',
        description: '自助拖拽、多维度下钻（对标自定义报表）。',
      },
    ],
  },
  {
    id: 'customer-service',
    title: '客服与售后',
    icon: 'Service',
    children: [
      {
        path: '/service/tickets',
        title: '客服工单',
        description: '站内信/会话转工单、SLA 与多语言客服（对标客服中心）。',
      },
      {
        path: '/service/email',
        title: '邮件管理',
        description: '邮箱集成、模板与线程跟进。',
      },
      {
        path: '/service/rma',
        title: '退货退款（RMA）',
        description: '退货授权、退回入库、质检与退款闭环。',
      },
      {
        path: '/service/review-outreach',
        title: '评论与差评挽回',
        description: '邀评、差评联系与补救记录（对标评论运营）。',
      },
    ],
  },
  {
    id: 'research',
    title: '选品与市场合规',
    icon: 'Search',
    children: [
      {
        path: '/research/market-insights',
        title: '市场调研',
        description: '热销与竞品、关键词与机会类目（运营研究入口）。',
      },
      {
        path: '/research/product-definition',
        title: '产品定义',
        description: '规格、目标价、利润与差异化卖点立项。',
      },
      {
        path: '/research/compliance-brazil',
        title: '巴西合规与风险',
        description: '认证、税务与知识产权等准入与合规预判。',
      },
    ],
  },
  {
    id: 'operations-tools',
    title: '运营工具（对标领星）',
    icon: 'Odometer',
    children: [
      {
        path: '/operations/profit-board',
        title: '利润看板（日/订单）',
        description: '按店铺与日期维护利润快照；支持增删改查与下钻详情，可后续对接订单与财务明细。',
      },
      {
        path: '/operations/replenishment',
        title: '智能补货建议',
        description: 'SKU 维度补货建议（销量、在途、安全库存）；本地演示数据，可接补货模型与采购。',
      },
      {
        path: '/operations/alert-center',
        title: '运营预警中心',
        description: '库存、Listing、店铺等多类预警事件登记与状态跟踪；可接规则引擎与订阅推送。',
      },
      {
        path: '/operations/ad-automation',
        title: '广告规则自动化',
        description: '投放侧自动化规则配置（触发条件与动作）；演示数据，可接广告 API 与执行日志。',
      },
    ],
  },
  {
    id: 'system',
    title: '系统与权限',
    icon: 'Setting',
    children: [
      {
        path: '/system/users',
        title: '用户与数据权限',
        description: 'RBAC、店铺/仓库数据范围（对标按人授权）。',
      },
      {
        path: '/system/api-center',
        title: 'API 与集成中心',
        description: '平台、WMS、TMS、支付等连接与密钥管理。',
      },
      {
        path: '/system/basic-config',
        title: '基础主数据',
        description: '仓库、物流、币种税率、公司主体等基础配置。',
      },
    ],
  },
]

function routesFromMenu(): RouteRecordRaw[] {
  const children: RouteRecordRaw[] = []
  for (const g of menuGroups) {
    for (const c of g.children) {
      const wfh = workflowHubRoutes(g, c)
      if (wfh) {
        children.push(...wfh)
        continue
      }
      const rsr = researchModuleRoutes(g, c)
      if (rsr) {
        children.push(...rsr)
        continue
      }
      const lst = listingModuleRoutes(g, c)
      if (lst) {
        children.push(...lst)
        continue
      }
      const fmr = firstMileModuleRoutes(g, c)
      if (fmr) {
        children.push(...fmr)
        continue
      }
      const dc = dataCenterModuleRoutes(g, c)
      if (dc) {
        children.push(...dc)
        continue
      }
      const pp = productProcurementModuleRoutes(g, c)
      if (pp) {
        children.push(...pp)
        continue
      }
      const ord = ordersModuleRoutes(g, c)
      if (ord) {
        children.push(...ord)
        continue
      }
      const wh = warehouseModuleRoutes(g, c)
      if (wh) {
        children.push(...wh)
        continue
      }
      const logi = logisticsModuleRoutes(g, c)
      if (logi) {
        children.push(...logi)
        continue
      }
      const fin = financeModuleRoutes(g, c)
      if (fin) {
        children.push(...fin)
        continue
      }
      const sv = serviceModuleRoutes(g, c)
      if (sv) {
        children.push(...sv)
        continue
      }
      const bi = biModuleRoutes(g, c)
      if (bi) {
        children.push(...bi)
        continue
      }
      const opr = operationsModuleRoutes(g, c)
      if (opr) {
        children.push(...opr)
        continue
      }
      const sys = systemModuleRoutes(g, c)
      if (sys) {
        children.push(...sys)
        continue
      }
      children.push({
        path: c.path.replace(/^\//, ''),
        name: c.path.replace(/\//g, '-').replace(/^-/, ''),
        component: () => import('@/views/ModulePlaceholder.vue'),
        meta: {
          title: c.title,
          parentTitle: g.title,
          description: c.description,
        },
      })
    }
  }
  return children
}

/** 登录后 AdminLayout 下的业务子路由（由 router 组装顶层路由） */
export const layoutChildRoutes: RouteRecordRaw[] = routesFromMenu()
