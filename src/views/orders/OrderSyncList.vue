<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { OrderSyncRecord } from '@/types/orders'
import { orderSyncStore } from '@/stores/orders/orderSyncStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = orderSyncStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<OrderSyncRecord, 'id' | 'updatedAt' | 'lastSyncAt'>>({
  platform: 'Amazon',
  platformOrderId: '',
  buyerName: '',
  amountBrl: 0,
  orderStatus: '待付款',
})

const rules: FormRules = {
  platformOrderId: [{ required: true, message: '请输入平台订单号', trigger: 'blur' }],
  buyerName: [{ required: true, message: '请输入买家', trigger: 'blur' }],
  platform: [{ required: true, message: '请选择平台', trigger: 'change' }],
  amountBrl: [{ required: true, message: '请输入金额', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.platformOrderId.toLowerCase().includes(q) ||
      r.buyerName.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q),
  )
})

function nowStr() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ')
}

function resetForm() {
  form.platform = 'Amazon'
  form.platformOrderId = ''
  form.buyerName = ''
  form.amountBrl = 0
  form.orderStatus = '待付款'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: OrderSyncRecord) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    platform: row.platform,
    platformOrderId: row.platformOrderId,
    buyerName: row.buyerName,
    amountBrl: row.amountBrl,
    orderStatus: row.orderStatus,
  })
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  const t = nowStr()
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form, lastSyncAt: t })
    ElMessage.success('已保存修改')
  } else {
    create({ ...form, lastSyncAt: t })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: OrderSyncRecord) {
  await ElMessageBox.confirm(`确定删除同步记录「${row.platformOrderId}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: OrderSyncRecord) {
  router.push(`/orders/sync/${row.id}`)
}

function statusTagType(status: OrderSyncRecord['orderStatus']) {
  const map: Record<OrderSyncRecord['orderStatus'], 'info' | 'warning' | 'primary' | 'success' | 'danger'> = {
    待付款: 'warning',
    待发货: 'primary',
    已发货: 'info',
    已完成: 'success',
    已取消: 'danger',
  }
  return map[status]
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
            placeholder="订单号 / 买家 / 平台"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增同步记录</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="platformOrderId" label="平台订单号" min-width="150" />
        <el-table-column prop="platform" label="平台" width="120" />
        <el-table-column prop="buyerName" label="买家" min-width="120" />
        <el-table-column prop="amountBrl" label="金额(BRL)" width="120">
          <template #default="{ row }">{{ row.amountBrl.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="orderStatus" label="订单状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.orderStatus)" size="small">{{ row.orderStatus }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="lastSyncAt" label="最近同步" width="170" />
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
      :title="isEdit ? '编辑同步订单' : '新增同步订单'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="平台订单号" prop="platformOrderId">
          <el-input v-model="form.platformOrderId" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="平台" prop="platform">
          <el-select v-model="form.platform" style="width: 100%">
            <el-option label="Amazon" value="Amazon" />
            <el-option label="eBay" value="eBay" />
            <el-option label="Shopify" value="Shopify" />
            <el-option label="Mercado Livre" value="Mercado Livre" />
          </el-select>
        </el-form-item>
        <el-form-item label="买家" prop="buyerName">
          <el-input v-model="form.buyerName" />
        </el-form-item>
        <el-form-item label="金额(BRL)" prop="amountBrl">
          <el-input-number v-model="form.amountBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="订单状态" prop="orderStatus">
          <el-select v-model="form.orderStatus" style="width: 100%">
            <el-option label="待付款" value="待付款" />
            <el-option label="待发货" value="待发货" />
            <el-option label="已发货" value="已发货" />
            <el-option label="已完成" value="已完成" />
            <el-option label="已取消" value="已取消" />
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
