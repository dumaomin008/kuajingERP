<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { transferStore } from '@/stores/warehouse/transferStore'

const route = useRoute()
const router = useRouter()
const { getById } = transferStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const legs = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    {
      leg: '调出',
      warehouse: r.fromWarehouse,
      delta: -r.qty,
      doc: `${r.transferNo}-OUT`,
      done: r.status !== '草稿',
    },
    {
      leg: '在途',
      warehouse: '—',
      delta: 0,
      doc: `${r.transferNo}-ITS`,
      done: r.status === '在途' || r.status === '已完成',
    },
    {
      leg: '调入',
      warehouse: r.toWarehouse,
      delta: r.qty,
      doc: `${r.transferNo}-IN`,
      done: r.status === '已完成',
    },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '调拨单创建', desc: `${r.fromWarehouse} → ${r.toWarehouse}` },
    { time: r.updatedAt, title: '出库确认', desc: `SKU ${r.sku} 数量 ${r.qty}` },
    { time: r.updatedAt, title: `当前状态：${r.status}`, desc: '在途可视与到货上架（示意）' },
  ]
})

function goBack() {
  router.push('/warehouse/transfer')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.transferNo || '—' }} · 调拨下钻</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="调拨概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="调拨单号">{{ row.transferNo }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="调出仓">{{ row.fromWarehouse }}</el-descriptions-item>
        <el-descriptions-item label="调入仓">{{ row.toWarehouse }}</el-descriptions-item>
        <el-descriptions-item label="SKU">{{ row.sku }}</el-descriptions-item>
        <el-descriptions-item label="数量">{{ row.qty }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="两段式流水">
            <el-table :data="legs" stripe>
              <el-table-column prop="leg" label="环节" width="88" />
              <el-table-column prop="warehouse" label="仓库" width="100" />
              <el-table-column prop="delta" label="库存变动" width="100" />
              <el-table-column prop="doc" label="子单据" min-width="140" />
              <el-table-column label="完成" width="88">
                <template #default="{ row: l }">
                  <el-tag :type="l.done ? 'success' : 'info'" size="small">
                    {{ l.done ? '是' : '否' }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="在途节点">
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
