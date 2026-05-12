<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { SupplierPipeline } from '@/types/workflow'
import { supplierPipelineStore } from '@/stores/workflow/supplierPipelineStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = supplierPipelineStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<SupplierPipeline, 'id' | 'updatedAt'>>({
  supplierName: '',
  source: '1688',
  linkedSku: '',
  stage: '询价',
  quoteBrl: 0,
  sampleNote: '',
})

const rules: FormRules = {
  supplierName: [{ required: true, message: '请输入供应商', trigger: 'blur' }],
  linkedSku: [{ required: true, message: '请输入关联 SKU', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.supplierName.toLowerCase().includes(q) || r.linkedSku.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.supplierName = ''
  form.source = '1688'
  form.linkedSku = ''
  form.stage = '询价'
  form.quoteBrl = 0
  form.sampleNote = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: SupplierPipeline) {
  isEdit.value = true
  editingId.value = row.id
  form.supplierName = row.supplierName
  form.source = row.source
  form.linkedSku = row.linkedSku
  form.stage = row.stage
  form.quoteBrl = row.quoteBrl
  form.sampleNote = row.sampleNote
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

async function onDelete(row: SupplierPipeline) {
  await ElMessageBox.confirm(`删除「${row.supplierName}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: SupplierPipeline) {
  router.push(`/product-procurement/supplier-pipeline/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="供应商 / SKU" style="max-width: 260px" />
        <el-button type="primary" @click="openCreate">新建供应商线索</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="supplierName" label="供应商" min-width="140" />
        <el-table-column prop="source" label="来源" width="100" />
        <el-table-column prop="linkedSku" label="关联 SKU" width="120" />
        <el-table-column prop="stage" label="阶段" width="100" />
        <el-table-column prop="quoteBrl" label="报价(BRL)" width="110" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑线索' : '新建供应商线索'" width="520px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px">
        <el-form-item label="供应商" prop="supplierName">
          <el-input v-model="form.supplierName" />
        </el-form-item>
        <el-form-item label="来源">
          <el-select v-model="form.source" style="width: 100%">
            <el-option label="1688" value="1688" />
            <el-option label="展会" value="展会" />
            <el-option label="推荐" value="推荐" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="关联 SKU" prop="linkedSku">
          <el-input v-model="form.linkedSku" />
        </el-form-item>
        <el-form-item label="阶段">
          <el-select v-model="form.stage" style="width: 100%">
            <el-option label="询价" value="询价" />
            <el-option label="拿样" value="拿样" />
            <el-option label="比价" value="比价" />
            <el-option label="已入围" value="已入围" />
            <el-option label="已淘汰" value="已淘汰" />
          </el-select>
        </el-form-item>
        <el-form-item label="报价 BRL">
          <el-input-number v-model="form.quoteBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="样品/备注">
          <el-input v-model="form.sampleNote" type="textarea" :rows="3" />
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
