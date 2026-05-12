<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ServiceTicket } from '@/types/service'
import { ticketStore } from '@/stores/service/ticketStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = ticketStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ServiceTicket, 'id' | 'updatedAt'>>({
  ticketNo: '',
  channel: 'Amazon',
  subject: '',
  customerName: '',
  status: '待受理',
  priority: '中',
  assignee: '',
  relatedOrderId: '',
})

const rules: FormRules = {
  ticketNo: [{ required: true, message: '请输入工单号', trigger: 'blur' }],
  subject: [{ required: true, message: '请输入主题', trigger: 'blur' }],
  customerName: [{ required: true, message: '请输入客户', trigger: 'blur' }],
  channel: [{ required: true, message: '请选择渠道', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.ticketNo.toLowerCase().includes(q) ||
      r.subject.toLowerCase().includes(q) ||
      r.customerName.toLowerCase().includes(q) ||
      r.channel.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.ticketNo = ''
  form.channel = 'Amazon'
  form.subject = ''
  form.customerName = ''
  form.status = '待受理'
  form.priority = '中'
  form.assignee = ''
  form.relatedOrderId = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ServiceTicket) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    ticketNo: row.ticketNo,
    channel: row.channel,
    subject: row.subject,
    customerName: row.customerName,
    status: row.status,
    priority: row.priority,
    assignee: row.assignee,
    relatedOrderId: row.relatedOrderId,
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

async function onDelete(row: ServiceTicket) {
  await ElMessageBox.confirm(`确定删除工单「${row.ticketNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ServiceTicket) {
  router.push(`/service/tickets/${row.id}`)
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
            placeholder="工单号 / 主题 / 客户 / 渠道"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增工单</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="ticketNo" label="工单号" min-width="130" />
        <el-table-column prop="channel" label="渠道" width="120" />
        <el-table-column prop="subject" label="主题" min-width="180" show-overflow-tooltip />
        <el-table-column prop="customerName" label="客户" min-width="120" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="priority" label="优先级" width="88" />
        <el-table-column prop="assignee" label="负责人" width="100" />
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
      :title="isEdit ? '编辑工单' : '新增工单'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="工单号" prop="ticketNo">
          <el-input v-model="form.ticketNo" :disabled="isEdit" placeholder="如 CS-2026-1003" />
        </el-form-item>
        <el-form-item label="渠道" prop="channel">
          <el-select v-model="form.channel" style="width: 100%">
            <el-option label="Amazon" value="Amazon" />
            <el-option label="eBay" value="eBay" />
            <el-option label="Shopify" value="Shopify" />
            <el-option label="Mercado Livre" value="Mercado Livre" />
            <el-option label="邮件" value="邮件" />
            <el-option label="站内信" value="站内信" />
          </el-select>
        </el-form-item>
        <el-form-item label="主题" prop="subject">
          <el-input v-model="form.subject" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="客户" prop="customerName">
          <el-input v-model="form.customerName" />
        </el-form-item>
        <el-form-item label="关联订单号" prop="relatedOrderId">
          <el-input v-model="form.relatedOrderId" placeholder="平台订单号（可选）" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待受理" value="待受理" />
            <el-option label="处理中" value="处理中" />
            <el-option label="待买家" value="待买家" />
            <el-option label="已关闭" value="已关闭" />
          </el-select>
        </el-form-item>
        <el-form-item label="优先级" prop="priority">
          <el-select v-model="form.priority" style="width: 100%">
            <el-option label="低" value="低" />
            <el-option label="中" value="中" />
            <el-option label="高" value="高" />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人" prop="assignee">
          <el-input v-model="form.assignee" placeholder="未分配可填 —" />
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
