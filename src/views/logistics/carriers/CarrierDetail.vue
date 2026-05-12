<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { carrierStore } from '@/stores/logistics/carrierStore'

const route = useRoute()
const router = useRouter()
const { getById } = carrierStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const productRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { code: `${r.code}-ECO`, name: '经济小包', sla: '8–12 工作日', active: r.integrationStatus === '已对接' },
    { code: `${r.code}-STD`, name: '标准', sla: '5–7 工作日', active: r.integrationStatus !== '未接入' },
    { code: `${r.code}-EXP`, name: '加急', sla: '2–4 工作日', active: r.integrationStatus === '已对接' },
  ]
})

const auditTimeline = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, title: '主数据保存', desc: 'ERP 物流模块写入' },
    { time: r.updatedAt, title: `沙箱连通：${r.integrationStatus}`, desc: r.apiEndpointHint || '—' },
    { time: r.updatedAt, title: '服务产品映射', desc: r.serviceTypes },
  ]
})

function goBack() {
  router.push('/logistics/carriers')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.name || '—' }} · 物流商对接详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="对接概要" :column="2" border class="erp-panel">
        <el-descriptions-item label="对接编码">{{ row.code }}</el-descriptions-item>
        <el-descriptions-item label="对接状态">{{ row.integrationStatus }}</el-descriptions-item>
        <el-descriptions-item label="服务产品" :span="2">{{ row.serviceTypes }}</el-descriptions-item>
        <el-descriptions-item label="接口（脱敏）" :span="2">{{ row.apiEndpointHint || '—' }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="服务产品（下钻）">
            <el-table :data="productRows" stripe>
              <el-table-column prop="code" label="产品编码" width="140" />
              <el-table-column prop="name" label="名称" min-width="120" />
              <el-table-column prop="sla" label="时效示意" width="140" />
              <el-table-column prop="active" label="可售" width="88">
                <template #default="{ row: p }">
                  <el-tag :type="p.active ? 'success' : 'info'" size="small">
                    {{ p.active ? '是' : '否' }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="对接 / 测试节点">
            <el-timeline>
              <el-timeline-item
                v-for="(t, idx) in auditTimeline"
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

.dc-empty {
  margin-top: 48px;
}

.dc-desc {
  margin: 16px 0 20px;
}

.dc-card {
  border-radius: 12px;
  border: 1px solid var(--erp-border);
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
