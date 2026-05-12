<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

type Phase = {
  title: string
  subtitle: string
  accent: string
  routes: { path: string; label: string }[]
}

/** 信息架构参考领星跨境 ERP：工作台、多平台订单、商品刊登、广告、进销存与仓配、业财与报表、客服、运营工具 */
const phases: Phase[] = [
  {
    title: '多平台销售',
    subtitle: '订单聚合 · 同步 · 审单发货',
    accent: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)',
    routes: [
      { path: '/data-center/order-master', label: '订单主数据' },
      { path: '/orders/sync', label: '订单同步' },
      { path: '/orders/workflow', label: '审单与发货' },
    ],
  },
  {
    title: '商品与刊登',
    subtitle: '主数据 · 素材 · 刊登队列',
    accent: 'linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)',
    routes: [
      { path: '/data-center/product-master', label: '商品 / Listing' },
      { path: '/listing/asset-prep', label: '素材与文案' },
      { path: '/listing/publish-queue', label: '刊登发布' },
    ],
  },
  {
    title: '广告与运营工具',
    subtitle: '投放 · 利润 · 补货 · 预警',
    accent: 'linear-gradient(135deg, #fce7f3 0%, #fdf2f8 100%)',
    routes: [
      { path: '/listing/marketing', label: '广告投放' },
      { path: '/operations/profit-board', label: '利润看板' },
      { path: '/operations/replenishment', label: '智能补货' },
      { path: '/operations/alert-center', label: '运营预警' },
      { path: '/operations/ad-automation', label: '广告规则' },
    ],
  },
  {
    title: '采购与供应链',
    subtitle: '寻源 · 打样 · 采购单',
    accent: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)',
    routes: [
      { path: '/product-procurement/supplier-pipeline', label: '供应商' },
      { path: '/product-procurement/dev-library', label: '开发打样' },
      { path: '/product-procurement/procurement', label: '采购订单' },
    ],
  },
  {
    title: '头程与海外仓',
    subtitle: '发运 · 报关清关 · 库内作业',
    accent: 'linear-gradient(135deg, #e0e7ff 0%, #eef2ff 100%)',
    routes: [
      { path: '/first-mile/shipment-plans', label: '头程计划' },
      { path: '/first-mile/customs-legs', label: '报关/清关' },
      { path: '/data-center/inventory-master', label: '库存主数据' },
      { path: '/warehouse/locations', label: '仓库库位' },
      { path: '/warehouse/inbound', label: '入库' },
      { path: '/warehouse/outbound', label: '出库' },
      { path: '/warehouse/transfer', label: '调拨' },
      { path: '/warehouse/stocktake', label: '盘点' },
    ],
  },
  {
    title: '尾程物流',
    subtitle: '承运商 · 打单 · 轨迹',
    accent: 'linear-gradient(135deg, #cffafe 0%, #ecfeff 100%)',
    routes: [
      { path: '/logistics/carriers', label: '物流商' },
      { path: '/logistics/shipping-quote', label: '运费比价' },
      { path: '/logistics/online-shipping', label: '打单面单' },
      { path: '/logistics/tracking', label: '轨迹监控' },
    ],
  },
  {
    title: '财务与数据',
    subtitle: '业财一体 · 看板与报表',
    accent: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 100%)',
    routes: [
      { path: '/finance/cost', label: '成本利润' },
      { path: '/finance/revenue', label: '收入费用' },
      { path: '/finance/ap', label: '应付' },
      { path: '/finance/cash-flow', label: '资金流水' },
      { path: '/bi/dashboard', label: '经营看板' },
      { path: '/bi/standard-reports', label: '标准报表' },
      { path: '/bi/custom', label: '自定义 BI' },
    ],
  },
  {
    title: '客服与选品合规',
    subtitle: '售后口碑 · 市场与准入',
    accent: 'linear-gradient(135deg, #fee2e2 0%, #fef2f2 100%)',
    routes: [
      { path: '/service/tickets', label: '工单' },
      { path: '/service/email', label: '邮件' },
      { path: '/service/rma', label: '退货退款' },
      { path: '/service/review-outreach', label: '评论运营' },
      { path: '/research/market-insights', label: '市场调研' },
      { path: '/research/product-definition', label: '产品定义' },
      { path: '/research/compliance-brazil', label: '巴西合规' },
    ],
  },
  {
    title: '系统',
    subtitle: '权限 · 接口 · 基础配置',
    accent: 'linear-gradient(135deg, #f1f5f9 0%, #f8fafc 100%)',
    routes: [
      { path: '/system/users', label: '用户权限' },
      { path: '/system/api-center', label: 'API 中心' },
      { path: '/system/basic-config', label: '基础配置' },
    ],
  },
]

