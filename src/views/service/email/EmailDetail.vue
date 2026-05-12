<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { emailThreadStore } from '@/stores/service/emailThreadStore'

const route = useRoute()
const router = useRouter()
const { getById } = emailThreadStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const bodyPreview = computed(() => {
  const r = row.value
  if (!r) return ''
  return `Olá,\n\nSegue referência ao assunto: ${r.subject}\n\nAtenciosamente,\nEquipe Suporte BR`
})

const threadRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, direction: '入站', snippet: r.subject.slice(0, 80) },
    { time: r.updatedAt, direction: '出站', snippet: '（模板回复）已提供运单与预计送达说明。' },
  ]
})

const attachments = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { name: 'rastreio.pdf', type: 'PDF', size: '128 KB' },
    { name: `thread-${r.threadNo}.eml`, type: 'EML', size: '24 KB' },
  ]
})

function goBack() {
  router.push('/service/email')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.threadNo || '—' }} · 邮件详情</span>
        </template>
      </el-page-header>
    </div>

    <el-empty v-if="!row" description="未找到该记录" class="svc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="会话头信息" :column="2" border class="svc-desc">
        <el-descriptions-item label="会话编号">{{ row.threadNo }}</el-descriptions-item>
        <el-descriptions-item label="文件夹">{{ row.folder }}</el-descriptions-item>
        <el-descriptions-item label="发件人">{{ row.fromAddr }}</el-descriptions-item>
        <el-descriptions-item label="收件人">{{ row.toAddr }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ row.status }}</el-descriptions-item>
        <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
        <el-descriptions-item label="主题" :span="2">{{ row.subject }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="正文预览（下钻）">
            <el-input :model-value="bodyPreview" type="textarea" :rows="8" readonly class="body-box" />
          </el-tab-pane>
          <el-tab-pane label="往来摘要">
            <el-table :data="threadRows" stripe>
              <el-table-column prop="time" label="时间" width="170" />
              <el-table-column prop="direction" label="方向" width="88" />
              <el-table-column prop="snippet" label="摘要" min-width="260" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="附件与模板">
            <el-table :data="attachments" stripe>
              <el-table-column prop="name" label="文件名" min-width="180" />
              <el-table-column prop="type" label="类型" width="88" />
              <el-table-column prop="size" label="大小" width="100" />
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

.svc-empty {
  margin-top: 48px;
}

.svc-desc {
  margin: 16px 0 20px;
}

.body-box :deep(textarea) {
  font-family: ui-monospace, monospace;
  font-size: 13px;
}
</style>
