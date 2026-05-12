<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { listingPrepStore } from '@/stores/sales/listingPrepStore'

const route = useRoute()
const router = useRouter()
const { getById } = listingPrepStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/sales/listing-prep')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="head">{{ row?.sku || '—' }} · Listing 准备详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="准备进度" :column="2" border class="desc">
        <el-descriptions-item label="素材">{{ row.mediaStatus }}</el-descriptions-item>
        <el-descriptions-item label="多语言">{{ row.langsReady }}</el-descriptions-item>
        <el-descriptions-item label="预置价 (BRL)">{{ row.priceDraftBrl }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="备货计划" :span="2">{{ row.stockPlanNote }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="card">
        <template #header>
          <span>上架前检查（示意）</span>
        </template>
        <div class="checklist">
          <el-checkbox disabled>主图白底与尺寸符合平台规范</el-checkbox>
          <el-checkbox disabled>葡语标题与卖点含核心关键词</el-checkbox>
          <el-checkbox disabled>价格与库存策略与财务模型一致</el-checkbox>
        </div>
        <p class="hint">接入真实流程后，可将检查项配置为可编辑清单。</p>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.head {
  font-weight: 700;
  font-size: 16px;
}

.empty {
  margin-top: 48px;
}

.desc {
  margin: 16px 0 16px;
}

.card {
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}

.checklist {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hint {
  margin: 12px 0 0;
  font-size: 13px;
  color: #64748b;
}
</style>
