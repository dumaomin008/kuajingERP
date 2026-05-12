<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { inventoryMasterStore } from '@/stores/dataCenter/inventoryMasterStore'

const route = useRoute()
const router = useRouter()
const { getById, list } = inventoryMasterStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

/** 同 SKU 其他仓快照（下钻） */
const siblingBySku = computed(() => {
  const r = row.value
  if (!r) return []
  return list.value.filter((x) => x.sku === r.sku)
})

/** 库存流水示意 */
const ledgerRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { doc: 'SO-778821', type: '出库锁定', delta: -10, after: r.qty, time: r.updatedAt },
    { doc: 'PO-00912', type: '采购入库', delta: 200, after: r.qty + 10, time: r.updatedAt },
    { doc: 'TR-SP-RJ', type: '调拨入', delta: 50, after: r.qty - 190, time: r.updatedAt },
  ]
})

function goBack() {
  router.push('/data-center/inventory-master')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.sku || '—' }} · 库存主数据详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="当前仓" :column="2" border class="erp-panel">
        <el-descriptions-item label="SKU">{{ row.sku }}</el-descriptions-item>
        <el-descriptions-item label="仓库">{{ row.warehouseName }}</el-descriptions-item>
        <el-descriptions-item label="在库数量">{{ row.qty }}</el-descriptions-item>
        <el-descriptions-item label="预留数量">{{ row.reservedQty }}</el-descriptions-item>
        <el-descriptions-item label="可用">
          {{ row.qty - row.reservedQty }}
        </el-descriptions-item>
        <el-descriptions-item label="虚拟仓">
          <el-tag :type="row.isVirtual ? 'warning' : 'success'" size="small">
            {{ row.isVirtual ? '是' : '否' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="同 SKU 多仓视图">
            <el-table :data="siblingBySku" stripe>
              <el-table-column prop="warehouseName" label="仓库" min-width="160" />
              <el-table-column prop="qty" label="在库" width="88" />
              <el-table-column prop="reservedQty" label="预留" width="88" />
              <el-table-column prop="isVirtual" label="虚拟" width="88">
                <template #default="{ row: s }">{{ s.isVirtual ? '是' : '否' }}</template>
              </el-table-column>
            </el-table>
            <el-text size="small" type="info" class="tab-hint">下钻：查看同一 SKU 在其他子仓的分布。</el-text>
          </el-tab-pane>
          <el-tab-pane label="库存流水（示意）">
            <el-table :data="ledgerRows" stripe>
              <el-table-column prop="doc" label="单据" min-width="120" />
              <el-table-column prop="type" label="类型" width="120" />
              <el-table-column prop="delta" label="变动" width="88" />
              <el-table-column prop="after" label="结存参考" width="100" />
              <el-table-column prop="time" label="时间" width="170" />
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

.tab-hint {
  display: block;
  margin-top: 10px;
}
</style>
