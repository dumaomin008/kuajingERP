<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { orderSyncStore } from '@/stores/orders/orderSyncStore'

const route = useRoute()
const router = useRouter()
const { getById, update } = orderSyncStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const lineItems = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { sku: 'BR-SUN-2001', name: '偏光墨镜 · 经典方框', qty: 1, lineTotal: r.amountBrl * 0.85 },
    { sku: 'FEE-SHIP', name: '运费/服务费', qty: 1, lineTotal: r.amountBrl * 0.15 },
  ]
})

const syncLog = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.lastSyncAt, action: '全量同步', detail: '平台订单状态、金额与收件人摘要' },
    { time: r.updatedAt, action: '本地更新', detail: 'ERP 数据中心或人工修正写入' },
  ]
})

function goBack() {
  router.push('/orders/sync')
}

function pullNow() {
  const r = row.value
  if (!r) return
  const t = new Date().toISOString().slice(0, 19).replace('T', ' ')
  update(r.id, { lastSyncAt: t })
  ElMessage.success('已模拟拉取同步（更新时间）')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.platformOrderId || '—' }} · 订单同步详情</span>
      </template>
      <template #extra>
        <el-button v-if="row" type="primary" plain size="small" @click="pullNow">模拟立即同步</el-button>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="orders-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="订单摘要" :column="2" border class="erp-panel">
        <el-descriptions-item label="平台订单号">{{ row.platformOrderId }}</el-descriptions-item>
        <el-descriptions-item label="平台">{{ row.platform }}</el-descriptions-item>
        <el-descriptions-item label="买家">{{ row.buyerName }}</el-descriptions-item>
        <el-descriptions-item label="金额(BRL)">{{ row.amountBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="订单状态">{{ row.orderStatus }}</el-descriptions-item>
        <el-descriptions-item label="最近同步">{{ row.lastSyncAt }}</el-descriptions-item>
        <el-descriptions-item label="更新时间" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="订单行（下钻）">
            <el-table :data="lineItems" stripe>
              <el-table-column prop="sku" label="SKU" min-width="120" />
              <el-table-column prop="name" label="商品" min-width="140" />
              <el-table-column prop="qty" label="数量" width="80" />
              <el-table-column prop="lineTotal" label="行金额" width="120">
                <template #default="{ row: l }">{{ l.lineTotal.toFixed(2) }}</template>
              </el-table-column>
            </el-table>
            <el-text size="small" type="info" class="tab-hint">示意行结构，接入平台 API 后替换为真实明细。</el-text>
          </el-tab-pane>
          <el-tab-pane label="同步日志">
            <el-timeline>
              <el-timeline-item
                v-for="(log, idx) in syncLog"
                :key="idx"
                :timestamp="log.time"
                placement="top"
              >
                <p class="tl-title">{{ log.action }}</p>
                <p class="tl-desc">{{ log.detail }}</p>
              </el-timeline-item>
            </el-timeline>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.detail-head {
  font-weight: 700;
  font-size: 16px;
}

.orders-empty {
  margin-top: 48px;
}

.orders-desc {
  margin: 16px 0 20px;
}

.orders-card {
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}

.tl-title {
  margin: 0 0 4px;
  font-weight: 600;
}

.tl-desc {
  margin: 0;
  color: var(--erp-muted);
  font-size: 13px;
}

.tab-hint {
  display: block;
  margin-top: 10px;
}
</style>
