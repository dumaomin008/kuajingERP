<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { devLibraryStore } from '@/stores/productProcurement/devLibraryStore'

const route = useRoute()
const router = useRouter()
const { getById } = devLibraryStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const translateRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { field: 'title', label: '标题', zh: r.titleZh, pt: r.titlePt },
    { field: 'b1', label: '卖点 1', zh: 'UV400 + TAC 偏光（示例）', pt: 'UV400 + lentes polarizadas TAC（exemplo）' },
    { field: 'b2', label: '卖点 2', zh: '轻量 TR90 镜腿（示例）', pt: 'Hastes TR90 leves（exemplo）' },
    { field: 'kw', label: '检索词', zh: '墨镜,偏光,太阳镜', pt: 'óculos de sol,polarizado,UV400' },
  ]
})

const listingRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { channel: 'Mercado Livre', listingId: `ML-${r.linkedSku}`, lastSync: r.updatedAt, state: '已同步' },
    { channel: 'Amazon BR', listingId: `ASIN-PENDING`, lastSync: r.updatedAt, state: r.status === '已刊登' ? '已刊登' : '未刊登' },
  ]
})

const assetRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { name: '主图 Pack', type: 'ZIP', count: 6, note: '白底 + 场景' },
    { name: 'A+ / 富文本', type: 'HTML', count: 1, note: '与葡语稿绑定' },
    { name: '短视频 9:16', type: 'MP4', count: 1, note: '15s 预告' },
  ]
})

function goBack() {
  router.push('/product-procurement/dev-library')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
        <el-page-header @back="goBack">
      <template #content>
        <span class="detail-head">{{ row?.code || '—' }} · 开发资料详情</span>
      </template>
    </el-page-header>
      </div>

    <el-empty v-if="!row" description="未找到该记录" class="dc-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="基本信息" :column="2" border class="erp-panel">
        <el-descriptions-item label="资料编号">{{ row.code }}</el-descriptions-item>
        <el-descriptions-item label="关联 SKU">{{ row.linkedSku }}</el-descriptions-item>
        <el-descriptions-item label="中文标题" :span="2">{{ row.titleZh }}</el-descriptions-item>
        <el-descriptions-item label="葡语标题" :span="2">{{ row.titlePt }}</el-descriptions-item>
        <el-descriptions-item label="源稿语言">{{ row.sourceLang }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag
            :type="row.status === '已刊登' ? 'success' : row.status === '已定稿' ? 'warning' : 'info'"
            size="small"
          >
            {{ row.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ row.remark || '—' }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="翻译对照（下钻）">
            <el-table :data="translateRows" stripe>
              <el-table-column prop="label" label="字段" width="120" />
              <el-table-column prop="zh" label="中文 / 源稿" min-width="180" />
              <el-table-column prop="pt" label="葡语（PT-BR）" min-width="200" />
            </el-table>
            <el-text size="small" type="info" class="tab-hint">示意行：接入翻译任务后可替换为版本化译文。</el-text>
          </el-tab-pane>
          <el-tab-pane label="刊登与渠道">
            <el-table :data="listingRows" stripe>
              <el-table-column prop="channel" label="渠道" width="140" />
              <el-table-column prop="listingId" label="刊登 ID" min-width="160" />
              <el-table-column prop="lastSync" label="最近同步" width="170" />
              <el-table-column prop="state" label="状态" width="100" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="素材清单">
            <el-table :data="assetRows" stripe>
              <el-table-column prop="name" label="资产" min-width="160" />
              <el-table-column prop="type" label="类型" width="88" />
              <el-table-column prop="count" label="数量" width="72" />
              <el-table-column prop="note" label="说明" min-width="160" />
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

.tab-hint {
  display: block;
  margin-top: 10px;
}
</style>
