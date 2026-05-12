<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { BiDashboard } from '@/types/bi'
import { dashboardStore } from '@/stores/bi/dashboardStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = dashboardStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<BiDashboard, 'id' | 'updatedAt'>>({
  name: '',
  description: '',
  refreshSeconds: 300,
  owner: '',
  widgetSummary: '',
  status: '草稿',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入看板名称', trigger: 'blur' }],
  description: [{ required: true, message: '请输入说明', trigger: 'blur' }],
  owner: [{ required: true, message: '请输入负责人', trigger: 'blur' }],
  widgetSummary: [{ required: true, message: '请描述组件构成', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.name = ''
  form.description = ''
  form.refreshSeconds = 300
  form.owner = ''
  form.widgetSummary = ''
  form.status = '草稿'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: BiDashboard) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    name: row.name,
    description: row.description,
    refreshSeconds: row.refreshSeconds,
    owner: row.owner,
    widgetSummary: row.widgetSummary,
    status: row.status,
  })
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存修改')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: BiDashboard) {
  await ElMessageBox.confirm(`确定删除看板「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: BiDashboard) {
  router.push(`/bi/dashboard/${row.id}`)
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
        <div class="toolbar-left">
          <el-input
            v-model="filterText"
            clearable
            placeholder="名称 / 说明 / 负责人"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增数据看板</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="name" label="看板名称" min-width="160" />
        <el-table-column prop="status" label="状态" width="88" />
        <el-table-column prop="refreshSeconds" label="刷新(秒)" width="110">
          <template #default="{ row }">{{ row.refreshSeconds }}</template>
        </el-table-column>
        <el-table-column prop="widgetSummary" label="组件概要" min-width="180" show-overflow-tooltip />
        <el-table-column prop="owner" label="负责人" width="120" />
        <el-table-column prop="updatedAt" label="更新时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">打开看板</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑数据看板' : '新增数据看板'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="看板名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="说明" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="刷新间隔(秒)" prop="refreshSeconds">
          <el-input-number v-model="form.refreshSeconds" :min="60" :step="60" style="width: 100%" />
        </el-form-item>
        <el-form-item label="组件概要" prop="widgetSummary">
          <el-input v-model="form.widgetSummary" placeholder="如：4 KPI + 2 趋势图" />
        </el-form-item>
        <el-form-item label="负责人" prop="owner">
          <el-input v-model="form.owner" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="已发布" value="已发布" />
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
.toolbar-left {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

</style>
