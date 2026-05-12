<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { dashboardStore } from '@/stores/bi/dashboardStore'

const route = useRoute()
const router = useRouter()
const { getById } = dashboardStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const kpis = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { key: 'gmv', title: '7 日 GMV', value: 'BRL 412k', delta: '+6.2%', good: true },
    { key: 'margin', title: '综合毛利率', value: '21.4%', delta: '-0.3%', good: false },
    { key: 'ship', title: '准时发货率', value: '97.1%', delta: '+0.8%', good: true },
    { key: 'stock', title: '缺货 SKU 数', value: '38', delta: '-4', good: true },
  ]
})

const activeKpi = ref('gmv')

const series = computed(() => {
  const r = row.value
  const label =
    activeKpi.value === 'gmv'
      ? 'GMV (千 BRL)'
      : activeKpi.value === 'margin'
        ? '毛利率 %'
        : activeKpi.value === 'ship'
          ? '准时发货 %'
          : '缺货 SKU'
  if (!r) return { label, rows: [] as { day: string; v: string }[] }
  return {
    label,
    rows: [
      { day: 'D-6', v: activeKpi.value === 'gmv' ? '58' : activeKpi.value === 'margin' ? '21.0' : '96.2' },
      { day: 'D-5', v: activeKpi.value === 'gmv' ? '61' : activeKpi.value === 'margin' ? '21.2' : '96.8' },
      { day: 'D-4', v: activeKpi.value === 'gmv' ? '55' : activeKpi.value === 'margin' ? '21.5' : '97.0' },
      { day: 'D-3', v: activeKpi.value === 'gmv' ? '63' : activeKpi.value === 'margin' ? '21.3' : '97.4' },
      { day: 'D-2', v: activeKpi.value === 'gmv' ? '59' : activeKpi.value === 'margin' ? '21.4' : '97.1' },
      { day: 'D-1', v: activeKpi.value === 'gmv' ? '62' : activeKpi.value === 'margin' ? '21.4' : '97.1' },
      { day: 'D-0', v: activeKpi.value === 'gmv' ? '64' : activeKpi.value === 'margin' ? '21.4' : '97.1' },
    ],
  }
})

const widgets = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { name: '销售趋势（7D）', type: '折线图', bind: '订单主数据 + 平台账单' },
    { name: '仓网热力', type: '地图占位', bind: 'WMS 库存快照' },
    { name: 'TOP SKU', type: '表格', bind: '销量排行' },
  ]
})

function goBack() {
  router.push('/bi/dashboard')
}

function selectKpi(key: string) {
  activeKpi.value = key
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.name || '—' }} · 数据看板</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="看板信息" :column="2" border class="erp-panel">
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="刷新间隔">{{ row.refreshSeconds }} 秒</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ row.owner }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="说明" :span="2">{{ row.description }}</el-descriptions-item>
        <el-descriptions-item label="组件概要" :span="2">{{ row.widgetSummary }}</el-descriptions-item>
      </el-descriptions>

      <div class="kpi-row">
        <button
          v-for="k in kpis"
          :key="k.key"
          type="button"
          class="kpi-card"
          :class="{ active: activeKpi === k.key }"
          @click="selectKpi(k.key)"
        >
          <p class="kpi-title">{{ k.title }}</p>
          <p class="kpi-value">{{ k.value }}</p>
          <p class="kpi-delta" :class="k.good ? 'up' : 'down'">{{ k.delta }}</p>
        </button>
      </div>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="指标下钻（时间序列）">
            <p class="tab-hint">
              点击上方 KPI 卡片切换序列；接入图表库后可替换为 ECharts 等组件。
            </p>
            <el-table :data="series.rows" stripe>
              <el-table-column prop="day" label="日期" width="100" />
              <el-table-column :label="series.label" prop="v" min-width="120" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="组件清单">
            <el-table :data="widgets" stripe>
              <el-table-column prop="name" label="组件" min-width="140" />
              <el-table-column prop="type" label="类型" width="100" />
              <el-table-column prop="bind" label="数据源（示意）" min-width="200" />
            </el-table>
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
  margin: 16px 0 16px;
}

.kpi-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.kpi-card {
  text-align: left;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--erp-border);
  background: var(--el-bg-color);
  cursor: pointer;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.kpi-card:hover {
  border-color: var(--el-color-primary-light-5);
}

.kpi-card.active {
  border-color: var(--el-color-primary);
  box-shadow: 0 0 0 1px var(--el-color-primary-light-7);
}

.kpi-title {
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--erp-muted);
}

.kpi-value {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 700;
}

.kpi-delta {
  margin: 0;
  font-size: 13px;
}

.kpi-delta.up {
  color: var(--el-color-success);
}

.kpi-delta.down {
  color: var(--el-color-warning);
}

.dc-card {
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}

.tab-hint {
  margin: 0 0 12px;
  color: var(--erp-muted);
  font-size: 13px;
}
</style>
