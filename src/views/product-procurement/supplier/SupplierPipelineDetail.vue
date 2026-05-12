<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { supplierPipelineStore } from '@/stores/workflow/supplierPipelineStore'

const route = useRoute()
const router = useRouter()
const { getById } = supplierPipelineStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/product-procurement/supplier-pipeline')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.supplierName || '—' }} · 供应商开发</span>
      </template>
    </el-page-header>
      </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <template v-else>
      <el-descriptions title="线索信息" :column="2" border class="erp-panel">
        <el-descriptions-item label="来源">{{ row.source }}</el-descriptions-item>
        <el-descriptions-item label="阶段">{{ row.stage }}</el-descriptions-item>
        <el-descriptions-item label="关联 SKU">{{ row.linkedSku }}</el-descriptions-item>
        <el-descriptions-item label="报价 BRL">{{ row.quoteBrl }}</el-descriptions-item>
        <el-descriptions-item label="更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="样品/备注" :span="2">{{ row.sampleNote }}</el-descriptions-item>
      </el-descriptions>
      <el-card shadow="never" class="hint-card">
        <el-text size="small" type="info">
          下一步：阶段为「已入围」时，可在「采购管理」中生成正式 PO，并记录订金与交期。
        </el-text>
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
  margin-top: 16px;
}
.hint-card {
  margin-top: 16px;
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}
</style>
