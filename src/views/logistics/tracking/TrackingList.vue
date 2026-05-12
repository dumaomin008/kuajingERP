<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { TrackingRecord } from '@/types/logistics'
import { trackingStore } from '@/stores/logistics/trackingStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = trackingStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<TrackingRecord, 'id' | 'updatedAt'>>({
  trackingNo: '',
  carrierName: '',
  destSummary: '',
  lastEvent: '',
  riskFlag: '正常',
})

const rules: FormRules = {
  trackingNo: [{ required: true, message: '请输入运单号', trigger: 'blur' }],
  carrierName: [{ required: true, message: '请输入承运商', trigger: 'blur' }],
  destSummary: [{ required: true, message: '请输入目的地摘要', trigger: 'blur' }],
  lastEvent: [{ required: true, message: '请输入最新节点', trigger: 'blur' }],
  riskFlag: [{ required: true, message: '请选择风险标记', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.trackingNo.toLowerCase().includes(q) ||
      r.carrierName.toLowerCase().includes(q) ||
      r.destSummary.toLowerCase().includes(q) ||
      r.lastEvent.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.trackingNo = ''
  form.carrierName = ''
  form.destSummary = ''
  form.lastEvent = ''
  form.riskFlag = '正常'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: TrackingRecord) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    trackingNo: row.trackingNo,
    carrierName: row.carrierName,
    destSummary: row.destSummary,
    lastEvent: row.lastEvent,
    riskFlag: row.riskFlag,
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

async function onDelete(row: TrackingRecord) {
  await ElMessageBox.confirm(`确定删除运单「${row.trackingNo}」的追踪记录吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: TrackingRecord) {
  router.push(`/logistics/tracking/${row.id}`)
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
            placeholder="运单 / 承运商 / 目的地 / 节点"
            style="max-width: 300px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增追踪记录</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="trackingNo" label="运单号" min-width="150" />
        <el-table-column prop="carrierName" label="承运商" min-width="140" />
        <el-table-column prop="destSummary" label="目的地" min-width="160" />
        <el-table-column prop="lastEvent" label="最新节点" min-width="200" show-overflow-tooltip />
        <el-table-column prop="riskFlag" label="风险" width="100">
          <template #default="{ row }">
            <el-tag
              :type="row.riskFlag === '正常' ? 'success' : row.riskFlag === '延误风险' ? 'warning' : 'danger'"
              size="small"
            >
              {{ row.riskFlag }}
            </el-tag>
          </template>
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
      :title="isEdit ? '编辑追踪记录' : '新增追踪记录'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="运单号" prop="trackingNo">
          <el-input v-model="form.trackingNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="承运商" prop="carrierName">
          <el-input v-model="form.carrierName" />
        </el-form-item>
        <el-form-item label="目的地摘要" prop="destSummary">
          <el-input v-model="form.destSummary" placeholder="城市 · CEP" />
        </el-form-item>
        <el-form-item label="最新节点" prop="lastEvent">
          <el-input v-model="form.lastEvent" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="风险标记" prop="riskFlag">
          <el-select v-model="form.riskFlag" style="width: 100%">
            <el-option label="正常" value="正常" />
            <el-option label="延误风险" value="延误风险" />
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
