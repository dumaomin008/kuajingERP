<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ShippingQuote } from '@/types/logistics'
import { shippingQuoteStore } from '@/stores/logistics/shippingQuoteStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = shippingQuoteStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ShippingQuote, 'id' | 'updatedAt'>>({
  quoteNo: '',
  fromWarehouse: '',
  destCountry: 'BR',
  weightKg: 1,
  winnerCarrier: '',
  totalBrl: 0,
  etaDays: 7,
  status: '草稿',
})

const rules: FormRules = {
  quoteNo: [{ required: true, message: '请输入方案单号', trigger: 'blur' }],
  fromWarehouse: [{ required: true, message: '请输入始发仓', trigger: 'blur' }],
  destCountry: [{ required: true, message: '请输入目的国', trigger: 'blur' }],
  winnerCarrier: [{ required: true, message: '请输入优选承运商', trigger: 'blur' }],
  weightKg: [{ required: true, message: '请输入计费重', trigger: 'change' }],
  totalBrl: [{ required: true, message: '请输入金额', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.quoteNo.toLowerCase().includes(q) ||
      r.fromWarehouse.toLowerCase().includes(q) ||
      r.winnerCarrier.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.quoteNo = ''
  form.fromWarehouse = ''
  form.destCountry = 'BR'
  form.weightKg = 1
  form.winnerCarrier = ''
  form.totalBrl = 0
  form.etaDays = 7
  form.status = '草稿'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ShippingQuote) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    quoteNo: row.quoteNo,
    fromWarehouse: row.fromWarehouse,
    destCountry: row.destCountry,
    weightKg: row.weightKg,
    winnerCarrier: row.winnerCarrier,
    totalBrl: row.totalBrl,
    etaDays: row.etaDays,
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

async function onDelete(row: ShippingQuote) {
  await ElMessageBox.confirm(`确定删除运费方案「${row.quoteNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ShippingQuote) {
  router.push(`/logistics/shipping-quote/${row.id}`)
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
            placeholder="方案号 / 仓库 / 承运商"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增运费方案</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="quoteNo" label="方案单号" min-width="140" />
        <el-table-column prop="fromWarehouse" label="始发仓" width="120" />
        <el-table-column prop="destCountry" label="目的国" width="88" />
        <el-table-column prop="weightKg" label="计费重(kg)" width="110">
          <template #default="{ row }">{{ row.weightKg.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="winnerCarrier" label="优选承运商" min-width="140" />
        <el-table-column prop="totalBrl" label="金额(BRL)" width="110">
          <template #default="{ row }">{{ row.totalBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="etaDays" label="时效(天)" width="96" />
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
      :title="isEdit ? '编辑运费方案' : '新增运费方案'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="方案单号" prop="quoteNo">
          <el-input v-model="form.quoteNo" :disabled="isEdit" placeholder="FQ-2026-xxxxx" />
        </el-form-item>
        <el-form-item label="始发仓" prop="fromWarehouse">
          <el-input v-model="form.fromWarehouse" />
        </el-form-item>
        <el-form-item label="目的国" prop="destCountry">
          <el-input v-model="form.destCountry" maxlength="2" show-word-limit />
        </el-form-item>
        <el-form-item label="计费重(kg)" prop="weightKg">
          <el-input-number v-model="form.weightKg" :min="0.01" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="优选承运商" prop="winnerCarrier">
          <el-input v-model="form.winnerCarrier" />
        </el-form-item>
        <el-form-item label="金额(BRL)" prop="totalBrl">
          <el-input-number v-model="form.totalBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="时效(天)" prop="etaDays">
          <el-input-number v-model="form.etaDays" :min="1" :max="90" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="已采用" value="已采用" />
            <el-option label="已过期" value="已过期" />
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
