<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { InboundOrder } from '@/types/warehouse'
import { inboundStore } from '@/stores/warehouse/inboundStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = inboundStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<InboundOrder, 'id' | 'updatedAt'>>({
  inboundNo: '',
  bizType: '采购入库',
  warehouseCode: '',
  relatedNo: '',
  sku: '',
  qty: 1,
  status: '待收货',
})

const rules: FormRules = {
  inboundNo: [{ required: true, message: '请输入入库单号', trigger: 'blur' }],
  warehouseCode: [{ required: true, message: '请输入仓库编码', trigger: 'blur' }],
  relatedNo: [{ required: true, message: '请输入关联单号', trigger: 'blur' }],
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  qty: [{ required: true, message: '请输入数量', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.inboundNo.toLowerCase().includes(q) ||
      r.sku.toLowerCase().includes(q) ||
      r.relatedNo.toLowerCase().includes(q) ||
      r.warehouseCode.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.inboundNo = ''
  form.bizType = '采购入库'
  form.warehouseCode = ''
  form.relatedNo = ''
  form.sku = ''
  form.qty = 1
  form.status = '待收货'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: InboundOrder) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    inboundNo: row.inboundNo,
    bizType: row.bizType,
    warehouseCode: row.warehouseCode,
    relatedNo: row.relatedNo,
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

async function onDelete(row: InboundOrder) {
  await ElMessageBox.confirm(`确定删除入库单「${row.inboundNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: InboundOrder) {
  router.push(`/warehouse/inbound/${row.id}`)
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
            placeholder="入库单 / SKU / 关联单 / 仓"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增入库单</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="inboundNo" label="入库单号" min-width="130" />
        <el-table-column prop="bizType" label="业务类型" width="110" />
        <el-table-column prop="warehouseCode" label="仓库" width="100" />
        <el-table-column prop="relatedNo" label="关联单号" min-width="120" />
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
      :title="isEdit ? '编辑入库单' : '新增入库单'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="入库单号" prop="inboundNo">
          <el-input v-model="form.inboundNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="业务类型" prop="bizType">
          <el-select v-model="form.bizType" style="width: 100%">
            <el-option label="采购入库" value="采购入库" />
            <el-option label="调拨入库" value="调拨入库" />
            <el-option label="退货入库" value="退货入库" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库编码" prop="warehouseCode">
          <el-input v-model="form.warehouseCode" />
        </el-form-item>
        <el-form-item label="关联单号" prop="relatedNo">
          <el-input v-model="form.relatedNo" placeholder="PO / TR / RMA 等" />
        </el-form-item>
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="数量" prop="qty">
          <el-input-number v-model="form.qty" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待收货" value="待收货" />
            <el-option label="已上架" value="已上架" />
            <el-option label="已关闭" value="已关闭" />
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
