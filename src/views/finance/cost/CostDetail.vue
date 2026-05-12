<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { costStore } from '@/stores/finance/costStore'

const route = useRoute()
const router = useRouter()
const { getById } = costStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const allocLines = computed(() => {
  const r = row.value
  if (!r) return []
  const main = r.amountBrl * 0.85
  const overhead = r.amountBrl - main
  return [
    { line: 1, target: r.allocOrderRef || '—', ratio: '85%', amount: main, note: '主分摊（示意）' },
    { line: 2, target: '期间公共池', ratio: '15%', amount: overhead, note: '公共费用池' },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '成本捕获', desc: `来源 ${r.sourceRef}` },
    { time: r.updatedAt, title: `类别：${r.category}`, desc: r.remark || '—' },
    { time: r.updatedAt, title: `状态：${r.status}`, desc: '财务核对后可锁定' },
  ]
})

function goBack() {
  router.push('/finance/cost')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.costCode || '—' }} · 成本明细</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="主信息" :column="2" border class="erp-panel">
        <el-descriptions-item label="成本单号">{{ row.costCode }}</el-descriptions-item>
        <el-descriptions-item label="类别">{{ row.category }}</el-descriptions-item>
        <el-descriptions-item label="来源单号">{{ row.sourceRef }}</el-descriptions-item>
        <el-descriptions-item label="金额(BRL)">{{ row.amountBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="分摊订单">{{ row.allocOrderRef }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ row.remark || '—' }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="分摊明细（下钻）">
            <el-table :data="allocLines" stripe>
              <el-table-column prop="line" label="行" width="60" />
              <el-table-column prop="target" label="归集对象" min-width="140" />
              <el-table-column prop="ratio" label="比例" width="80" />
              <el-table-column prop="amount" label="金额(BRL)" width="120">
                <template #default="{ row: l }">{{ l.amount.toFixed(2) }}</template>
              </el-table-column>
              <el-table-column prop="note" label="说明" min-width="160" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="核对轨迹">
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
