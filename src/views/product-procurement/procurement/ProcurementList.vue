<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ProcurementOrder } from '@/types/data-center'
import { procurementStore } from '@/stores/productProcurement/procurementStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = procurementStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ProcurementOrder, 'id' | 'updatedAt'>>({
  poNo: '',
  supplierName: '',
  sku: '',
  qty: 1,
  unitCostBrl: 0,
  status: '草稿',
  expectedArrivalDate: '',
})

const rules: FormRules = {
  poNo: [{ required: true, message: '请输入采购单号', trigger: 'blur' }],
  supplierName: [{ required: true, message: '请输入供应商', trigger: 'blur' }],
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  qty: [{ required: true, message: '请输入数量', trigger: 'change' }],
  unitCostBrl: [{ required: true, message: '请输入单价', trigger: 'change' }],
  expectedArrivalDate: [{ required: true, message: '请选择预计到货', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.poNo.toLowerCase().includes(q) ||
      r.supplierName.toLowerCase().includes(q) ||
      r.sku.toLowerCase().includes(q),
  )
})

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function resetForm() {
  form.poNo = ''
  form.supplierName = ''
  form.sku = ''
  form.qty = 1
  form.unitCostBrl = 0
  form.status = '草稿'
  form.expectedArrivalDate = todayStr()
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ProcurementOrder) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    poNo: row.poNo,
    supplierName: row.supplierName,
    sku: row.sku,
    qty: row.qty,
    unitCostBrl: row.unitCostBrl,
    status: row.status,
    expectedArrivalDate: row.expectedArrivalDate,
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

async function onDelete(row: ProcurementOrder) {
  await ElMessageBox.confirm(`确定删除采购单「${row.poNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ProcurementOrder) {
  router.push(`/product-procurement/procurement/${row.id}`)
}

function totalBrl(row: ProcurementOrder) {
  return (row.qty * row.unitCostBrl).toFixed(2)
}

function statusTagType(s: ProcurementOrder['status']) {
  if (s === '已完成') return 'success'
  if (s === '在途' || s === '已下单') return 'warning'
  if (s === '已取消') return 'info'
  return 'primary'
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
            placeholder="采购单号 / 供应商 / SKU"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增采购单</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="poNo" label="采购单号" min-width="150" />
        <el-table-column prop="supplierName" label="供应商" min-width="140" show-overflow-tooltip />
        <el-table-column prop="sku" label="SKU" min-width="120" />
        <el-table-column prop="qty" label="数量" width="88" />
        <el-table-column prop="unitCostBrl" label="单价(BRL)" width="110">
          <template #default="{ row }">{{ row.unitCostBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="金额(BRL)" width="110">
          <template #default="{ row }">{{ totalBrl(row) }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="expectedArrivalDate" label="预计到货" width="120" />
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
      :title="isEdit ? '编辑采购单' : '新增采购单'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="采购单号" prop="poNo">
          <el-input v-model="form.poNo" :disabled="isEdit" placeholder="唯一单号" />
        </el-form-item>
        <el-form-item label="供应商" prop="supplierName">
          <el-input v-model="form.supplierName" />
        </el-form-item>
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="数量" prop="qty">
          <el-input-number v-model="form.qty" :min="1" :step="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="单价(BRL)" prop="unitCostBrl">
          <el-input-number v-model="form.unitCostBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="待审批" value="待审批" />
            <el-option label="已下单" value="已下单" />
            <el-option label="在途" value="在途" />
            <el-option label="已完成" value="已完成" />
            <el-option label="已取消" value="已取消" />
          </el-select>
        </el-form-item>
        <el-form-item label="预计到货" prop="expectedArrivalDate">
          <el-date-picker
            v-model="form.expectedArrivalDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
            style="width: 100%"
          />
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
