<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { profitBoardStore } from '@/stores/operations/profitBoardStore'

const route = useRoute()
const router = useRouter()
const { getById } = profitBoardStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/operations/profit-board')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.shopName || '—' }} · {{ row?.snapshotDate || '—' }}</span>
        </template>
      </el-page-header>
    </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <template v-else>
      <el-descriptions title="利润快照" :column="2" border class="erp-panel">
        <el-descriptions-item label="店铺">{{ row.shopName }}</el-descriptions-item>
        <el-descriptions-item label="日期">{{ row.snapshotDate }}</el-descriptions-item>
        <el-descriptions-item label="订单数">{{ row.ordersCount }}</el-descriptions-item>
        <el-descriptions-item label="更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="营收 BRL">{{ row.revenueBrl }}</el-descriptions-item>
        <el-descriptions-item label="货本等 BRL">{{ row.costBrl }}</el-descriptions-item>
        <el-descriptions-item label="广告 BRL">{{ row.adSpendBrl }}</el-descriptions-item>
        <el-descriptions-item label="利润 BRL">{{ row.profitBrl }}</el-descriptions-item>
        <el-descriptions-item label="毛利率">{{ row.marginPct }}%</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ row.remark || '—' }}</el-descriptions-item>
      </el-descriptions>
      <el-card shadow="never" class="hint-card">
        <el-text size="small" type="info">
          下钻后可对接：订单明细、SKU 毛利、退款与促销分摊、多币种结算等。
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
