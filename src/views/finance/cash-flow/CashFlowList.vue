<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { FinanceCashFlow } from '@/types/finance'
import { cashFlowStore } from '@/stores/finance/cashFlowStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = cashFlowStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<FinanceCashFlow, 'id' | 'updatedAt'>>({
  txnRef: '',
  account: 'PingPong',
  direction: '流入',
  amountBrl: 0,
  counterparty: '',
  summary: '',
  txnAt: '',
})

const rules: FormRules = {
  txnRef: [{ required: true, message: '请输入流水号', trigger: 'blur' }],
  account: [{ required: true, message: '请选择账户', trigger: 'change' }],
  direction: [{ required: true, message: '请选择方向', trigger: 'change' }],
  amountBrl: [{ required: true, message: '请输入金额', trigger: 'change' }],
  txnAt: [{ required: true, message: '请选择交易时间', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.txnRef.toLowerCase().includes(q) ||
      r.counterparty.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q) ||
      r.account.toLowerCase().includes(q),
  )
})

function resetForm() {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  form.txnRef = ''
  form.account = 'PingPong'
  form.direction = '流入'
  form.amountBrl = 0
  form.counterparty = ''
  form.summary = ''
  form.txnAt = d
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: FinanceCashFlow) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    txnRef: row.txnRef,
    account: row.account,
    direction: row.direction,
    amountBrl: row.amountBrl,
    counterparty: row.counterparty,
    summary: row.summary,
    txnAt: row.txnAt,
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

async function onDelete(row: FinanceCashFlow) {
  await ElMessageBox.confirm(`确定删除流水「${row.txnRef}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: FinanceCashFlow) {
  router.push(`/finance/cash-flow/${row.id}`)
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
            placeholder="流水号 / 账户 / 摘要 / 对手方"
            style="max-width: 300px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增流水</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="txnRef" label="流水号" min-width="150" />
        <el-table-column prop="account" label="账户" width="110" />
        <el-table-column prop="direction" label="方向" width="80" />
        <el-table-column prop="amountBrl" label="金额(BRL)" width="120">
          <template #default="{ row }">
            <span :class="row.direction === '流入' ? 'amt-in' : 'amt-out'">
              {{ row.direction === '流入' ? '+' : '-' }}{{ row.amountBrl.toFixed(2) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="counterparty" label="对手方" min-width="120" />
        <el-table-column prop="summary" label="摘要" min-width="120" show-overflow-tooltip />
        <el-table-column prop="txnAt" label="交易时间" width="170" />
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
      :title="isEdit ? '编辑流水' : '新增流水'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="流水号" prop="txnRef">
          <el-input v-model="form.txnRef" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="账户" prop="account">
          <el-select v-model="form.account" style="width: 100%">
            <el-option label="PingPong" value="PingPong" />
            <el-option label="Payoneer" value="Payoneer" />
            <el-option label="支付宝" value="支付宝" />
            <el-option label="本地银行" value="本地银行" />
          </el-select>
        </el-form-item>
        <el-form-item label="方向" prop="direction">
          <el-radio-group v-model="form.direction">
            <el-radio-button label="流入" />
            <el-radio-button label="流出" />
          </el-radio-group>
        </el-form-item>
        <el-form-item label="金额(BRL)" prop="amountBrl">
          <el-input-number v-model="form.amountBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="对手方" prop="counterparty">
          <el-input v-model="form.counterparty" />
        </el-form-item>
        <el-form-item label="摘要" prop="summary">
          <el-input v-model="form.summary" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="交易时间" prop="txnAt">
          <el-date-picker
            v-model="form.txnAt"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="选择时间"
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

.amt-in {
  color: var(--el-color-success);
  font-weight: 600;
}

.amt-out {
  color: var(--el-color-danger);
  font-weight: 600;
}
</style>
