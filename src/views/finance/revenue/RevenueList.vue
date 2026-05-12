<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { FinanceRevenue } from '@/types/finance'
import { revenueStore } from '@/stores/finance/revenueStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = revenueStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<FinanceRevenue, 'id' | 'updatedAt'>>({
  orderRef: '',
  platform: 'Amazon',
  grossBrl: 0,
  commissionBrl: 0,
  adsSpendBrl: 0,
  netProfitBrl: 0,
  periodMonth: '',
})

const rules: FormRules = {
  orderRef: [{ required: true, message: '请输入订单/结算参考号', trigger: 'blur' }],
  platform: [{ required: true, message: '请选择平台', trigger: 'change' }],
  periodMonth: [{ required: true, message: '请输入账期（YYYY-MM）', trigger: 'blur' }],
  grossBrl: [{ required: true, message: '请输入流水', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.orderRef.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      r.periodMonth.includes(q),
  )
})

function resetForm() {
  const m = new Date()
  const ym = `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`
  form.orderRef = ''
  form.platform = 'Amazon'
  form.grossBrl = 0
  form.commissionBrl = 0
  form.adsSpendBrl = 0
  form.netProfitBrl = 0
  form.periodMonth = ym
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: FinanceRevenue) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    orderRef: row.orderRef,
    platform: row.platform,
    grossBrl: row.grossBrl,
    commissionBrl: row.commissionBrl,
    adsSpendBrl: row.adsSpendBrl,
    netProfitBrl: row.netProfitBrl,
    periodMonth: row.periodMonth,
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

async function onDelete(row: FinanceRevenue) {
  await ElMessageBox.confirm(`确定删除营收记录「${row.orderRef}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: FinanceRevenue) {
  router.push(`/finance/revenue/${row.id}`)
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
            placeholder="订单参考 / 平台 / 账期"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增营收记录</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="orderRef" label="订单/结算参考" min-width="150" />
        <el-table-column prop="platform" label="平台" width="110" />
        <el-table-column prop="periodMonth" label="账期" width="100" />
        <el-table-column prop="grossBrl" label="流水(BRL)" width="120">
          <template #default="{ row }">{{ row.grossBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="commissionBrl" label="佣金" width="100">
          <template #default="{ row }">{{ row.commissionBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="adsSpendBrl" label="广告" width="100">
          <template #default="{ row }">{{ row.adsSpendBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="netProfitBrl" label="净利(BRL)" width="120">
          <template #default="{ row }">{{ row.netProfitBrl.toFixed(2) }}</template>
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
      :title="isEdit ? '编辑营收记录' : '新增营收记录'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="订单/结算参考" prop="orderRef">
          <el-input v-model="form.orderRef" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="平台" prop="platform">
          <el-select v-model="form.platform" style="width: 100%">
            <el-option label="Amazon" value="Amazon" />
            <el-option label="eBay" value="eBay" />
            <el-option label="Shopify" value="Shopify" />
            <el-option label="Mercado Livre" value="Mercado Livre" />
          </el-select>
        </el-form-item>
        <el-form-item label="账期 YYYY-MM" prop="periodMonth">
          <el-input v-model="form.periodMonth" placeholder="2026-05" />
        </el-form-item>
        <el-form-item label="流水(BRL)" prop="grossBrl">
          <el-input-number v-model="form.grossBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="佣金(BRL)" prop="commissionBrl">
          <el-input-number v-model="form.commissionBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="广告(BRL)" prop="adsSpendBrl">
          <el-input-number v-model="form.adsSpendBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="净利(BRL)" prop="netProfitBrl">
          <el-input-number v-model="form.netProfitBrl" :precision="2" style="width: 100%" />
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
