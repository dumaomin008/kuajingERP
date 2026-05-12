<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productDefinitionStore } from '@/stores/workflow/productDefinitionStore'

const route = useRoute()
const router = useRouter()
const { getById } = productDefinitionStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/research/product-definition')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.conceptName || '—' }} · 产品定义</span>
      </template>
    </el-page-header>
      </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <el-descriptions v-else title="定义书" :column="2" border class="erp-panel">
      <el-descriptions-item label="预估售价(BRL)">{{ row.estRetailBrl }}</el-descriptions-item>
      <el-descriptions-item label="目标毛利%">{{ row.targetMarginPct }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
      <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
      <el-descriptions-item label="规格" :span="2">{{ row.specSummary }}</el-descriptions-item>
      <el-descriptions-item label="差异化" :span="2">{{ row.differentiation }}</el-descriptions-item>
    </el-descriptions>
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
</style>
