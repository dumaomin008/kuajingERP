<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { outboundStore } from '@/stores/warehouse/outboundStore'

const route = useRoute()
const router = useRouter()
const { getById } = outboundStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const pickTasks = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { wave: 'W-01', bin: 'SP-01-Z01-A-01', sku: r.sku, qty: r.qty, picker: 'RF-12', status: r.status },
    { wave: 'W-01', bin: 'SP-01-Z01-B-02', sku: 'BR-LNS-CR39', qty: 2, picker: 'RF-12', status: '已完成' },
  ]
})

const ship = computed(() => {
  const r = row.value
  if (!r) return null
  return {
    carrier: r.bizType === '销售出库' ? 'Correios / 合作尾程' : '内部调拨车辆',
    tracking: r.status === '已发运' ? 'BR123456789BR' : '—',
    box: 'BOX-SP-8891',
  }
})

function goBack() {
  router.push('/warehouse/outbound')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.outboundNo || '—' }} · 拣货 / 发运下钻</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="出库概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="出库单号">{{ row.outboundNo }}</el-descriptions-item>
        <el-descriptions-item label="业务类型">{{ row.bizType }}</el-descriptions-item>
        <el-descriptions-item label="仓库">{{ row.warehouseCode }}</el-descriptions-item>
        <el-descriptions-item label="关联单号">{{ row.relatedNo }}</el-descriptions-item>
        <el-descriptions-item label="主 SKU">{{ row.sku }}</el-descriptions-item>
        <el-descriptions-item label="主数量">{{ row.qty }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card v-if="ship" shadow="never" class="dc-card ship-card">
        <el-descriptions title="发运信息（示意）" :column="2" border size="small">
          <el-descriptions-item label="承运">{{ ship.carrier }}</el-descriptions-item>
          <el-descriptions-item label="运单号">{{ ship.tracking }}</el-descriptions-item>
          <el-descriptions-item label="箱唛" :span="2">{{ ship.box }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="拣货任务">
            <el-table :data="pickTasks" stripe>
              <el-table-column prop="wave" label="波次" width="80" />
              <el-table-column prop="bin" label="库位" min-width="140" />
              <el-table-column prop="sku" label="SKU" min-width="120" />
              <el-table-column prop="qty" label="数量" width="72" />
              <el-table-column prop="picker" label="设备/工位" width="100" />
              <el-table-column prop="status" label="状态" width="100" />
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

.ship-card {
  margin-bottom: 16px;
}
</style>
