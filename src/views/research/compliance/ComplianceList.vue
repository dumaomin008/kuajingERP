<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ComplianceCheck } from '@/types/workflow'
import { complianceCheckStore } from '@/stores/workflow/complianceCheckStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = complianceCheckStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<ComplianceCheck, 'id' | 'updatedAt'>>({
  skuOrConcept: '',
  market: '巴西',
  anatelRequired: false,
  patentRisk: '低',
  taxDutyNote: '',
  certSummary: '',
  status: '待评估',
})

const rules: FormRules = {
  skuOrConcept: [{ required: true, message: '请输入 SKU 或概念', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter((r) => r.skuOrConcept.toLowerCase().includes(q))
})

function resetForm() {
  form.skuOrConcept = ''
  form.market = '巴西'
  form.anatelRequired = false
  form.patentRisk = '低'
  form.taxDutyNote = ''
  form.certSummary = ''
  form.status = '待评估'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ComplianceCheck) {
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
    ElMessage.success('已保存')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: ComplianceCheck) {
  await ElMessageBox.confirm(`删除「${row.skuOrConcept}」合规记录？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ComplianceCheck) {
  router.push(`/research/compliance-brazil/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="SKU / 概念" style="max-width: 240px" />
        <el-button type="primary" @click="openCreate">新建评估</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="skuOrConcept" label="SKU/概念" min-width="120" />
        <el-table-column prop="market" label="市场" width="88" />
        <el-table-column label="ANATEL" width="88">
          <template #default="{ row }">
            <el-tag :type="row.anatelRequired ? 'warning' : 'info'" size="small">
              {{ row.anatelRequired ? '需要' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="patentRisk" label="专利风险" width="100" />
        <el-table-column prop="status" label="结论" width="100" />
        <el-table-column prop="updatedAt" label="更新" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑合规' : '新建合规评估'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="SKU/概念" prop="skuOrConcept">
          <el-input v-model="form.skuOrConcept" />
        </el-form-item>
        <el-form-item label="目标市场">
          <el-input v-model="form.market" />
        </el-form-item>
        <el-form-item label="需 ANATEL">
          <el-switch v-model="form.anatelRequired" />
        </el-form-item>
        <el-form-item label="专利风险">
          <el-select v-model="form.patentRisk" style="width: 100%">
            <el-option label="低" value="低" />
            <el-option label="中" value="中" />
            <el-option label="高" value="高" />
          </el-select>
        </el-form-item>
        <el-form-item label="关税/增值税">
          <el-input v-model="form.taxDutyNote" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="认证摘要">
          <el-input v-model="form.certSummary" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待评估" value="待评估" />
            <el-option label="可通过" value="可通过" />
            <el-option label="需整改" value="需整改" />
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
