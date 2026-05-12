<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { stocktakeStore } from '@/stores/warehouse/stocktakeStore'

const route = useRoute()
const router = useRouter()
const { getById } = stocktakeStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const lines = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { sku: 'BR-OCP-5001', book: 420, counted: 418, diff: -2 },
    { sku: 'BR-SUN-2001', book: 120, counted: 121, diff: 1 },
    { sku: 'BR-LNS-CR39', book: 60, counted: 60, diff: 0 },
  ].slice(0, Math.max(1, r.diffSkuCount))
})

const tasks = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '盘点任务创建', desc: `仓库 ${r.warehouseCode} · ${r.mode}` },
    { time: r.updatedAt, title: `状态：${r.status}`, desc: '与 RF 枪 / WMS 回传（示意）' },
    { time: r.updatedAt, title: '差异复核', desc: `当前记录差异 SKU ${r.diffSkuCount} 个` },
  ]
})

function goBack() {
  router.push('/warehouse/stocktake')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.docNo || '—' }} · 盘点明细下钻</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="盘点单概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="单号">{{ row.docNo }}</el-descriptions-item>
        <el-descriptions-item label="模式">{{ row.mode }}</el-descriptions-item>
        <el-descriptions-item label="仓库">{{ row.warehouseCode }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="差异 SKU 数">{{ row.diffSkuCount }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="SKU 行（账面 vs 实盘）">
            <el-table :data="lines" stripe>
              <el-table-column prop="sku" label="SKU" min-width="120" />
              <el-table-column prop="book" label="账面" width="88" />
              <el-table-column prop="counted" label="实盘" width="88" />
              <el-table-column prop="diff" label="差异" width="88">
                <template #default="{ row: l }">
                  <el-tag :type="l.diff === 0 ? 'success' : 'warning'" size="small">
                    {{ l.diff > 0 ? `+${l.diff}` : l.diff }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="任务节点">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in tasks"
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
