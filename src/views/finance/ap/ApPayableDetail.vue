<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apPayableStore } from '@/stores/finance/apPayableStore'

const route = useRoute()
const router = useRouter()
const { getById } = apPayableStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const unpaid = computed(() => {
  const r = row.value
  if (!r) return 0
  return Math.max(0, r.totalBrl - r.paidBrl)
})

const paymentPlan = computed(() => {
  const r = row.value
  if (!r) return []
  const u = Math.max(0, r.totalBrl - r.paidBrl)
  return [
    { phase: '首付款（示意）', amount: r.paidBrl, due: r.dueDate, status: r.paidBrl > 0 ? '已登记' : '未付' },
    { phase: '尾款', amount: u, due: r.dueDate, status: u < 0.01 ? '已结清' : '待付' },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '应付单创建', desc: r.apNo },
    { time: r.updatedAt, title: '供应商：' + r.vendorName, desc: r.billType },
    { time: r.updatedAt, title: '当前状态：' + r.status, desc: `到期 ${r.dueDate}` },
  ]
})

function goBack() {
  router.push('/finance/ap')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.apNo || '—' }} · 应付详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="应付汇总" :column="2" border class="erp-panel">
        <el-descriptions-item label="应付单号">{{ row.apNo }}</el-descriptions-item>
        <el-descriptions-item label="供应商">{{ row.vendorName }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ row.billType }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="应付(BRL)">{{ row.totalBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="已付">{{ row.paidBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="未付">{{ unpaid.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="到期日">{{ row.dueDate }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="付款计划（下钻）">
            <el-table :data="paymentPlan" stripe>
              <el-table-column prop="phase" label="阶段" min-width="140" />
              <el-table-column prop="amount" label="金额(BRL)" width="120">
                <template #default="{ row: l }">{{ l.amount.toFixed(2) }}</template>
              </el-table-column>
              <el-table-column prop="due" label="计划日" width="120" />
              <el-table-column prop="status" label="状态" width="100" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="流程节点">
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
