<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marketingCampaignStore } from '@/stores/workflow/marketingCampaignStore'

const route = useRoute()
const router = useRouter()
const { getById } = marketingCampaignStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const showBanner = computed(
  () => row.value?.creativeType === 'banner' && !!row.value.bannerUrl?.trim(),
)
const showVideo = computed(
  () => row.value?.creativeType === 'video' && !!row.value.videoUrl?.trim(),
)

function goBack() {
  router.push('/listing/marketing')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.name || '—' }} · 营销推广</span>
      </template>
    </el-page-header>
      </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <el-descriptions v-else title="活动概览" :column="2" border class="erp-panel">
      <el-descriptions-item label="渠道">{{ row.channel }}</el-descriptions-item>
      <el-descriptions-item label="SKU">{{ row.sku }}</el-descriptions-item>
      <el-descriptions-item label="预算 BRL">{{ row.budgetBrl }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
      <el-descriptions-item label="广告展示">
        {{ row.creativeType === 'video' ? '视频' : '横幅图' }}
      </el-descriptions-item>
      <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
    </el-descriptions>

    <section v-if="row" class="erp-panel mc-creative-panel">
      <h2 class="mc-creative-title">广告创意</h2>
      <div v-if="showBanner" class="mc-creative-body">
        <el-image
          :src="row.bannerUrl"
          fit="contain"
          class="mc-banner"
          :preview-src-list="[row.bannerUrl]"
          preview-teleported
        />
      </div>
      <div v-else-if="showVideo" class="mc-creative-body">
        <video
          class="mc-video"
          :src="row.videoUrl"
          controls
          playsinline
          preload="metadata"
        />
      </div>
      <el-empty v-else description="未配置横幅图或视频地址" :image-size="72" />
    </section>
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
.mc-creative-panel {
  margin-top: 16px;
}
.mc-creative-title {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}
.mc-creative-body {
  border-radius: 10px;
  overflow: hidden;
  background: var(--el-fill-color-light);
  border: 1px solid var(--el-border-color-lighter);
}
.mc-banner {
  display: block;
  width: 100%;
  max-height: 320px;
}
.mc-video {
  display: block;
  width: 100%;
  max-height: 420px;
  vertical-align: middle;
  background: #0f0f12;
}
</style>
