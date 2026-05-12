<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { adAutomationStore } from '@/stores/operations/adAutomationStore'

const route = useRoute()
const router = useRouter()
const { getById } = adAutomationStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/operations/ad-automation')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.name || '—' }}</span>
        </template>
      </el-page-header>
    </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <template v-else>
      <el-descriptions title="规则配置" :column="2" border class="erp-panel">
        <el-descriptions-item label="平台">{{ row.platform }}</el-descriptions-item>
        <el-descriptions-item label="启用">
          <el-tag :type="row.enabled ? 'success' : 'info'" size="small">{{ row.enabled ? '是' : '否' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="作用范围" :span="2">{{ row.scopeLabel }}</el-descriptions-item>
        <el-descriptions-item label="优先级">{{ row.priority }}</el-descriptions-item>
        <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="触发条件" :span="2">{{ row.triggerSummary }}</el-descriptions-item>
        <el-descriptions-item label="执行动作" :span="2">{{ row.actionSummary }}</el-descriptions-item>
      </el-descriptions>
      <el-card shadow="never" class="hint-card">
        <el-text size="small" type="info">
          可扩展：Cron/事件触发、执行日志、回滚策略、与广告账号多店铺映射。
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
.hint-card {
  margin-top: 16px;
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}
</style>
