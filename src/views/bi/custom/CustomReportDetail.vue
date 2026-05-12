<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { customReportStore } from '@/stores/bi/customReportStore'

const route = useRoute()
const router = useRouter()
const { getById } = customReportStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const previewRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { a: 'Electronics', b: 'Amazon', c: '1,024', d: 'BRL 182k', e: '22.1%' },
    { a: 'Electronics', b: 'ML', c: '883', d: 'BRL 156k', e: '21.4%' },
    { a: 'Home', b: 'Amazon', c: '412', d: 'BRL 48k', e: '18.0%' },
    { a: 'Home', b: 'Shopee', c: '501', d: 'BRL 39k', e: '15.2%' },
  ]
})

const previewColumns = computed(() => {
  const r = row.value
  if (!r) {
    return [
      { prop: 'a', label: '维度 A' },
      { prop: 'b', label: '维度 B' },
      { prop: 'c', label: '订单量' },
      { prop: 'd', label: '营收' },
      { prop: 'e', label: '毛利率' },
    ]
  }
  const dims = r.dimensions.split(/[,，]/).map((s) => s.trim()).filter(Boolean)
  return [
    ...(dims[0] ? [{ prop: 'a' as const, label: dims[0] }] : []),
    ...(dims[1] ? [{ prop: 'b' as const, label: dims[1] }] : []),
    { prop: 'c' as const, label: '订单量' },
    { prop: 'd' as const, label: '营收' },
    { prop: 'e' as const, label: '毛利率' },
  ]
})

function goBack() {
  router.push('/bi/custom')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.name || '—' }} · 自定义报表</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="配置摘要" :column="2" border class="erp-panel">
        <el-descriptions-item label="图表类型">{{ row.chartType }}</el-descriptions-item>
        <el-descriptions-item label="可见范围">{{ row.visibility }}</el-descriptions-item>
        <el-descriptions-item label="维度" :span="2">{{ row.dimensions }}</el-descriptions-item>
        <el-descriptions-item label="指标" :span="2">{{ row.metrics }}</el-descriptions-item>
        <el-descriptions-item label="所有者">{{ row.owner }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="预览数据（下钻）">
            <p class="tab-hint">以下为占位数据；接入 BI 引擎后替换为查询结果集。</p>
            <el-table :data="previewRows" stripe>
              <el-table-column
                v-for="col in previewColumns"
                :key="col.prop"
                :prop="col.prop"
                :label="col.label"
                min-width="100"
              />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="导出 / 订阅">
            <el-space direction="vertical" alignment="stretch" style="width: 100%">
              <el-text>支持导出 Excel、CSV 与邮件订阅（对接邮件服务后生效）。</el-text>
              <div>
                <el-button disabled>导出 Excel</el-button>
                <el-button disabled style="margin-left: 8px">订阅周报</el-button>
              </div>
            </el-space>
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
</style>
