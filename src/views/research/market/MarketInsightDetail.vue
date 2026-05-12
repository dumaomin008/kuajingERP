<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marketInsightStore } from '@/stores/workflow/marketInsightStore'

const route = useRoute()
const router = useRouter()
const { getById } = marketInsightStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/research/market-insights')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.title || '—' }} · 市场调研详情</span>
      </template>
    </el-page-header>
      </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <el-descriptions v-else title="调研内容" :column="1" border class="erp-panel">
      <el-descriptions-item label="平台">{{ row.platform }}</el-descriptions-item>
      <el-descriptions-item label="机会">{{ row.niche }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
      <el-descriptions-item label="竞品策略">{{ row.competitorNote }}</el-descriptions-item>
      <el-descriptions-item label="关键词">{{ row.keywordSummary }}</el-descriptions-item>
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
