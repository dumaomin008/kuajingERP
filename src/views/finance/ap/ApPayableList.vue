<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { FinancePayable } from '@/types/finance'
import { apPayableStore } from '@/stores/finance/apPayableStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = apPayableStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<FinancePayable, 'id' | 'updatedAt'>>({
  apNo: '',
  vendorName: '',
  billType: '采购货款',
  totalBrl: 0,
  paidBrl: 0,
  dueDate: '',
  status: '待付款',
})

const rules: FormRules = {
  apNo: [{ required: true, message: '请输入应付单号', trigger: 'blur' }],
  vendorName: [{ required: true, message: '请输入供应商/服务商', trigger: 'blur' }],
  dueDate: [{ required: true, message: '请选择到期日', trigger: 'change' }],
  totalBrl: [{ required: true, message: '请输入应付总额', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.apNo.toLowerCase().includes(q) ||
      r.vendorName.toLowerCase().includes(q) ||
      r.billType.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.apNo = ''
  form.vendorName = ''
  form.billType = '采购货款'
  form.totalBrl = 0
  form.paidBrl = 0
  form.dueDate = ''
  form.status = '待付款'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: FinancePayable) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    apNo: row.apNo,
    vendorName: row.vendorName,
    billType: row.billType,
    totalBrl: row.totalBrl,
    paidBrl: row.paidBrl,
    dueDate: row.dueDate,
    status: row.status,
  })
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (form.paidBrl > form.totalBrl) {
    ElMessage.warning('已付金额不能大于应付总额')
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

async function onDelete(row: FinancePayable) {
  await ElMessageBox.confirm(`确定删除应付「${row.apNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: FinancePayable) {
  router.push(`/finance/ap/${row.id}`)
}

function unpaid(row: FinancePayable) {
  return Math.max(0, row.totalBrl - row.paidBrl)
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
            placeholder="应付单号 / 供应商 / 类型"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增应付</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="apNo" label="应付单号" min-width="150" />
        <el-table-column prop="vendorName" label="供应商/服务商" min-width="140" />
        <el-table-column prop="billType" label="类型" width="100" />
        <el-table-column prop="totalBrl" label="应付(BRL)" width="120">
          <template #default="{ row }">{{ row.totalBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="paidBrl" label="已付" width="100">
          <template #default="{ row }">{{ row.paidBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column label="未付" width="100">
          <template #default="{ row }">{{ unpaid(row).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="dueDate" label="到期日" width="110" />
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
      :title="isEdit ? '编辑应付' : '新增应付'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="应付单号" prop="apNo">
          <el-input v-model="form.apNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="供应商" prop="vendorName">
          <el-input v-model="form.vendorName" />
        </el-form-item>
        <el-form-item label="账单类型" prop="billType">
          <el-select v-model="form.billType" style="width: 100%">
            <el-option label="采购货款" value="采购货款" />
            <el-option label="物流费用" value="物流费用" />
            <el-option label="服务费" value="服务费" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="应付总额" prop="totalBrl">
          <el-input-number v-model="form.totalBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="已付金额" prop="paidBrl">
          <el-input-number v-model="form.paidBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="到期日" prop="dueDate">
          <el-date-picker
            v-model="form.dueDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待审批" value="待审批" />
            <el-option label="待付款" value="待付款" />
            <el-option label="部分付款" value="部分付款" />
            <el-option label="已结清" value="已结清" />
            <el-option label="逾期" value="逾期" />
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
