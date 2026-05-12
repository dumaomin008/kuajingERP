<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { procurementStore } from '@/stores/productProcurement/procurementStore'

const route = useRoute()
const router = useRouter()
const { getById } = procurementStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const lineRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { lineNo: 1, sku: r.sku, name: '主采物料', qty: r.qty, unit: r.unitCostBrl, amount: r.qty * r.unitCostBrl },
    { lineNo: 2, sku: `${r.sku}-PKG`, name: '包装/辅料（示意）', qty: r.qty, unit: 0.35, amount: r.qty * 0.35 },
  ]
})

const approvalRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { step: '创建', actor: '采购员 A', time: r.updatedAt, result: '已提交' },
    { step: '部门审批', actor: '采购主管', time: r.updatedAt, result: r.status === '草稿' ? '待处理' : '已通过' },
    { step: '财务复核', actor: '财务', time: r.updatedAt, result: ['已下单', '在途', '已完成'].includes(r.status) ? '已通过' : '—' },
  ]
})

const logisticsRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, node: '供应商备货', detail: r.supplierName },
    { time: r.updatedAt, node: `物流状态：${r.status}`, detail: r.status === '在途' ? '海运提单 BR-XXXX（示意）' : '—' },
    { time: r.expectedArrivalDate, node: '预计入库', detail: `目标日期 ${r.expectedArrivalDate}` },
  ]
})

function goBack() {
  router.push('/product-procurement/procurement')
}

function lineTotal() {
  const r = row.value
  if (!r) return '0.00'
  const lines = lineRows.value
  const sum = lines.reduce((acc, l) => acc + l.amount, 0)
  return sum.toFixed(2)
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.poNo || '—' }} · 采购单详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="单头信息" :column="2" border class="erp-panel">
        <el-descriptions-item label="采购单号">{{ row.poNo }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="供应商">{{ row.supplierName }}</el-descriptions-item>
        <el-descriptions-item label="主 SKU">{{ row.sku }}</el-descriptions-item>
        <el-descriptions-item label="数量">{{ row.qty }}</el-descriptions-item>
        <el-descriptions-item label="单价(BRL)">{{ row.unitCostBrl.toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="预计到货">{{ row.expectedArrivalDate }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="行项目（下钻）">
            <el-table :data="lineRows" stripe>
              <el-table-column prop="lineNo" label="行" width="56" />
              <el-table-column prop="sku" label="SKU" min-width="120" />
              <el-table-column prop="name" label="说明" min-width="140" />
              <el-table-column prop="qty" label="数量" width="80" />
              <el-table-column prop="unit" label="单价" width="100">
                <template #default="{ row: l }">{{ l.unit.toFixed(2) }}</template>
              </el-table-column>
              <el-table-column prop="amount" label="金额" width="110">
                <template #default="{ row: l }">{{ l.amount.toFixed(2) }}</template>
              </el-table-column>
            </el-table>
            <div class="sum-row">合计（示意含辅料）：<strong>{{ lineTotal() }}</strong> BRL</div>
          </el-tab-pane>
          <el-tab-pane label="审批流">
            <el-table :data="approvalRows" stripe>
              <el-table-column prop="step" label="环节" width="120" />
              <el-table-column prop="actor" label="处理人" width="120" />
              <el-table-column prop="time" label="时间" width="170" />
              <el-table-column prop="result" label="结果" min-width="100" />
            </el-table>
            <el-text size="small" type="info" class="tab-hint">示意数据，接入审批引擎后可展示真实节点与意见。</el-text>
          </el-tab-pane>
          <el-tab-pane label="物流 / 入库节点">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in logisticsRows"
                :key="idx"
                :timestamp="t.time"
                placement="top"
              >
                <p class="tl-title">{{ t.node }}</p>
                <p class="tl-desc">{{ t.detail }}</p>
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
  display: block;
  margin-top: 10px;
}

.sum-row {
  margin-top: 12px;
  text-align: right;
  font-size: 14px;
  color: var(--el-text-color-regular);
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
