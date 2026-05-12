<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { inboundStore } from '@/stores/warehouse/inboundStore'

const route = useRoute()
const router = useRouter()
const { getById } = inboundStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const receiveLines = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { line: 1, sku: r.sku, expect: r.qty, received: r.status === '待收货' ? 0 : r.qty, uom: 'EA' },
    { line: 2, sku: 'BR-LNS-CR39', expect: 10, received: r.status === '待收货' ? 0 : 10, uom: 'EA' },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: 'ASN / 入库单创建', desc: `${r.bizType} · ${r.relatedNo}` },
    { time: r.updatedAt, title: '收货扫描', desc: `目标仓 ${r.warehouseCode}` },
    { time: r.updatedAt, title: `状态：${r.status}`, desc: r.status === '已上架' ? '已分配库位并完成上架' : '等待收货或质检（示意）' },
  ]
})

function goBack() {
  router.push('/warehouse/inbound')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.inboundNo || '—' }} · 入库下钻</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="入库概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="入库单号">{{ row.inboundNo }}</el-descriptions-item>
        <el-descriptions-item label="业务类型">{{ row.bizType }}</el-descriptions-item>
        <el-descriptions-item label="仓库">{{ row.warehouseCode }}</el-descriptions-item>
        <el-descriptions-item label="关联单号">{{ row.relatedNo }}</el-descriptions-item>
        <el-descriptions-item label="主 SKU">{{ row.sku }}</el-descriptions-item>
        <el-descriptions-item label="主数量">{{ row.qty }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="收货行">
            <el-table :data="receiveLines" stripe>
              <el-table-column prop="line" label="行" width="56" />
              <el-table-column prop="sku" label="SKU" min-width="120" />
              <el-table-column prop="expect" label="预期" width="80" />
              <el-table-column prop="received" label="实收" width="80" />
              <el-table-column prop="uom" label="单位" width="72" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="流程节点">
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