function go(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="hub">
    <header class="hub-hero">
      <div class="hero-copy">
        <h1 class="hero-title">巴西跨境 · 运营工作台</h1>
        <p class="hero-desc">
          侧栏与模块划分参考「领星跨境 ERP」常用结构：多平台订单、商品刊登、广告、进销存与仓配、业财报表、客服与预警。
          下方按业务域聚合入口，与左侧菜单一致，便于从总览跳转到具体操作页。
        </p>
      </div>
      <div class="hero-illus" aria-hidden="true">
        <span class="blob blob-a" />
        <span class="blob blob-b" />
        <span class="illus-face">🦉</span>
      </div>
    </header>

    <section class="phase-grid">
      <article v-for="phase in phases" :key="phase.title" class="phase-card" :style="{ background: phase.accent }">
        <h2 class="phase-title">{{ phase.title }}</h2>
        <p class="phase-sub">{{ phase.subtitle }}</p>
        <div class="phase-links">
          <el-button
            v-for="r in phase.routes"
            :key="r.path"
            class="link-btn"
            round
            @click="go(r.path)"
          >
            {{ r.label }}
          </el-button>
        </div>
      </article>
    </section>

    <el-card shadow="never" class="foot-note">
      <el-text size="small" type="info">
        「运营工具」中利润看板、补货建议、预警与广告规则已提供列表、增删改与详情下钻（本地演示数据）；算法与规则引擎对接后可替换数据源。系统与集成见侧栏「系统与权限」。
      </el-text>
    </el-card>
  </div>
</template>

<style scoped>
.hub {
  max-width: 1120px;
  margin: 0 auto;
  padding-bottom: 32px;
}

.hub-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px;
  margin-bottom: 24px;
  border-radius: 20px;
  background: linear-gradient(125deg, #ffffff 0%, #f8fafc 45%, #eff6ff 100%);
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow: 0 18px 50px rgba(15, 39, 68, 0.08);
}

.hero-copy {
  flex: 1;
  min-width: 0;
}

.hero-title {
  margin: 0 0 10px;
  font-size: 24px;
  font-weight: 800;
  color: var(--erp-headline);
  letter-spacing: -0.02em;
}

.hero-desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: #475569;
}

.hero-illus {
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(0.5px);
}

.blob-a {
  inset: 8px;
  background: radial-gradient(circle at 30% 30%, #7dd3fc, #38bdf8);
  opacity: 0.35;
}

.blob-b {
  inset: 24px;
  background: radial-gradient(circle at 70% 70%, #c4b5fd, #a78bfa);
  opacity: 0.3;
}

.illus-face {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 52px;
  filter: drop-shadow(0 6px 12px rgba(15, 39, 68, 0.12));
}

.phase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.phase-card {
  padding: 20px 20px 18px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.65);
  box-shadow: 0 8px 28px rgba(15, 39, 68, 0.06);
}

.phase-title {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

.phase-sub {
  margin: 0 0 14px;
  font-size: 13px;
  color: #64748b;
}

.phase-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.link-btn {
  border: 1px solid rgba(15, 39, 68, 0.08) !important;
  background: rgba(255, 255, 255, 0.85) !important;
  color: var(--erp-headline) !important;
  font-weight: 500;
}

.link-btn:hover {
  border-color: #38bdf8 !important;
  color: #0369a1 !important;
}

.foot-note {
  margin-top: 24px;
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}
</style>
