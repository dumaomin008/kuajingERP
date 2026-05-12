<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { OrderWorkflowTask } from '@/types/orders'
import { orderWorkflowStore } from '@/stores/orders/orderWorkflowStore'

const route = useRoute()
const router = useRouter()
const { getById, update } = orderWorkflowStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const allStages: OrderWorkflowTask['stage'][] = [
  '待审单',
  '风控中',
  '待拣货',
  '待打单',
  '已发运',
  '异常件',
]

const stageSteps = computed(() => {
  const r = row.value
  if (!r) return []
  const idx = allStages.indexOf(r.stage)
  return allStages.map((s, i) => ({
    stage: s,
    status: i < idx ? '已通过' : i === idx ? '进行中' : '未到达',
  }))
})

const checklist = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { key: 'addr', label: '地址校验', ok: r.stage !== '待审单' && r.stage !== '异常件' },
    { key: 'risk', label: '风控扫描', ok: ['待拣货', '待打单', '已发运'].includes(r.stage) },
    { key: 'pick', label: '拣货完成', ok: ['待打单', '已发运'].includes(r.stage) },
    { key: 'ship', label: '运单获取', ok: r.stage === '已发运' },
  ]
})

function goBack() {
  router.push('/orders/workflow')
}

function advanceStage() {
  const r = row.value
  if (!r) return
  const i = allStages.indexOf(r.stage)
  if (i === -1 || r.stage === '已发运' || r.stage === '异常件') {
    ElMessage.info('当前状态不可自动推进')
    return
  }
  const next = allStages[Math.min(i + 1, allStages.length - 1)] as OrderWorkflowTask['stage']
  if (next === r.stage) return
  update(r.id, { stage: next })
  ElMessage.success(`环节已更新为「${next}」`)
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.platformOrderId || '—' }} · 订单处理详情</span>
      </template>
      <template #extra>
        <el-button v-if="row" type="primary" plain size="small" @click="advanceStage">推进下一环节</el-button>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="orders-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="任务信息" :column="2" border class="erp-panel">
        <el-descriptions-item label="平台订单号">{{ row.platformOrderId }}</el-descriptions-item>
        <el-descriptions-item label="平台">{{ row.platform }}</el-descriptions-item>
        <el-descriptions-item label="当前环节">{{ row.stage }}</el-descriptions-item>
        <el-descriptions-item label="处理人">{{ row.assignee }}</el-descriptions-item>
        <el-descriptions-item label="优先级">{{ row.priority }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ row.remark || '—' }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="环节进度（下钻）">
            <el-steps :active="allStages.indexOf(row.stage)" finish-status="success" align-center>
              <el-step v-for="s in allStages" :key="s" :title="s" />
            </el-steps>
            <el-table :data="stageSteps" stripe class="step-table">
              <el-table-column prop="stage" label="环节" width="120" />
              <el-table-column prop="status" label="状态" width="120" />
            </el-table>
            <el-text size="small" type="info" class="tab-hint">步骤为示意；「推进下一环节」会更新当前环节字段。</el-text>
          </el-tab-pane>
          <el-tab-pane label="处理清单">
            <el-table :data="checklist" stripe>
              <el-table-column prop="label" label="检查项" min-width="160" />
              <el-table-column label="结果" width="120">
                <template #default="{ row: c }">
                  <el-tag :type="c.ok ? 'success' : 'info'" size="small">{{ c.ok ? '已完成' : '待办' }}</el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.detail-head {
  font-weight: 700;
  font-size: 16px;
}

.orders-empty {
  margin-top: 48px;
}

.orders-desc {
  margin: 16px 0 20px;
}

.orders-card {
  border-radius: 12px;
  border: 1px solid var(--erp-border);
}

.step-table {
  margin-top: 20px;
}

.tab-hint {
  display: block;
  margin-top: 10px;
}
</style>
