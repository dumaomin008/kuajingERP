<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { standardReportStore } from '@/stores/bi/standardReportStore'

const route = useRoute()
const router = useRouter()
const { getById } = standardReportStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

/** 按类目生成的示意下钻行 */
const drillRows = computed(() => {
  const r = row.value
  if (!r) return []
  if (r.category === '销售') {
    return [
      { dim: 'Amazon', val: '128,400', share: '42%' },
      { dim: 'Mercado Livre', val: '96,200', share: '31%' },
      { dim: 'Shopee', val: '81,900', share: '27%' },
    ]
  }
  if (r.category === '库存') {
    return [
      { dim: 'SP 中心仓', val: '12,400 SKU·天', share: '38%' },
      { dim: 'RJ 区域仓', val: '9,100 SKU·天', share: '28%' },
      { dim: '在途', val: '11,200 SKU·天', share: '34%' },
    ]
  }
  if (r.category === '利润') {
    return [
      { dim: 'Electronics', val: 'BRL 42k', share: '45%' },
      { dim: 'Home', val: 'BRL 28k', share: '30%' },
      { dim: 'Other', val: 'BRL 23k', share: '25%' },
    ]
  }
  return [
    { dim: '供应商 A', val: '1.2M', share: '40%' },
    { dim: '供应商 B', val: '980k', share: '33%' },
    { dim: '供应商 C', val: '810k', share: '27%' },
  ]
})

const runHistory = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, status: '成功', rows: '12,842', note: '调度：' + r.schedule },
    { time: r.updatedAt, status: '成功', rows: '12,801', note: '手动刷新' },
    { time: r.updatedAt, status: '部分成功', rows: '11,990', note: 'Mercado 接口延迟' },
  ]
})

function goBack() {
  router.push('/bi/standard-reports')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.name || '—' }} · 标准报表详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="定义" :column="2" border class="erp-panel">
        <el-descriptions-item label="编码">{{ row.code }}</el-descriptions-item>
        <el-descriptions-item label="类目">{{ row.category }}</el-descriptions-item>
        <el-descriptions-item label="主指标">{{ row.primaryMetric }}</el-descriptions-item>
        <el-descriptions-item label="调度">{{ row.schedule }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ row.owner }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="维度下钻（示意）">
            <p class="tab-hint">按「{{ row.category }}」口径拆分的聚合结果，接入数仓后可替换为真实查询。</p>
            <el-table :data="drillRows" stripe>
              <el-table-column prop="dim" label="维度值" min-width="140" />
              <el-table-column prop="val" label="指标值" min-width="120" />
              <el-table-column prop="share" label="占比" width="88" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="运行历史">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in runHistory"
                :key="idx"
                :timestamp="t.time"
                placement="top"
              >
                <p class="tl-title">{{ t.status }} · {{ t.rows }} 行</p>
                <p class="tl-desc">{{ t.note }}</p>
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

.tab-hint {
  margin: 0 0 12px;
  color: var(--erp-muted);
  font-size: 13px;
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
