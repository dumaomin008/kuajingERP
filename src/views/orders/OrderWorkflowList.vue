<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { OrderWorkflowTask } from '@/types/orders'
import { orderWorkflowStore } from '@/stores/orders/orderWorkflowStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = orderWorkflowStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<OrderWorkflowTask, 'id' | 'updatedAt'>>({
  platformOrderId: '',
  platform: 'Amazon',
  stage: '待审单',
  assignee: '',
  priority: '普通',
  remark: '',
})

const rules: FormRules = {
  platformOrderId: [{ required: true, message: '请输入平台订单号', trigger: 'blur' }],
  platform: [{ required: true, message: '请选择平台', trigger: 'change' }],
  stage: [{ required: true, message: '请选择环节', trigger: 'change' }],
  assignee: [{ required: true, message: '请输入处理人', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.platformOrderId.toLowerCase().includes(q) ||
      r.assignee.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      r.remark.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.platformOrderId = ''
  form.platform = 'Amazon'
  form.stage = '待审单'
  form.assignee = ''
  form.priority = '普通'
  form.remark = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: OrderWorkflowTask) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    platformOrderId: row.platformOrderId,
    platform: row.platform,
    stage: row.stage,
    assignee: row.assignee,
    priority: row.priority,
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

async function onDelete(row: OrderWorkflowTask) {
  await ElMessageBox.confirm(`确定删除流程任务「${row.platformOrderId}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: OrderWorkflowTask) {
  router.push(`/orders/workflow/${row.id}`)
}

function stageTagType(stage: OrderWorkflowTask['stage']) {
  const map: Record<OrderWorkflowTask['stage'], 'info' | 'warning' | 'primary' | 'success' | 'danger'> = {
    待审单: 'info',
    风控中: 'warning',
    待拣货: 'primary',
    待打单: 'primary',
    已发运: 'success',
    异常件: 'danger',
  }
  return map[stage]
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
            placeholder="订单号 / 处理人 / 平台 / 备注"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增流程任务</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="platformOrderId" label="平台订单号" min-width="150" />
        <el-table-column prop="platform" label="平台" width="120" />
        <el-table-column prop="stage" label="当前环节" width="100">
          <template #default="{ row }">
            <el-tag :type="stageTagType(row.stage)" size="small">{{ row.stage }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="assignee" label="处理人" width="100" />
        <el-table-column prop="priority" label="优先级" width="88">
          <template #default="{ row }">
            <el-tag :type="row.priority === '加急' ? 'danger' : 'info'" size="small" effect="plain">
              {{ row.priority }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="120" show-overflow-tooltip />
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
      :title="isEdit ? '编辑流程任务' : '新增流程任务'"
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
        <el-form-item label="当前环节" prop="stage">
          <el-select v-model="form.stage" style="width: 100%">
            <el-option label="待审单" value="待审单" />
            <el-option label="风控中" value="风控中" />
            <el-option label="待拣货" value="待拣货" />
            <el-option label="待打单" value="待打单" />
            <el-option label="已发运" value="已发运" />
            <el-option label="异常件" value="异常件" />
          </el-select>
        </el-form-item>
        <el-form-item label="处理人" prop="assignee">
          <el-input v-model="form.assignee" />
        </el-form-item>
        <el-form-item label="优先级" prop="priority">
          <el-radio-group v-model="form.priority">
            <el-radio value="普通">普通</el-radio>
            <el-radio value="加急">加急</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="异常说明、渠道要求等" />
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
