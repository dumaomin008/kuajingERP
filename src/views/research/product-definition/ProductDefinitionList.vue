<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ProductDefinition } from '@/types/workflow'
import { productDefinitionStore } from '@/stores/workflow/productDefinitionStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = productDefinitionStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<ProductDefinition, 'id' | 'updatedAt'>>({
  conceptName: '',
  targetMarginPct: 20,
  estRetailBrl: 0,
  specSummary: '',
  differentiation: '',
  status: '草稿',
})

const rules: FormRules = {
  conceptName: [{ required: true, message: '请输入概念名', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter((r) => r.conceptName.toLowerCase().includes(q))
})

function resetForm() {
  form.conceptName = ''
  form.targetMarginPct = 20
  form.estRetailBrl = 0
  form.specSummary = ''
  form.differentiation = ''
  form.status = '草稿'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ProductDefinition) {
  isEdit.value = true
  editingId.value = row.id
  form.conceptName = row.conceptName
  form.targetMarginPct = row.targetMarginPct
  form.estRetailBrl = row.estRetailBrl
  form.specSummary = row.specSummary
  form.differentiation = row.differentiation
  form.status = row.status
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

async function onDelete(row: ProductDefinition) {
  await ElMessageBox.confirm(`删除「${row.conceptName}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ProductDefinition) {
  router.push(`/research/product-definition/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="按概念名筛选" style="max-width: 260px" />
        <el-button type="primary" @click="openCreate">新建定义</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="conceptName" label="产品概念" min-width="140" />
        <el-table-column prop="estRetailBrl" label="预估售价(BRL)" width="130" />
        <el-table-column prop="targetMarginPct" label="目标毛利%" width="110" />
        <el-table-column prop="status" label="状态" width="100" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑产品定义' : '新建产品定义'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="108px">
        <el-form-item label="概念名" prop="conceptName">
          <el-input v-model="form.conceptName" />
        </el-form-item>
        <el-form-item label="预估售价">
          <el-input-number v-model="form.estRetailBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="目标毛利%">
          <el-input-number v-model="form.targetMarginPct" :min="0" :max="99" style="width: 100%" />
        </el-form-item>
        <el-form-item label="规格摘要">
          <el-input v-model="form.specSummary" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="差异化">
          <el-input v-model="form.differentiation" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="评审中" value="评审中" />
            <el-option label="已锁定" value="已锁定" />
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
