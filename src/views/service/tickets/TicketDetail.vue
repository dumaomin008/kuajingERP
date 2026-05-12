<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ticketStore } from '@/stores/service/ticketStore'

const route = useRoute()
const router = useRouter()
const { getById } = ticketStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const messages = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { who: '买家', text: `关于：${r.subject}（渠道：${r.channel}）`, time: r.updatedAt },
    { who: '客服', text: '已登记工单并同步至内部看板（示意）', time: r.updatedAt },
  ]
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '工单创建 / 更新', desc: `当前状态：${r.status} · 优先级：${r.priority}` },
    { time: r.updatedAt, title: '分配', desc: r.assignee && r.assignee !== '—' ? `负责人：${r.assignee}` : '尚未分配负责人' },
    {
      time: r.updatedAt,
      title: '订单关联',
      desc: r.relatedOrderId ? `平台订单号：${r.relatedOrderId}` : '未绑定订单号',
    },
  ]
})

function goBack() {
  router.push('/service/tickets')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.ticketNo || '—' }} · 工单详情</span>
        </template>
      </el-page-header>
    </div>

    <el-empty v-if="!row" description="未找到该记录" class="svc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="工单概要" :column="2" border class="svc-desc">
        <el-descriptions-item label="工单号">{{ row.ticketNo }}</el-descriptions-item>
        <el-descriptions-item label="渠道">{{ row.channel }}</el-descriptions-item>
        <el-descriptions-item label="客户">{{ row.customerName }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="优先级">{{ row.priority }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ row.assignee }}</el-descriptions-item>
        <el-descriptions-item label="关联订单">{{ row.relatedOrderId || '—' }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="主题" :span="2">{{ row.subject }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="对话摘要（下钻）">
            <el-table :data="messages" stripe>
              <el-table-column prop="time" label="时间" width="170" />
              <el-table-column prop="who" label="角色" width="88" />
              <el-table-column prop="text" label="摘要" min-width="240" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="处理记录">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in timeline"
                :key="idx"
                :timestamp="t.time"
                placement="top"
              >
                <p class="tl-title">{{ t.title }}</p>
                <p class="tl-desc">{{ t.desc }}</p>
              </el-timeline-item>
            </el-timeline>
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

.svc-empty {
  margin-top: 48px;
}

.svc-desc {
  margin: 16px 0 20px;
}

.tl-title {
  margin: 0 0 4px;
  font-weight: 600;
}

.tl-desc {
  margin: 0;
  color: var(--erp-muted);
  font-size: 13px;
}
</style>
