<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { listingPublishStore } from '@/stores/workflow/listingPublishStore'

const route = useRoute()
const router = useRouter()
const { getById } = listingPublishStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/listing/publish-queue')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.sku || '—' }} · 上架发布</span>
      </template>
    </el-page-header>
      </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <template v-else>
      <el-descriptions title="刊登任务" :column="2" border class="erp-panel">
        <el-descriptions-item label="渠道">{{ row.channel }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="计划日">{{ row.scheduledAt }}</el-descriptions-item>
        <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="葡语标题" :span="2">{{ row.titlePt }}</el-descriptions-item>
      </el-descriptions>
      <el-card shadow="never" class="sub-card">
        <template #header>Listing 检查清单（示意）</template>
        <ul class="check-list">
          <li>主图 ≥ 6 张、白底图规范</li>
          <li>多语言标题、卖点、描述与关键词</li>
          <li>视频与 360° 素材（如有）</li>
          <li>价格、库存与促销价联动校验</li>
        </ul>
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
.sub-card {
  margin-top: 16px;
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}
.check-list {
  margin: 0;
  padding-left: 20px;
  color: var(--el-text-color-regular);
  line-height: 1.7;
}
</style>
