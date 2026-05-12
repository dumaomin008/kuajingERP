<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { complianceCheckStore } from '@/stores/workflow/complianceCheckStore'

const route = useRoute()
const router = useRouter()
const { getById } = complianceCheckStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/research/compliance-brazil')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.skuOrConcept || '—' }} · 合规预判</span>
      </template>
    </el-page-header>
      </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <el-descriptions v-else title="巴西市场准入" :column="1" border class="erp-panel">
      <el-descriptions-item label="市场">{{ row.market }}</el-descriptions-item>
      <el-descriptions-item label="ANATEL">
        {{ row.anatelRequired ? '需要规划认证路径' : '当前评估为不需要' }}
      </el-descriptions-item>
      <el-descriptions-item label="专利风险">{{ row.patentRisk }}</el-descriptions-item>
      <el-descriptions-item label="税则/NCM 等">{{ row.taxDutyNote }}</el-descriptions-item>
      <el-descriptions-item label="认证摘要">{{ row.certSummary }}</el-descriptions-item>
      <el-descriptions-item label="结论状态">{{ row.status }}</el-descriptions-item>
      <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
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
