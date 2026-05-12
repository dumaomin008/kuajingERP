<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { InventoryMaster } from '@/types/data-center'
import { inventoryMasterStore } from '@/stores/dataCenter/inventoryMasterStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = inventoryMasterStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<InventoryMaster, 'id' | 'updatedAt'>>({
  sku: '',
  warehouseName: '',
  qty: 0,
  reservedQty: 0,
  isVirtual: false,
})

const rules: FormRules = {
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  warehouseName: [{ required: true, message: '请输入仓库', trigger: 'blur' }],
  qty: [{ required: true, message: '请输入在库数量', trigger: 'change' }],
  reservedQty: [{ required: true, message: '请输入预留数量', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.sku.toLowerCase().includes(q) ||
      r.warehouseName.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.sku = ''
  form.warehouseName = ''
  form.qty = 0
  form.reservedQty = 0
  form.isVirtual = false
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: InventoryMaster) {
  isEdit.value = true
  editingId.value = row.id
  form.sku = row.sku
  form.warehouseName = row.warehouseName
  form.qty = row.qty
  form.reservedQty = row.reservedQty
  form.isVirtual = row.isVirtual
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (form.reservedQty > form.qty) {
    ElMessage.warning('预留数量不能大于在库数量')
    return
  }
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存修改')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: InventoryMaster) {
  await ElMessageBox.confirm(
    `确定删除「${row.warehouseName}」下 SKU ${row.sku} 的库存主数据吗？`,
    '删除确认',
    { type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消' },
  )
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: InventoryMaster) {
  router.push(`/data-center/inventory-master/${row.id}`)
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
            placeholder="SKU / 仓库"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增库存主数据</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="sku" label="SKU" min-width="120" />
        <el-table-column prop="warehouseName" label="仓库" min-width="140" />
        <el-table-column prop="qty" label="在库" width="88" />
        <el-table-column prop="reservedQty" label="预留" width="88" />
        <el-table-column prop="isVirtual" label="虚拟仓" width="92">
          <template #default="{ row }">
            <el-tag :type="row.isVirtual ? 'warning' : 'success'" size="small">
              {{ row.isVirtual ? '是' : '否' }}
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
      :title="isEdit ? '编辑库存主数据' : '新增库存主数据'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="104px">
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouseName">
          <el-input v-model="form.warehouseName" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="在库数量" prop="qty">
          <el-input-number v-model="form.qty" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="预留数量" prop="reservedQty">
          <el-input-number v-model="form.reservedQty" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="虚拟仓" prop="isVirtual">
          <el-switch v-model="form.isVirtual" />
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
