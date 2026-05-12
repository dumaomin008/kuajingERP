<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { WarehouseLocation } from '@/types/warehouse'
import { warehouseLocationStore } from '@/stores/warehouse/warehouseLocationStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = warehouseLocationStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<WarehouseLocation, 'id' | 'updatedAt'>>({
  code: '',
  name: '',
  kind: '物理仓',
  city: '',
  zoneCount: 1,
  binCount: 0,
  status: '启用',
})

const rules: FormRules = {
  code: [{ required: true, message: '请输入仓库编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入仓库名称', trigger: 'blur' }],
  city: [{ required: true, message: '请输入所在城市', trigger: 'blur' }],
  zoneCount: [{ required: true, message: '请输入库区数', trigger: 'change' }],
  binCount: [{ required: true, message: '请输入库位数', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.code.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.city.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.code = ''
  form.name = ''
  form.kind = '物理仓'
  form.city = ''
  form.zoneCount = 1
  form.binCount = 0
  form.status = '启用'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: WarehouseLocation) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    code: row.code,
    name: row.name,
    kind: row.kind,
    city: row.city,
    zoneCount: row.zoneCount,
    binCount: row.binCount,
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

async function onDelete(row: WarehouseLocation) {
  await ElMessageBox.confirm(`确定删除仓库「${row.name}」(${row.code}) 吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: WarehouseLocation) {
  router.push(`/warehouse/locations/${row.id}`)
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
            placeholder="编码 / 名称 / 城市"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增仓库</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="code" label="编码" width="100" />
        <el-table-column prop="name" label="名称" min-width="140" />
        <el-table-column prop="kind" label="类型" width="100" />
        <el-table-column prop="city" label="城市" min-width="120" />
        <el-table-column prop="zoneCount" label="库区数" width="88" />
        <el-table-column prop="binCount" label="库位数" width="88" />
        <el-table-column prop="status" label="状态" width="88" />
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
      :title="isEdit ? '编辑仓库' : '新增仓库'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="仓库编码" prop="code">
          <el-input v-model="form.code" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="类型" prop="kind">
          <el-select v-model="form.kind" style="width: 100%">
            <el-option label="物理仓" value="物理仓" />
            <el-option label="逻辑仓" value="逻辑仓" />
          </el-select>
        </el-form-item>
        <el-form-item label="城市" prop="city">
          <el-input v-model="form.city" />
        </el-form-item>
        <el-form-item label="库区数" prop="zoneCount">
          <el-input-number v-model="form.zoneCount" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="库位数" prop="binCount">
          <el-input-number v-model="form.binCount" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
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
