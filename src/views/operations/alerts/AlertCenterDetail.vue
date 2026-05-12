<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { alertCenterStore } from '@/stores/operations/alertCenterStore'

const route = useRoute()
const router = useRouter()
const { getById } = alertCenterStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/operations/alert-center')
}

function severityTag(sev: string) {
  if (sev === '严重') return 'danger'
  if (sev === '注意') return 'warning'
  return 'info'
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.title || '—' }}</span>
        </template>
      </el-page-header>
    </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <template v-else>
      <el-descriptions title="预警事件" :column="2" border class="erp-panel">
        <el-descriptions-item label="类别">{{ row.category }}</el-descriptions-item>
        <el-descriptions-item label="级别">
          <el-tag :type="severityTag(row.severity)" size="small">{{ row.severity }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="店铺">{{ row.shopName }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="处理人">{{ row.assignee || '—' }}</el-descriptions-item>
        <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="详情" :span="2">{{ row.detail }}</el-descriptions-item>
      </el-descriptions>
      <el-card shadow="never" class="hint-card">
        <el-text size="small" type="info">
          可扩展：规则 ID、触发时间、关联 ASIN/SKU、通知渠道（企微/邮件）与处理工单链接。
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
