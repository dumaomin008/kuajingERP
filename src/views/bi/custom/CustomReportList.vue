<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { BiCustomReport } from '@/types/bi'
import { customReportStore } from '@/stores/bi/customReportStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = customReportStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<BiCustomReport, 'id' | 'updatedAt'>>({
  name: '',
  dimensions: '',
  metrics: '',
  chartType: '表格',
  visibility: '私有',
  owner: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入报表名称', trigger: 'blur' }],
  dimensions: [{ required: true, message: '请输入维度（逗号分隔）', trigger: 'blur' }],
  metrics: [{ required: true, message: '请输入指标（逗号分隔）', trigger: 'blur' }],
  owner: [{ required: true, message: '请输入所有者', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.dimensions.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.name = ''
  form.dimensions = ''
  form.metrics = ''
  form.chartType = '表格'
  form.visibility = '私有'
  form.owner = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: BiCustomReport) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    name: row.name,
    dimensions: row.dimensions,
    metrics: row.metrics,
    chartType: row.chartType,
    visibility: row.visibility,
    owner: row.owner,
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

async function onDelete(row: BiCustomReport) {
  await ElMessageBox.confirm(`确定删除自定义报表「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: BiCustomReport) {
  router.push(`/bi/custom/${row.id}`)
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
            placeholder="名称 / 维度 / 所有者"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增自定义报表</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="name" label="名称" min-width="160" />
        <el-table-column prop="chartType" label="图表" width="88" />
        <el-table-column prop="visibility" label="可见范围" width="100" />
        <el-table-column prop="owner" label="所有者" width="120" />
        <el-table-column prop="updatedAt" label="更新时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情 / 预览</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑自定义报表' : '新增自定义报表'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="维度" prop="dimensions">
          <el-input v-model="form.dimensions" type="textarea" :rows="2" placeholder="如：类目, 平台, 店铺" />
        </el-form-item>
        <el-form-item label="指标" prop="metrics">
          <el-input v-model="form.metrics" type="textarea" :rows="2" placeholder="如：订单量, 营收, 毛利" />
        </el-form-item>
        <el-form-item label="图表类型" prop="chartType">
          <el-select v-model="form.chartType" style="width: 100%">
            <el-option label="表格" value="表格" />
            <el-option label="折线图" value="折线图" />
            <el-option label="柱图" value="柱图" />
            <el-option label="饼图" value="饼图" />
          </el-select>
        </el-form-item>
        <el-form-item label="可见范围" prop="visibility">
          <el-select v-model="form.visibility" style="width: 100%">
            <el-option label="私有" value="私有" />
            <el-option label="部门" value="部门" />
            <el-option label="全公司" value="全公司" />
          </el-select>
        </el-form-item>
        <el-form-item label="所有者" prop="owner">
          <el-input v-model="form.owner" />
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
