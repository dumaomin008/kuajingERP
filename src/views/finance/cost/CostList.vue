<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { FinanceCost } from '@/types/finance'
import { costStore } from '@/stores/finance/costStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = costStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<FinanceCost, 'id' | 'updatedAt'>>({
  costCode: '',
  category: '运费',
  sourceRef: '',
  amountBrl: 0,
  allocOrderRef: '',
  status: '待核对',
  remark: '',
})

const rules: FormRules = {
  costCode: [{ required: true, message: '请输入成本单号', trigger: 'blur' }],
  category: [{ required: true, message: '请选择类别', trigger: 'change' }],
  sourceRef: [{ required: true, message: '请输入来源单号', trigger: 'blur' }],
  amountBrl: [{ required: true, message: '请输入金额', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.costCode.toLowerCase().includes(q) ||
      r.sourceRef.toLowerCase().includes(q) ||
      r.allocOrderRef.toLowerCase().includes(q) ||
      r.remark.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.costCode = ''
  form.category = '运费'
  form.sourceRef = ''
  form.amountBrl = 0
  form.allocOrderRef = ''
  form.status = '待核对'
  form.remark = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: FinanceCost) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    costCode: row.costCode,
    category: row.category,
    sourceRef: row.sourceRef,
    amountBrl: row.amountBrl,
    allocOrderRef: row.allocOrderRef,
    status: row.status,
    remark: row.remark,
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

async function onDelete(row: FinanceCost) {
  await ElMessageBox.confirm(`确定删除成本「${row.costCode}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: FinanceCost) {
  router.push(`/finance/cost/${row.id}`)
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
            placeholder="成本单号 / 来源 / 分摊订单"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增成本记录</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="costCode" label="成本单号" min-width="130" />
        <el-table-column prop="category" label="类别" width="100" />
        <el-table-column prop="sourceRef" label="来源单号" min-width="120" />
        <el-table-column prop="amountBrl" label="金额(BRL)" width="120">
          <template #default="{ row }">{{ row.amountBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="allocOrderRef" label="分摊订单" min-width="120" />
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
      :title="isEdit ? '编辑成本记录' : '新增成本记录'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="成本单号" prop="costCode">
          <el-input v-model="form.costCode" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="类别" prop="category">
          <el-select v-model="form.category" style="width: 100%">
            <el-option label="运费" value="运费" />
            <el-option label="仓储" value="仓储" />
            <el-option label="操作费" value="操作费" />
            <el-option label="采购成本" value="采购成本" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源单号" prop="sourceRef">
          <el-input v-model="form.sourceRef" placeholder="运单 / 入库单 / PO 等" />
        </el-form-item>
        <el-form-item label="金额(BRL)" prop="amountBrl">
          <el-input-number v-model="form.amountBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="分摊订单" prop="allocOrderRef">
          <el-input v-model="form.allocOrderRef" placeholder="无则填 —" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待核对" value="待核对" />
            <el-option label="已归集" value="已归集" />
            <el-option label="已锁定" value="已锁定" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="2" />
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
