<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ApiConnection } from '@/types/system'
import { apiCenterStore } from '@/stores/system/apiCenterStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = apiCenterStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ApiConnection, 'id' | 'updatedAt'>>({
  code: '',
  name: '',
  targetSystem: '',
  endpointBase: '',
  authType: 'API Key',
  env: '沙箱',
  status: '已启用',
})

const rules: FormRules = {
  code: [{ required: true, message: '请输入对接编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  targetSystem: [{ required: true, message: '请选择目标系统类型', trigger: 'change' }],
  endpointBase: [{ required: true, message: '请输入 Base URL', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.code.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.targetSystem.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.code = ''
  form.name = ''
  form.targetSystem = ''
  form.endpointBase = ''
  form.authType = 'API Key'
  form.env = '沙箱'
  form.status = '已启用'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ApiConnection) {
  isEdit.value = true
  editingId.value = row.id
  form.code = row.code
  form.name = row.name
  form.targetSystem = row.targetSystem
  form.endpointBase = row.endpointBase
  form.authType = row.authType
  form.env = row.env
  form.status = row.status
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
    ElMessage.success('已新增连接')
  }
  dialogVisible.value = false
}

async function onDelete(row: ApiConnection) {
  await ElMessageBox.confirm(`确定删除连接「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ApiConnection) {
  router.push(`/system/api-center/${row.id}`)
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
            placeholder="按编码 / 名称 / 系统类型筛选"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增连接</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="code" label="对接编码" min-width="120" />
        <el-table-column prop="name" label="名称" min-width="130" />
        <el-table-column prop="targetSystem" label="系统" width="100" />
        <el-table-column prop="endpointBase" label="Base URL" min-width="200" show-overflow-tooltip />
        <el-table-column prop="authType" label="鉴权" width="100" />
        <el-table-column prop="env" label="环境" width="88" />
        <el-table-column prop="status" label="状态" width="96">
          <template #default="{ row }">
            <el-tag :type="row.status === '已启用' ? 'success' : 'info'" size="small">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑 API 连接' : '新增 API 连接'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="108px">
        <el-form-item label="对接编码" prop="code">
          <el-input v-model="form.code" :disabled="isEdit" placeholder="唯一编码，如 WMS-BR-01" />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="目标系统" prop="targetSystem">
          <el-select v-model="form.targetSystem" placeholder="选择类型" style="width: 100%">
            <el-option label="WMS" value="WMS" />
            <el-option label="TMS" value="TMS" />
            <el-option label="财务" value="财务" />
            <el-option label="海关/申报" value="海关/申报" />
          </el-select>
        </el-form-item>
        <el-form-item label="Base URL" prop="endpointBase">
          <el-input v-model="form.endpointBase" placeholder="https://..." />
        </el-form-item>
        <el-form-item label="鉴权方式" prop="authType">
          <el-radio-group v-model="form.authType">
            <el-radio value="API Key">API Key</el-radio>
            <el-radio value="OAuth2">OAuth2</el-radio>
            <el-radio value="mTLS">mTLS</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="环境" prop="env">
          <el-radio-group v-model="form.env">
            <el-radio value="生产">生产</el-radio>
            <el-radio value="沙箱">沙箱</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="已启用">已启用</el-radio>
            <el-radio value="已停用">已停用</el-radio>
          </el-radio-group>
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
