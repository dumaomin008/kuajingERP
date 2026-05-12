<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { LogisticsCarrier } from '@/types/logistics'
import { carrierStore } from '@/stores/logistics/carrierStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = carrierStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<LogisticsCarrier, 'id' | 'updatedAt'>>({
  name: '',
  code: '',
  integrationStatus: '未接入',
  serviceTypes: '',
  apiEndpointHint: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入承运商名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入对接编码', trigger: 'blur' }],
  integrationStatus: [{ required: true, message: '请选择对接状态', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q) ||
      r.serviceTypes.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.name = ''
  form.code = ''
  form.integrationStatus = '未接入'
  form.serviceTypes = ''
  form.apiEndpointHint = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: LogisticsCarrier) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    name: row.name,
    code: row.code,
    integrationStatus: row.integrationStatus,
    serviceTypes: row.serviceTypes,
    apiEndpointHint: row.apiEndpointHint,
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

async function onDelete(row: LogisticsCarrier) {
  await ElMessageBox.confirm(`确定删除承运商「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: LogisticsCarrier) {
  router.push(`/logistics/carriers/${row.id}`)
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
            placeholder="名称 / 编码 / 服务类型"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增物流商</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="code" label="对接编码" width="130" />
        <el-table-column prop="name" label="承运商" min-width="160" />
        <el-table-column prop="integrationStatus" label="对接状态" width="100" />
        <el-table-column prop="serviceTypes" label="服务产品" min-width="160" />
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
      :title="isEdit ? '编辑物流商' : '新增物流商'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="承运商名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="对接编码" prop="code">
          <el-input v-model="form.code" :disabled="isEdit" placeholder="如 DHL-EXP" />
        </el-form-item>
        <el-form-item label="对接状态" prop="integrationStatus">
          <el-select v-model="form.integrationStatus" style="width: 100%">
            <el-option label="已对接" value="已对接" />
            <el-option label="调试中" value="调试中" />
            <el-option label="未接入" value="未接入" />
          </el-select>
        </el-form-item>
        <el-form-item label="服务产品" prop="serviceTypes">
          <el-input v-model="form.serviceTypes" placeholder="经济 / 标准 / 加急 等" />
        </el-form-item>
        <el-form-item label="接口地址（脱敏）" prop="apiEndpointHint">
          <el-input v-model="form.apiEndpointHint" type="textarea" :rows="2" />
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
