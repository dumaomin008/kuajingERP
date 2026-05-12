<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { rmaStore } from '@/stores/service/rmaStore'

const route = useRoute()
const router = useRouter()
const { getById } = rmaStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const inspection = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { step: '买家发起', ok: true, note: `原因：${r.reason}` },
    { step: '仓库收货验货', ok: r.status === '已收货' || r.status === '已退款', note: '外观 / 配件 / SN 校验（示意）' },
    { step: '财务退款', ok: r.status === '已退款', note: `计划退款：${r.refundAmountBrl.toFixed(2)} BRL` },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '单据更新', desc: `状态：${r.status}` },
    { time: r.updatedAt, title: '订单关联', desc: `平台订单：${r.relatedOrderId}` },
    { time: r.updatedAt, title: 'SKU', desc: r.sku },
  ]
})

function goBack() {
  router.push('/service/rma')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.rmaNo || '—' }} · 退货退款详情</span>
        </template>
      </el-page-header>
    </div>

    <el-empty v-if="!row" description="未找到该记录" class="svc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="单据概要" :column="2" border class="svc-desc">
        <el-descriptions-item label="RMA 单号">{{ row.rmaNo }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="关联订单">{{ row.relatedOrderId }}</el-descriptions-item>
        <el-descriptions-item label="SKU">{{ row.sku }}</el-descriptions-item>
        <el-descriptions-item label="退款额(BRL)">{{ row.refundAmountBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="退货原因" :span="2">{{ row.reason }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="验货节点（下钻）">
            <el-table :data="inspection" stripe>
              <el-table-column prop="step" label="环节" min-width="140" />
              <el-table-column label="完成" width="88">
                <template #default="{ row: s }">
                  <el-tag :type="s.ok ? 'success' : 'info'" size="small">{{ s.ok ? '是' : '否' }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="note" label="说明" min-width="220" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="退款 / 流程轨迹">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in timeline"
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

.svc-empty {
  margin-top: 48px;
}

.svc-desc {
  margin: 16px 0 20px;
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
