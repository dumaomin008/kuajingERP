<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { OperationAlert } from '@/types/operations'
import { alertCenterStore } from '@/stores/operations/alertCenterStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = alertCenterStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<OperationAlert, 'id' | 'updatedAt'>>({
  title: '',
  category: '库存',
  severity: '注意',
  shopName: '',
  detail: '',
  status: '待处理',
  assignee: '',
})

const rules: FormRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  detail: [{ required: true, message: '请输入详情', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.shopName.toLowerCase().includes(q) ||
      r.assignee.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.title = ''
  form.category = '库存'
  form.severity = '注意'
  form.shopName = ''
  form.detail = ''
  form.status = '待处理'
  form.assignee = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: OperationAlert) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    title: row.title,
    category: row.category,
    severity: row.severity,
    shopName: row.shopName,
    detail: row.detail,
    status: row.status,
    assignee: row.assignee,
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

async function onDelete(row: OperationAlert) {
  await ElMessageBox.confirm(`删除预警「${row.title}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: OperationAlert) {
  router.push(`/operations/alert-center/${row.id}`)
}

function severityTag(sev: OperationAlert['severity']) {
  if (sev === '严重') return 'danger'
  if (sev === '注意') return 'warning'
  return 'info'
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '运营预警' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-input v-model="filterText" clearable placeholder="标题 / 店铺 / 处理人" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">登记预警</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="category" label="类别" width="100" />
        <el-table-column label="级别" width="88">
          <template #default="{ row }">
            <el-tag :type="severityTag(row.severity)" size="small">{{ row.severity }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="shopName" label="店铺" width="120" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="assignee" label="处理人" width="110" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑预警' : '登记预警'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="88px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="类别">
          <el-select v-model="form.category" style="width: 100%">
            <el-option label="库存" value="库存" />
            <el-option label="Listing" value="Listing" />
            <el-option label="店铺" value="店铺" />
            <el-option label="资金" value="资金" />
            <el-option label="物流" value="物流" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="级别">
          <el-select v-model="form.severity" style="width: 100%">
            <el-option label="信息" value="信息" />
            <el-option label="注意" value="注意" />
            <el-option label="严重" value="严重" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺">
          <el-input v-model="form.shopName" />
        </el-form-item>
        <el-form-item label="详情" prop="detail">
          <el-input v-model="form.detail" type="textarea" :rows="4" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待处理" value="待处理" />
            <el-option label="处理中" value="处理中" />
            <el-option label="已关闭" value="已关闭" />
          </el-select>
        </el-form-item>
        <el-form-item label="处理人">
          <el-input v-model="form.assignee" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped></style>
