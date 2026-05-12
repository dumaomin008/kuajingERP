<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { TransferOrder } from '@/types/warehouse'
import { transferStore } from '@/stores/warehouse/transferStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = transferStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<TransferOrder, 'id' | 'updatedAt'>>({
  transferNo: '',
  fromWarehouse: '',
  toWarehouse: '',
  sku: '',
  qty: 1,
  status: '草稿',
})

const rules: FormRules = {
  transferNo: [{ required: true, message: '请输入调拨单号', trigger: 'blur' }],
  fromWarehouse: [{ required: true, message: '请输入调出仓', trigger: 'blur' }],
  toWarehouse: [{ required: true, message: '请输入调入仓', trigger: 'blur' }],
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  qty: [{ required: true, message: '请输入数量', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.transferNo.toLowerCase().includes(q) ||
      r.sku.toLowerCase().includes(q) ||
      r.fromWarehouse.toLowerCase().includes(q) ||
      r.toWarehouse.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.transferNo = ''
  form.fromWarehouse = ''
  form.toWarehouse = ''
  form.sku = ''
  form.qty = 1
  form.status = '草稿'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: TransferOrder) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    transferNo: row.transferNo,
    fromWarehouse: row.fromWarehouse,
    toWarehouse: row.toWarehouse,
    sku: row.sku,
    qty: row.qty,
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

async function onDelete(row: TransferOrder) {
  await ElMessageBox.confirm(`确定删除调拨单「${row.transferNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: TransferOrder) {
  router.push(`/warehouse/transfer/${row.id}`)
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
            placeholder="调拨单 / SKU / 调出 / 调入"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增调拨单</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="transferNo" label="调拨单号" min-width="130" />
        <el-table-column prop="fromWarehouse" label="调出仓" width="100" />
        <el-table-column prop="toWarehouse" label="调入仓" width="100" />
        <el-table-column prop="sku" label="SKU" min-width="120" />
        <el-table-column prop="qty" label="数量" width="80" />
        <el-table-column prop="status" label="状态" width="100" />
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
      :title="isEdit ? '编辑调拨单' : '新增调拨单'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="调拨单号" prop="transferNo">
          <el-input v-model="form.transferNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="调出仓" prop="fromWarehouse">
          <el-input v-model="form.fromWarehouse" placeholder="仓库编码" />
        </el-form-item>
        <el-form-item label="调入仓" prop="toWarehouse">
          <el-input v-model="form.toWarehouse" placeholder="仓库编码" />
        </el-form-item>
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="数量" prop="qty">
          <el-input-number v-model="form.qty" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="在途" value="在途" />
            <el-option label="已完成" value="已完成" />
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
