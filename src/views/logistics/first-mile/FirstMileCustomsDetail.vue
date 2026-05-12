<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { firstMileCustomsStore } from '@/stores/logistics/firstMileCustomsStore'

const route = useRoute()
const router = useRouter()
const { getById } = firstMileCustomsStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

function goBack() {
  router.push('/logistics/first-mile-customs')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="head">{{ row?.batchNo || '—' }} · 报关 / 在途 / 清关详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="批次信息" :column="2" border class="desc">
        <el-descriptions-item label="关联计划">{{ row.planNo }}</el-descriptions-item>
        <el-descriptions-item label="当前阶段">{{ row.stage }}</el-descriptions-item>
        <el-descriptions-item label="货代">{{ row.forwarder }}</el-descriptions-item>
        <el-descriptions-item label="发票号">{{ row.invoiceNo }}</el-descriptions-item>
        <el-descriptions-item label="关税增值税">{{ row.dutyVatPaid ? '已缴纳' : '待缴纳/核对' }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ row.remark }}</el-descriptions-item>
        <el-descriptions-item label="更新时间" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="card">
        <template #header>
          <span>阶段推进建议</span>
        </template>
        <ul class="hints">
          <li>出口报关：核对 NCM、发票箱单与报关草单，确认截关时间。</li>
          <li>国际在途：同步柜号/空运主单，关注港口/航班动态。</li>
          <li>目的国清关：完税前保持与货代及海外仓入库预约信息一致。</li>
        </ul>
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

.hints {
  margin: 0;
  padding-left: 18px;
  color: #475569;
  line-height: 1.7;
  font-size: 14px;
}
</style>
