<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cashFlowStore } from '@/stores/finance/cashFlowStore'

const route = useRoute()
const router = useRouter()
const { getById } = cashFlowStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const reconcileRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { source: '银行/三方原始流水', refId: r.txnRef, amount: r.amountBrl, match: '已匹配' },
    { source: 'ERP 业务单据（示意）', refId: r.direction === '流入' ? 'SETTLE-BR-001' : 'PAY-PO-889', amount: r.amountBrl, match: '金额一致' },
    { source: '对账批次', refId: 'RECON-20260512', amount: r.amountBrl, match: '待复核' },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.txnAt, title: '交易入账', desc: `${r.account} · ${r.direction}` },
    { time: r.updatedAt, title: '摘要', desc: r.summary || '—' },
    { time: r.updatedAt, title: '对手方', desc: r.counterparty },
  ]
})

function goBack() {
  router.push('/finance/cash-flow')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.txnRef || '—' }} · 资金流水详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="流水主档" :column="2" border class="erp-panel">
        <el-descriptions-item label="流水号">{{ row.txnRef }}</el-descriptions-item>
        <el-descriptions-item label="账户">{{ row.account }}</el-descriptions-item>
        <el-descriptions-item label="方向">{{ row.direction }}</el-descriptions-item>
        <el-descriptions-item label="金额(BRL)">{{ row.amountBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="对手方">{{ row.counterparty }}</el-descriptions-item>
        <el-descriptions-item label="交易时间">{{ row.txnAt }}</el-descriptions-item>
        <el-descriptions-item label="摘要" :span="2">{{ row.summary || '—' }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="对账匹配（下钻）">
            <el-table :data="reconcileRows" stripe>
              <el-table-column prop="source" label="来源" min-width="160" />
              <el-table-column prop="refId" label="参考号" min-width="140" />
              <el-table-column prop="amount" label="金额(BRL)" width="120">
                <template #default="{ row: l }">{{ l.amount.toFixed(2) }}</template>
              </el-table-column>
              <el-table-column prop="match" label="匹配状态" width="100" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="时间线">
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
