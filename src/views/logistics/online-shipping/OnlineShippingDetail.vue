<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { onlineShippingStore } from '@/stores/logistics/onlineShippingStore'

const route = useRoute()
const router = useRouter()
const { getById } = onlineShippingStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const declareRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { hs: '8517.62', desc: '智能手机配件（示意）', qty: 2, valueUsd: 45 },
    { hs: '3926.90', desc: '塑料包装材', qty: 1, valueUsd: 3.5 },
  ]
})

const labelEvents = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '批次创建', desc: `关联订单 ${r.platformOrderRef}` },
    { time: r.updatedAt, title: `状态：${r.shipStatus}`, desc: r.trackingNo ? `运单 ${r.trackingNo}` : '待承运商回写运单' },
  ]
})

function goBack() {
  router.push('/logistics/online-shipping')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.labelBatchNo || '—' }} · 线上发货详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="面单与订单" :column="2" border class="erp-panel">
        <el-descriptions-item label="承运商">{{ row.carrierName }}</el-descriptions-item>
        <el-descriptions-item label="平台订单">{{ row.platformOrderRef }}</el-descriptions-item>
        <el-descriptions-item label="运单号">{{ row.trackingNo || '—' }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.shipStatus }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="申报明细（下钻）">
            <el-table :data="declareRows" stripe>
              <el-table-column prop="hs" label="HS 编码" width="120" />
              <el-table-column prop="desc" label="品名（英）" min-width="160" />
              <el-table-column prop="qty" label="件数" width="72" />
              <el-table-column prop="valueUsd" label="申报(USD)" width="110" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="打单 / 回传节点">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in labelEvents"
                :key="idx"
                :timestamp="t.time"
                placement="top"
              >
                <p class="tl-title">{{ t.title }}</p>
                <p class="tl-desc">{{ t.desc }}</p>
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

.dc-empty {
  margin-top: 48px;
}

.dc-desc {
  margin: 16px 0 20px;
}

.dc-card {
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
</style>
