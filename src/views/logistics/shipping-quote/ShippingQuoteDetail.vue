<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { shippingQuoteStore } from '@/stores/logistics/shippingQuoteStore'

const route = useRoute()
const router = useRouter()
const { getById } = shippingQuoteStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const compareRows = computed(() => {
  const r = row.value
  if (!r) return []
  const base = r.totalBrl
  return [
    { carrier: r.winnerCarrier, amount: base, days: r.etaDays, tag: '已选' },
    { carrier: 'Correios / PAC', amount: base * 0.92, days: r.etaDays + 2, tag: '备选' },
    { carrier: 'FedEx International', amount: base * 1.18, days: Math.max(2, r.etaDays - 1), tag: '备选' },
  ]
})

const decisionLog = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '比价完成', desc: `计费重 ${r.weightKg} kg · ${r.fromWarehouse} → ${r.destCountry}` },
    { time: r.updatedAt, title: `决策：${r.status}`, desc: `优选 ${r.winnerCarrier} · R$ ${r.totalBrl.toFixed(2)}` },
  ]
})

function goBack() {
  router.push('/logistics/shipping-quote')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.quoteNo || '—' }} · 运费方案详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="方案摘要" :column="2" border class="erp-panel">
        <el-descriptions-item label="始发仓">{{ row.fromWarehouse }}</el-descriptions-item>
        <el-descriptions-item label="目的国">{{ row.destCountry }}</el-descriptions-item>
        <el-descriptions-item label="计费重(kg)">{{ row.weightKg.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="时效(天)">{{ row.etaDays }}</el-descriptions-item>
        <el-descriptions-item label="优选承运商">{{ row.winnerCarrier }}</el-descriptions-item>
        <el-descriptions-item label="金额(BRL)">{{ row.totalBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="承运商比价（下钻）">
            <el-table :data="compareRows" stripe>
              <el-table-column prop="carrier" label="承运商" min-width="160" />
              <el-table-column prop="amount" label="报价(BRL)" width="120">
                <template #default="{ row: c }">{{ c.amount.toFixed(2) }}</template>
              </el-table-column>
              <el-table-column prop="days" label="时效(天)" width="100" />
              <el-table-column prop="tag" label="备注" width="100">
                <template #default="{ row: c }">
                  <el-tag :type="c.tag === '已选' ? 'success' : 'info'" size="small">{{ c.tag }}</el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="决策记录">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in decisionLog"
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
