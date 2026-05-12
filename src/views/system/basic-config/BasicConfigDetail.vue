<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { basicConfigStore } from '@/stores/system/basicConfigStore'

const route = useRoute()
const router = useRouter()
const { getById, list } = basicConfigStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const relatedRows = computed(() => {
  const r = row.value
  if (!r) return []
  return list.value
    .filter((x) => x.id !== r.id && x.domain === r.domain)
    .slice(0, 5)
    .map((x) => ({ key: x.key, label: x.label, value: x.value, status: x.status }))
})

const historyRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, actor: '系统', action: r.status === '生效' ? '发布生效' : '保存草稿', detail: r.value },
    { time: r.updatedAt, actor: 'admin.br', action: '修订说明', detail: `域：${r.domain}` },
    { time: r.updatedAt, actor: '策略引擎', action: '校验通过', detail: '无冲突键' },
  ]
})

function goBack() {
  router.push('/system/basic-config')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.label || '—' }} · 基础配置详情</span>
        </template>
      </el-page-header>
    </div>

    <el-empty v-if="!row" description="未找到该记录" class="sys-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="当前项" :column="2" border class="sys-desc">
        <el-descriptions-item label="域">{{ row.domain }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="row.status === '生效' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="配置键">{{ row.key }}</el-descriptions-item>
        <el-descriptions-item label="显示名称">{{ row.label }}</el-descriptions-item>
        <el-descriptions-item label="值" :span="2">{{ row.value }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="同域其它项（下钻）">
            <el-table v-if="relatedRows.length" :data="relatedRows" stripe>
              <el-table-column prop="key" label="键" min-width="140" />
              <el-table-column prop="label" label="名称" min-width="120" />
              <el-table-column prop="value" label="值" min-width="100" show-overflow-tooltip />
              <el-table-column prop="status" label="状态" width="88" />
            </el-table>
            <el-empty v-else description="同域暂无其它配置项" :image-size="72" />
          </el-tab-pane>
          <el-tab-pane label="变更历史（示意）">
            <el-timeline>
              <el-timeline-item v-for="(h, idx) in historyRows" :key="idx" :timestamp="h.time">
                <p class="hist-title">{{ h.action }} · {{ h.actor }}</p>
                <p class="hist-desc">{{ h.detail }}</p>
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

.sys-empty {
  margin-top: 48px;
}

.sys-desc {
  margin: 16px 0 20px;
}

.hist-title {
  margin: 0;
  font-weight: 600;
}

.hist-desc {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}
</style>
