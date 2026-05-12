<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiCenterStore } from '@/stores/system/apiCenterStore'

const route = useRoute()
const router = useRouter()
const { getById } = apiCenterStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const webhookRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { path: '/webhooks/inventory', method: 'POST', desc: '库存增量推送', active: r.status === '已启用' },
    { path: '/webhooks/shipment', method: 'POST', desc: '出库回传', active: r.status === '已启用' },
    { path: '/callbacks/oauth', method: 'GET', desc: 'OAuth 回调', active: r.authType === 'OAuth2' },
  ]
})

const callSamples = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, code: '200', path: `${r.endpointBase}/health`, note: '健康检查' },
    { time: r.updatedAt, code: '200', path: `${r.endpointBase}/orders/sync`, note: '拉单探针（示意）' },
    { time: r.updatedAt, code: r.status === '已启用' ? '200' : '—', path: `${r.endpointBase}/auth/token`, note: '令牌刷新' },
  ]
})

function goBack() {
  router.push('/system/api-center')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.name || '—' }} · API 连接详情</span>
        </template>
      </el-page-header>
    </div>

    <el-empty v-if="!row" description="未找到该记录" class="sys-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="连接配置" :column="2" border class="sys-desc">
        <el-descriptions-item label="对接编码">{{ row.code }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="row.status === '已启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="目标系统">{{ row.targetSystem }}</el-descriptions-item>
        <el-descriptions-item label="环境">{{ row.env }}</el-descriptions-item>
        <el-descriptions-item label="鉴权">{{ row.authType }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="Base URL" :span="2">{{ row.endpointBase }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="Webhook / 回调（下钻）">
            <el-table :data="webhookRows" stripe>
              <el-table-column prop="path" label="路径" min-width="200" />
              <el-table-column prop="method" label="方法" width="88" />
              <el-table-column prop="desc" label="说明" min-width="140" />
              <el-table-column prop="active" label="启用" width="88">
                <template #default="{ row: w }">
                  <el-tag :type="w.active ? 'success' : 'info'" size="small">{{ w.active ? '是' : '否' }}</el-tag>
                </template>
              </el-table-column>
            </el-table>
            <el-text size="small" type="info" class="tab-hint">实际路径与签名策略由网关统一签发。</el-text>
          </el-tab-pane>
          <el-tab-pane label="最近探测记录">
            <el-table :data="callSamples" stripe>
              <el-table-column prop="time" label="时间" width="170" />
              <el-table-column prop="code" label="HTTP" width="72" />
              <el-table-column prop="path" label="URL" min-width="220" show-overflow-tooltip />
              <el-table-column prop="note" label="说明" width="140" />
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

.sys-empty {
  margin-top: 48px;
}

.sys-desc {
  margin: 16px 0 20px;
}

.tab-hint {
  display: block;
  margin-top: 10px;
}
</style>
