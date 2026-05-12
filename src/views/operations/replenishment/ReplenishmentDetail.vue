<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { replenishmentStore } from '@/stores/operations/replenishmentStore'

const route = useRoute()
const router = useRouter()
const { getById } = replenishmentStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/operations/replenishment')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.sku || '—' }} · 补货建议</span>
        </template>
      </el-page-header>
    </div>
    <el-empty v-if="!row" description="未找到记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回</el-button>
    </el-empty>
    <template v-else>
      <el-descriptions title="补货维度" :column="2" border class="erp-panel">
        <el-descriptions-item label="渠道">{{ row.channel }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="7 日均销">{{ row.avgDailySales7d }}</el-descriptions-item>
        <el-descriptions-item label="覆盖天数">{{ row.daysOfCover }}</el-descriptions-item>
        <el-descriptions-item label="安全库存">{{ row.safetyStock }}</el-descriptions-item>
        <el-descriptions-item label="在库">{{ row.onHandQty }}</el-descriptions-item>
        <el-descriptions-item label="在途">{{ row.inTransitQty }}</el-descriptions-item>
        <el-descriptions-item label="建议采购">{{ row.suggestPoQty }}</el-descriptions-item>
        <el-descriptions-item label="更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ row.remark || '—' }}</el-descriptions-item>
      </el-descriptions>
      <el-card shadow="never" class="hint-card">
        <el-text size="small" type="info">
          可扩展：采购 lead time、MOQ、供应商分配、在途批次与到仓 ETA 联动。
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
