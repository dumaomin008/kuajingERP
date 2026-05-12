<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { FirstMileCustomsLeg } from '@/types/business-flow'
import { firstMileCustomsStore } from '@/stores/logistics/firstMileCustomsStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = firstMileCustomsStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<FirstMileCustomsLeg, 'id' | 'updatedAt'>>({
  batchNo: '',
  planNo: '',
  stage: '出口报关',
  forwarder: '',
  invoiceNo: '',
  dutyVatPaid: false,
  remark: '',
  status: '进行中',
})

const rules: FormRules = {
  batchNo: [{ required: true, message: '请输入批次号', trigger: 'blur' }],
  planNo: [{ required: true, message: '请输入关联计划号', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.batchNo.toLowerCase().includes(q) ||
      r.planNo.toLowerCase().includes(q) ||
      r.forwarder.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.batchNo = ''
  form.planNo = ''
  form.stage = '出口报关'
  form.forwarder = ''
  form.invoiceNo = ''
  form.dutyVatPaid = false
  form.remark = ''
  form.status = '进行中'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: FirstMileCustomsLeg) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, row)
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

async function onDelete(row: FirstMileCustomsLeg) {
  await ElMessageBox.confirm(`确定删除批次「${row.batchNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: FirstMileCustomsLeg) {
  router.push(`/logistics/first-mile-customs/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="按批次 / 计划 / 货代筛选" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">新增批次</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%">
        <el-table-column prop="batchNo" label="批次号" min-width="130" />
        <el-table-column prop="planNo" label="发货计划" min-width="130" />
        <el-table-column prop="stage" label="阶段" width="120" />
        <el-table-column prop="forwarder" label="货代" min-width="100" />
        <el-table-column prop="dutyVatPaid" label="关税增值税" width="110">
          <template #default="{ row }">
            <el-tag :type="row.dutyVatPaid ? 'success' : 'warning'" size="small">
              {{ row.dutyVatPaid ? '已缴' : '待缴' }}
            </el-tag>
          </template>
        </el-table-column>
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
      :title="isEdit ? '编辑报关/在途/清关' : '新增批次'"
      width="540px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="批次号" prop="batchNo">
          <el-input v-model="form.batchNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="发货计划号" prop="planNo">
          <el-input v-model="form.planNo" />
        </el-form-item>
        <el-form-item label="当前阶段">
          <el-select v-model="form.stage" style="width: 100%">
            <el-option label="出口报关" value="出口报关" />
            <el-option label="国际在途" value="国际在途" />
            <el-option label="目的国清关" value="目的国清关" />
            <el-option label="已入海外仓" value="已入海外仓" />
          </el-select>
        </el-form-item>
        <el-form-item label="货代">
          <el-input v-model="form.forwarder" />
        </el-form-item>
        <el-form-item label="发票号">
          <el-input v-model="form.invoiceNo" />
        </el-form-item>
        <el-form-item label="关税增值税已缴">
          <el-switch v-model="form.dutyVatPaid" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="进行中" value="进行中" />
            <el-option label="异常" value="异常" />
            <el-option label="已完成" value="已完成" />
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
</style>
