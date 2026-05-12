<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { warehouseLocationStore } from '@/stores/warehouse/warehouseLocationStore'

const route = useRoute()
const router = useRouter()
const { getById } = warehouseLocationStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const zones = computed(() => {
  const r = row.value
  if (!r) return []
  const n = Math.min(r.zoneCount, 6)
  const labels = ['收货暂存', '拣货主通道', '退货处理', '高值品', '跨境待发', '耗材']
  return Array.from({ length: n || 1 }, (_, i) => ({
    code: `${r.code}-Z${String(i + 1).padStart(2, '0')}`,
    name: labels[i % labels.length],
    bins: Math.max(1, Math.floor(r.binCount / Math.max(n, 1))),
  }))
})

const sampleBins = computed(() => {
  const r = row.value
  if (!r) return []
  const z = zones.value[0]
  if (!z) return []
  return [
    { bin: `${z.code}-A-01`, sku: 'BR-OCP-5001', qty: 120 },
    { bin: `${z.code}-A-02`, sku: 'BR-SUN-2001', qty: 44 },
    { bin: `${z.code}-B-01`, sku: '—', qty: 0 },
  ]
})

function goBack() {
  router.push('/warehouse/locations')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.name || '—' }} · 库区 / 库位下钻</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="仓库概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="编码">{{ row.code }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ row.kind }}</el-descriptions-item>
        <el-descriptions-item label="城市">{{ row.city }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="库区数">{{ row.zoneCount }}</el-descriptions-item>
        <el-descriptions-item label="库位数">{{ row.binCount }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="库区结构（示意）">
            <el-table :data="zones" stripe>
              <el-table-column prop="code" label="库区编码" min-width="120" />
              <el-table-column prop="name" label="用途" min-width="140" />
              <el-table-column prop="bins" label="估算库位数" width="120" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="样例库位库存">
            <el-text type="info" size="small">与 WMS 对接后可展示实时占用；当前为演示数据。</el-text>
            <el-table :data="sampleBins" stripe class="inner-table">
              <el-table-column prop="bin" label="库位" min-width="140" />
              <el-table-column prop="sku" label="SKU" min-width="120" />
              <el-table-column prop="qty" label="数量" width="88" />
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
  margin: 16px 0 20px;
}

.dc-card {
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}

.inner-table {
  margin-top: 12px;
}
</style>
