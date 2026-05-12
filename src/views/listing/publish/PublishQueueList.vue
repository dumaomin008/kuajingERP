<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ListingPublishJob } from '@/types/workflow'
import { listingPublishStore } from '@/stores/workflow/listingPublishStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = listingPublishStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<ListingPublishJob, 'id' | 'updatedAt'>>({
  sku: '',
  channel: '',
  titlePt: '',
  status: '素材中',
  scheduledAt: '',
})

const rules: FormRules = {
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  channel: [{ required: true, message: '请输入渠道', trigger: 'blur' }],
  scheduledAt: [{ required: true, message: '请选择计划日', trigger: 'change' }],
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) => r.sku.toLowerCase().includes(q) || r.channel.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.sku = ''
  form.channel = ''
  form.titlePt = ''
  form.status = '素材中'
  form.scheduledAt = todayStr()
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ListingPublishJob) {
  isEdit.value = true
  editingId.value = row.id
  form.sku = row.sku
  form.channel = row.channel
  form.titlePt = row.titlePt
  form.status = row.status
  form.scheduledAt = row.scheduledAt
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

async function onDelete(row: ListingPublishJob) {
  await ElMessageBox.confirm(`删除刊登任务？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ListingPublishJob) {
  router.push(`/listing/publish-queue/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="SKU / 渠道" style="max-width: 260px" />
        <el-button type="primary" @click="openCreate">新建刊登任务</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="sku" label="SKU" width="120" />
        <el-table-column prop="channel" label="渠道" min-width="120" />
        <el-table-column prop="titlePt" label="葡语标题" min-width="160" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="scheduledAt" label="计划日" width="120" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑刊登' : '新建刊登任务'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="渠道" prop="channel">
          <el-input v-model="form.channel" placeholder="Mercado Livre / 独立站 等" />
        </el-form-item>
        <el-form-item label="葡语标题">
          <el-input v-model="form.titlePt" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="素材中" value="素材中" />
            <el-option label="待刊登" value="待刊登" />
            <el-option label="已发布" value="已发布" />
            <el-option label="异常" value="异常" />
          </el-select>
        </el-form-item>
        <el-form-item label="计划刊登日" prop="scheduledAt">
          <el-date-picker v-model="form.scheduledAt" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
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
