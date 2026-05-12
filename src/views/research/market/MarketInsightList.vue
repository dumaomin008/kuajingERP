<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { MarketInsight } from '@/types/workflow'
import { marketInsightStore } from '@/stores/workflow/marketInsightStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = marketInsightStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<MarketInsight, 'id' | 'updatedAt'>>({
  title: '',
  platform: '',
  niche: '待评估',
  competitorNote: '',
  keywordSummary: '',
  status: '收集中',
})

const rules: FormRules = {
  title: [{ required: true, message: '请输入调研主题', trigger: 'blur' }],
  platform: [{ required: true, message: '请输入平台', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      r.keywordSummary.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.title = ''
  form.platform = ''
  form.niche = '待评估'
  form.competitorNote = ''
  form.keywordSummary = ''
  form.status = '收集中'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: MarketInsight) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    title: row.title,
    platform: row.platform,
    niche: row.niche,
    competitorNote: row.competitorNote,
    keywordSummary: row.keywordSummary,
    status: row.status,
  })
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: MarketInsight) {
  await ElMessageBox.confirm(`删除「${row.title}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: MarketInsight) {
  router.push(`/research/market-insights/${row.id}`)
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '列表' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-input v-model="filterText" clearable placeholder="主题 / 平台 / 关键词" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">新建调研</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="title" label="调研主题" min-width="160" />
        <el-table-column prop="platform" label="平台" width="120" />
        <el-table-column prop="niche" label="机会" width="88" />
        <el-table-column prop="keywordSummary" label="关键词摘要" min-width="160" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="updatedAt" label="更新" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑调研' : '新建调研'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="主题" prop="title">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="平台" prop="platform">
          <el-input v-model="form.platform" placeholder="如 Mercado Livre、Shopee BR" />
        </el-form-item>
        <el-form-item label="机会判断">
          <el-select v-model="form.niche" style="width: 100%">
            <el-option label="红海" value="红海" />
            <el-option label="蓝海" value="蓝海" />
            <el-option label="待评估" value="待评估" />
          </el-select>
        </el-form-item>
        <el-form-item label="竞品策略">
          <el-input v-model="form.competitorNote" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="form.keywordSummary" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="收集中" value="收集中" />
            <el-option label="已结论" value="已结论" />
            <el-option label="已立项" value="已立项" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
</style>
