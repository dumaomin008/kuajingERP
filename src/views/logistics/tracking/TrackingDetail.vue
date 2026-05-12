<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { trackingStore } from '@/stores/logistics/trackingStore'

const route = useRoute()
const router = useRouter()
const { getById } = trackingStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const traceEvents = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, loc: 'Origin Hub', detail: '包裹已收寄' },
    { time: r.updatedAt, loc: 'Export Customs', detail: '出口报关完成（示意）' },
    { time: r.updatedAt, loc: 'GRU Sort', detail: r.lastEvent },
  ]
})

function goBack() {
  router.push('/logistics/tracking')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.trackingNo || '—' }} · 轨迹详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="运单概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="承运商">{{ row.carrierName }}</el-descriptions-item>
        <el-descriptions-item label="风险">
          <el-tag
            :type="row.riskFlag === '正常' ? 'success' : row.riskFlag === '延误风险' ? 'warning' : 'danger'"
            size="small"
          >
            {{ row.riskFlag }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="目的地" :span="2">{{ row.destSummary }}</el-descriptions-item>
        <el-descriptions-item label="最新节点" :span="2">{{ row.lastEvent }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="完整轨迹（下钻）">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in traceEvents"
                :key="idx"
                :timestamp="t.time"
                placement="top"
              >
                <p class="tl-title">{{ t.loc }}</p>
                <p class="tl-desc">{{ t.detail }}</p>
              </el-timeline-item>
            </el-timeline>
          </el-tab-pane>
          <el-tab-pane label="预警规则（示意）">
            <el-text type="info" size="small">
              当节点停滞超过 SLA 或承运商返回异常码时，自动将风险标记升级为「延误风险」或「异常」，并推送通知中心。
            </el-text>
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
