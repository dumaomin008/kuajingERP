<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { RmaRecord } from '@/types/service'
import { rmaStore } from '@/stores/service/rmaStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = rmaStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<RmaRecord, 'id' | 'updatedAt'>>({
  rmaNo: '',
  relatedOrderId: '',
  sku: '',
  reason: '',
  status: '待审核',
  refundAmountBrl: 0,
})

const rules: FormRules = {
  rmaNo: [{ required: true, message: '请输入 RMA 单号', trigger: 'blur' }],
  relatedOrderId: [{ required: true, message: '请输入关联订单号', trigger: 'blur' }],
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  reason: [{ required: true, message: '请输入退货原因', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.rmaNo.toLowerCase().includes(q) ||
      r.relatedOrderId.toLowerCase().includes(q) ||
      r.sku.toLowerCase().includes(q) ||
      r.reason.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.rmaNo = ''
  form.relatedOrderId = ''
  form.sku = ''
  form.reason = ''
  form.status = '待审核'
  form.refundAmountBrl = 0
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: RmaRecord) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    rmaNo: row.rmaNo,
    relatedOrderId: row.relatedOrderId,
    sku: row.sku,
    reason: row.reason,
    status: row.status,
    refundAmountBrl: row.refundAmountBrl,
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

async function onDelete(row: RmaRecord) {
  await ElMessageBox.confirm(`确定删除退货单「${row.rmaNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: RmaRecord) {
  router.push(`/service/rma/${row.id}`)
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
            placeholder="RMA / 订单号 / SKU / 原因"
            style="max-width: 300px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增退货退款单</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="rmaNo" label="RMA 单号" min-width="130" />
        <el-table-column prop="relatedOrderId" label="关联订单" min-width="140" />
        <el-table-column prop="sku" label="SKU" min-width="120" />
        <el-table-column prop="reason" label="原因" min-width="120" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="refundAmountBrl" label="退款额(BRL)" width="120">
          <template #default="{ row }">{{ row.refundAmountBrl.toFixed(2) }}</template>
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
      :title="isEdit ? '编辑退货退款单' : '新增退货退款单'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="RMA 单号" prop="rmaNo">
          <el-input v-model="form.rmaNo" :disabled="isEdit" placeholder="如 RMA-2026-2003" />
        </el-form-item>
        <el-form-item label="关联订单号" prop="relatedOrderId">
          <el-input v-model="form.relatedOrderId" />
        </el-form-item>
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="退货原因" prop="reason">
          <el-input v-model="form.reason" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待审核" value="待审核" />
            <el-option label="待退货" value="待退货" />
            <el-option label="已收货" value="已收货" />
            <el-option label="已退款" value="已退款" />
            <el-option label="已拒绝" value="已拒绝" />
          </el-select>
        </el-form-item>
        <el-form-item label="退款额(BRL)" prop="refundAmountBrl">
          <el-input-number v-model="form.refundAmountBrl" :min="0" :precision="2" style="width: 100%" />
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
