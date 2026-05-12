<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderMasterStore } from '@/stores/dataCenter/orderMasterStore'

const route = useRoute()
const router = useRouter()
const { getById } = orderMasterStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function fmtMoney(n: number) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

const lineItems = computed(() => {
  const r = row.value
  if (!r) return []
  const sub = Math.max(0, r.amountBrl * 0.88)
  const ship = Math.max(0, r.amountBrl * 0.08)
  const tax = Math.max(0, r.amountBrl - sub - ship)
  return [
    {
      msku: r.msku,
      title: '主商品（示意）',
      qty: 1,
      salePrice: sub,
      currency: r.currency,
    },
    {
      msku: 'SHIP',
      title: '买家支付运费分摊',
      qty: 1,
      salePrice: ship,
      currency: r.currency,
    },
    {
      msku: 'TAX',
      title: '税费 / 其他（示意）',
      qty: 1,
      salePrice: tax,
      currency: r.currency,
    },
  ]
})

const feeRows = computed(() => {
  const r = row.value
  if (!r) return []
  const referral = r.amountBrl * 0.12
  const fbaOrLocal = r.amountBrl * 0.06
  const ads = r.amountBrl * 0.04
  const purchase = r.amountBrl * 0.42
  const head = r.amountBrl * 0.05
  return [
    { item: '平台佣金 / 类目费（示意）', amount: -referral },
    { item: '配送/FBA 或本地履约费', amount: -fbaOrLocal },
    { item: '广告分摊', amount: -ads },
    { item: '采购成本', amount: -purchase },
    { item: '头程分摊', amount: -head },
    { item: '预估订单利润', amount: r.estimatedProfitBrl },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.orderTime, title: '买家下单', desc: `平台：${r.platform} · 店铺：${r.shopName}` },
    { time: r.orderTime, title: `付款：${r.paymentStatus}`, desc: '支付网关 / 平台结算（示意）' },
    { time: r.updatedAt, title: `订单状态：${r.orderStatus}`, desc: `退款：${r.refundStatus}` },
    { time: r.updatedAt, title: `物流：${r.logisticsStatus}`, desc: `${r.shipChannel} · ${r.trackingNo}` },
  ]
})

function goBack() {
  router.push('/data-center/order-master')
}
</script>

