<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { OnlineShipment } from '@/types/logistics'
import { onlineShippingStore } from '@/stores/logistics/onlineShippingStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = onlineShippingStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<OnlineShipment, 'id' | 'updatedAt'>>({
  labelBatchNo: '',
  carrierName: '',
  platformOrderRef: '',
  trackingNo: '',
  shipStatus: '待打单',
})

const rules: FormRules = {
  labelBatchNo: [{ required: true, message: '请输入面单批次号', trigger: 'blur' }],
  carrierName: [{ required: true, message: '请输入承运商', trigger: 'blur' }],
  platformOrderRef: [{ required: true, message: '请输入平台订单引用', trigger: 'blur' }],
  shipStatus: [{ required: true, message: '请选择发货状态', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.labelBatchNo.toLowerCase().includes(q) ||
      r.platformOrderRef.toLowerCase().includes(q) ||
      r.carrierName.toLowerCase().includes(q) ||
      r.trackingNo.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.labelBatchNo = ''
  form.carrierName = ''
  form.platformOrderRef = ''
  form.trackingNo = ''
  form.shipStatus = '待打单'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: OnlineShipment) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    labelBatchNo: row.labelBatchNo,
    carrierName: row.carrierName,
    platformOrderRef: row.platformOrderRef,
    trackingNo: row.trackingNo,
    shipStatus: row.shipStatus,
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

async function onDelete(row: OnlineShipment) {
  await ElMessageBox.confirm(`确定删除发货批次「${row.labelBatchNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: OnlineShipment) {
  router.push(`/logistics/online-shipping/${row.id}`)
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
            placeholder="批次 / 订单 / 运单 / 承运商"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增发货批次</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="labelBatchNo" label="面单批次" min-width="150" />
        <el-table-column prop="carrierName" label="承运商" min-width="140" />
        <el-table-column prop="platformOrderRef" label="平台订单" min-width="130" />
        <el-table-column prop="trackingNo" label="运单号" min-width="130">
          <template #default="{ row }">{{ row.trackingNo || '—' }}</template>
        </el-table-column>
        <el-table-column prop="shipStatus" label="状态" width="100" />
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
      :title="isEdit ? '编辑发货批次' : '新增发货批次'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="面单批次号" prop="labelBatchNo">
          <el-input v-model="form.labelBatchNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="承运商" prop="carrierName">
          <el-input v-model="form.carrierName" />
        </el-form-item>
        <el-form-item label="平台订单引用" prop="platformOrderRef">
          <el-input v-model="form.platformOrderRef" />
        </el-form-item>
        <el-form-item label="运单号" prop="trackingNo">
          <el-input v-model="form.trackingNo" placeholder="打单后回写" />
        </el-form-item>
        <el-form-item label="发货状态" prop="shipStatus">
          <el-select v-model="form.shipStatus" style="width: 100%">
            <el-option label="待打单" value="待打单" />
            <el-option label="已打单" value="已打单" />
            <el-option label="已揽收" value="已揽收" />
            <el-option label="异常" value="异常" />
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
