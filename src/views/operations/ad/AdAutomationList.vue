<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { AdAutomationRule } from '@/types/operations'
import { adAutomationStore } from '@/stores/operations/adAutomationStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = adAutomationStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<AdAutomationRule, 'id' | 'updatedAt'>>({
  name: '',
  platform: '',
  scopeLabel: '',
  triggerSummary: '',
  actionSummary: '',
  enabled: true,
  priority: 10,
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入规则名称', trigger: 'blur' }],
  triggerSummary: [{ required: true, message: '请填写触发条件', trigger: 'blur' }],
  actionSummary: [{ required: true, message: '请填写执行动作', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      r.scopeLabel.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.name = ''
  form.platform = 'Amazon SP'
  form.scopeLabel = ''
  form.triggerSummary = ''
  form.actionSummary = ''
  form.enabled = true
  form.priority = 10
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: AdAutomationRule) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    name: row.name,
    platform: row.platform,
    scopeLabel: row.scopeLabel,
    triggerSummary: row.triggerSummary,
    actionSummary: row.actionSummary,
    enabled: row.enabled,
    priority: row.priority,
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

async function onDelete(row: AdAutomationRule) {
  await ElMessageBox.confirm(`删除规则「${row.name}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: AdAutomationRule) {
  router.push(`/operations/ad-automation/${row.id}`)
}

async function toggleEnabled(row: AdAutomationRule) {
  update(row.id, { enabled: !row.enabled })
  ElMessage.success(row.enabled ? '已停用' : '已启用')
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '广告规则' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-input v-model="filterText" clearable placeholder="规则名 / 平台 / 范围" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">新建规则</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="name" label="规则名称" min-width="160" />
        <el-table-column prop="platform" label="平台" width="110" />
        <el-table-column prop="scopeLabel" label="作用范围" min-width="140" />
        <el-table-column prop="triggerSummary" label="触发条件" min-width="200" show-overflow-tooltip />
        <el-table-column prop="actionSummary" label="执行动作" min-width="180" show-overflow-tooltip />
        <el-table-column prop="priority" label="优先级" width="88" sortable />
        <el-table-column label="启用" width="100">
          <template #default="{ row }">
            <el-switch :model-value="row.enabled" @change="toggleEnabled(row)" />
          </template>
        </el-table-column>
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑广告规则' : '新建广告规则'" width="600px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px">
        <el-form-item label="规则名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="平台">
          <el-input v-model="form.platform" placeholder="如 Amazon SP" />
        </el-form-item>
        <el-form-item label="作用范围">
          <el-input v-model="form.scopeLabel" placeholder="SKU / 活动 ID" />
        </el-form-item>
        <el-form-item label="触发条件" prop="triggerSummary">
          <el-input v-model="form.triggerSummary" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="执行动作" prop="actionSummary">
          <el-input v-model="form.actionSummary" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="优先级">
          <el-input-number v-model="form.priority" :min="1" :max="999" style="width: 100%" />
        </el-form-item>
        <el-form-item label="默认启用">
          <el-switch v-model="form.enabled" />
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