<template>
  <div class="erp-detail">
    <template v-if="!row">
      <div class="erp-detail-hero">
        <el-page-header @back="goBack">
          <template #content>
            <span class="erp-detail-title">订单详情</span>
          </template>
        </el-page-header>
      </div>
      <el-empty description="未找到该订单">
        <el-button type="primary" @click="goBack">返回列表</el-button>
      </el-empty>
    </template>

    <template v-else>
      <div class="erp-detail-hero">
        <el-page-header @back="goBack">
          <template #content>
            <div class="erp-detail-hero__top">
              <span class="erp-detail-title">{{ row.erpOrderNo }}</span>
              <el-tag type="info" size="small" effect="plain">{{ row.platform }}</el-tag>
              <el-tag type="primary" size="small" effect="light">{{ row.orderStatus }}</el-tag>
            </div>
            <p class="erp-detail-meta">
              平台单号 {{ row.platformOrderId }} · 店铺 {{ row.shopName }} · MSKU {{ row.msku }}
            </p>
          </template>
        </el-page-header>
      </div>

      <el-card shadow="never" class="erp-panel" style="margin-bottom: 14px">
        <template #header>
          <span style="font-weight: 700">订单概况</span>
          <span class="erp-muted" style="margin-left: 10px">下钻字段与常见 ERP 订单详情页一致（演示）</span>
        </template>
        <el-descriptions :column="3" border size="small">
          <el-descriptions-item label="系统订单号">{{ row.erpOrderNo }}</el-descriptions-item>
          <el-descriptions-item label="平台订单号" :span="2">{{ row.platformOrderId }}</el-descriptions-item>
          <el-descriptions-item label="店铺">{{ row.shopName }}</el-descriptions-item>
          <el-descriptions-item label="MSKU">{{ row.msku }}</el-descriptions-item>
          <el-descriptions-item label="国家">{{ row.countryCode }}</el-descriptions-item>
          <el-descriptions-item label="下单时间">{{ row.orderTime }}</el-descriptions-item>
          <el-descriptions-item label="发货时限" :span="2">{{ row.shipDeadline || '—' }}</el-descriptions-item>
          <el-descriptions-item label="买家">{{ row.buyerName }}</el-descriptions-item>
          <el-descriptions-item label="邮箱(掩码)" :span="2">{{ row.buyerEmailMasked }}</el-descriptions-item>
          <el-descriptions-item label="订单金额">{{ fmtMoney(row.amountBrl) }}</el-descriptions-item>
          <el-descriptions-item label="预估利润">{{ fmtMoney(row.estimatedProfitBrl) }}</el-descriptions-item>
          <el-descriptions-item label="币种">{{ row.currency }}</el-descriptions-item>
          <el-descriptions-item label="订单状态">{{ row.orderStatus }}</el-descriptions-item>
          <el-descriptions-item label="退款状态">{{ row.refundStatus }}</el-descriptions-item>
          <el-descriptions-item label="付款状态">{{ row.paymentStatus }}</el-descriptions-item>
          <el-descriptions-item label="物流状态">{{ row.logisticsStatus }}</el-descriptions-item>
          <el-descriptions-item label="配送方式">{{ row.shipChannel }}</el-descriptions-item>
          <el-descriptions-item label="运单号">{{ row.trackingNo }}</el-descriptions-item>
          <el-descriptions-item label="最近更新" :span="3">{{ row.updatedAt }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card shadow="never" class="erp-panel">
        <el-tabs class="erp-detail-tabs">
          <el-tab-pane label="商品信息">
            <el-table :data="lineItems" stripe class="erp-table">
              <el-table-column prop="msku" label="MSKU" width="140" />
              <el-table-column prop="title" label="商品名称" min-width="160" />
              <el-table-column prop="qty" label="数量" width="72" align="center" />
              <el-table-column prop="salePrice" label="销售金额" width="120" align="right">
                <template #default="{ row: l }">{{ fmtMoney(l.salePrice) }}</template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="费用与利润">
            <el-table :data="feeRows" stripe class="erp-table">
              <el-table-column prop="item" label="费用项" min-width="220" />
              <el-table-column prop="amount" label="金额 (BRL)" width="140" align="right">
                <template #default="{ row: f }">{{ fmtMoney(f.amount) }}</template>
              </el-table-column>
            </el-table>
            <p class="erp-muted" style="margin-top: 10px">
              金额为示意拆分，接入后可按订单维度拉取平台费、广告、采购与头程实际发生额。
            </p>
          </el-tab-pane>
          <el-tab-pane label="配送与轨迹">
            <el-descriptions :column="1" border size="small" style="max-width: 520px; margin-bottom: 16px">
              <el-descriptions-item label="配送方式">{{ row.shipChannel }}</el-descriptions-item>
              <el-descriptions-item label="运单号">{{ row.trackingNo }}</el-descriptions-item>
            </el-descriptions>
            <el-timeline>
              <el-timeline-item v-for="(t, idx) in timeline" :key="idx" :timestamp="t.time" placement="top">
                <p style="margin: 0 0 4px; font-weight: 600">{{ t.title }}</p>
                <p style="margin: 0; color: #64748b; font-size: 13px">{{ t.desc }}</p>
              </el-timeline-item>
            </el-timeline>
          </el-tab-pane>
          <el-tab-pane label="操作日志">
            <el-empty description="接入审计日志后展示创建、改价、截单等事件" :image-size="72" />
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.erp-panel {
  border-radius: 16px;
}
</style>
