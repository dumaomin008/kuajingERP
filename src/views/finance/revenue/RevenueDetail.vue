<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { revenueStore } from '@/stores/finance/revenueStore'

const route = useRoute()
const router = useRouter()
const { getById } = revenueStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const feeBreakdown = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { item: '平台流水', amount: r.grossBrl, note: '结算币种 BRL（示意）' },
    { item: '平台佣金', amount: -r.commissionBrl, note: '含 FBA / 类目费率示意' },
    { item: '广告花费', amount: -r.adsSpendBrl, note: '站内推广' },
    { item: '其他费用（示意）', amount: -(r.grossBrl - r.commissionBrl - r.adsSpendBrl - r.netProfitBrl), note: '仓储/操作等占位' },
    { item: '归集净利', amount: r.netProfitBrl, note: '与列表字段一致' },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '营收归集写入', desc: `账期 ${r.periodMonth}` },
    { time: r.updatedAt, title: '平台：' + r.platform, desc: `关联参考 ${r.orderRef}` },
    { time: r.updatedAt, title: '毛利复核（示意）', desc: '财务可在此锁定期间数据' },
  ]
})

function goBack() {
  router.push('/finance/revenue')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.orderRef || '—' }} · 营收明细</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="汇总" :column="2" border class="erp-panel">
        <el-descriptions-item label="订单/结算参考">{{ row.orderRef }}</el-descriptions-item>
        <el-descriptions-item label="平台">{{ row.platform }}</el-descriptions-item>
        <el-descriptions-item label="账期">{{ row.periodMonth }}</el-descriptions-item>
        <el-descriptions-item label="流水(BRL)">{{ row.grossBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="佣金">{{ row.commissionBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="广告">{{ row.adsSpendBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="净利(BRL)">{{ row.netProfitBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="费用拆解（下钻）">
            <el-table :data="feeBreakdown" stripe>
              <el-table-column prop="item" label="项目" min-width="140" />
              <el-table-column prop="amount" label="金额(BRL)" width="130">
                <template #default="{ row: l }">{{ l.amount.toFixed(2) }}</template>
              </el-table-column>
              <el-table-column prop="note" label="说明" min-width="200" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="处理节点">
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
