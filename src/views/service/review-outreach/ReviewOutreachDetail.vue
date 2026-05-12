<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { reviewOutreachStore } from '@/stores/service/reviewOutreachStore'

const route = useRoute()
const router = useRouter()
const { getById } = reviewOutreachStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/service/review-outreach')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="head">{{ row?.orderId || '—' }} · 差评处理详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="案例信息" :column="2" border class="desc">
        <el-descriptions-item label="平台">{{ row.platform }}</el-descriptions-item>
        <el-descriptions-item label="买家">{{ row.buyerMasked }}</el-descriptions-item>
        <el-descriptions-item label="星级">{{ row.ratingStars }} / 5</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ row.owner }}</el-descriptions-item>
        <el-descriptions-item label="评价摘要" :span="2">{{ row.reviewSnippet }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="card">
        <template #header>
          <span>处理备忘</span>
        </template>
        <p class="para">
          可在「客服工单」中关联同一订单，统一查看补发/退款方案；解决后更新状态并记录是否改评。
        </p>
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

.para {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: #475569;
}
</style>
