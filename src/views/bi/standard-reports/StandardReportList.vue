<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { BiStandardReport } from '@/types/bi'
import { standardReportStore } from '@/stores/bi/standardReportStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = standardReportStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<BiStandardReport, 'id' | 'updatedAt'>>({
  code: '',
  name: '',
  category: '销售',
  schedule: '手动',
  owner: '',
  status: '启用',
  primaryMetric: '',
})

const rules: FormRules = {
  code: [{ required: true, message: '请输入报表编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入报表名称', trigger: 'blur' }],
  owner: [{ required: true, message: '请输入负责人', trigger: 'blur' }],
  primaryMetric: [{ required: true, message: '请输入主指标说明', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.code.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.code = ''
  form.name = ''
  form.category = '销售'
  form.schedule = '手动'
  form.owner = ''
  form.status = '启用'
  form.primaryMetric = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: BiStandardReport) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    code: row.code,
    name: row.name,
    category: row.category,
    schedule: row.schedule,
    owner: row.owner,
    status: row.status,
    primaryMetric: row.primaryMetric,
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

async function onDelete(row: BiStandardReport) {
  await ElMessageBox.confirm(`确定删除标准报表「${row.name}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: BiStandardReport) {
  router.push(`/bi/standard-reports/${row.id}`)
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
            placeholder="编码 / 名称 / 类目 / 负责人"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增标准报表</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="code" label="报表编码" min-width="130" />
        <el-table-column prop="name" label="名称" min-width="160" />
        <el-table-column prop="category" label="类目" width="88" />
        <el-table-column prop="schedule" label="调度" width="88" />
        <el-table-column prop="primaryMetric" label="主指标" min-width="120" />
        <el-table-column prop="owner" label="负责人" width="120" />
        <el-table-column prop="status" label="状态" width="80" />
        <el-table-column prop="updatedAt" label="更新时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情 / 下钻</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑标准报表' : '新增标准报表'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="报表编码" prop="code">
          <el-input v-model="form.code" :disabled="isEdit" placeholder="如 RPT-SALES-01" />
        </el-form-item>
        <el-form-item label="报表名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="业务类目" prop="category">
          <el-select v-model="form.category" style="width: 100%">
            <el-option label="销售" value="销售" />
            <el-option label="库存" value="库存" />
            <el-option label="利润" value="利润" />
            <el-option label="采购" value="采购" />
          </el-select>
        </el-form-item>
        <el-form-item label="调度频率" prop="schedule">
          <el-select v-model="form.schedule" style="width: 100%">
            <el-option label="手动" value="手动" />
            <el-option label="每日" value="每日" />
            <el-option label="每周" value="每周" />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人" prop="owner">
          <el-input v-model="form.owner" />
        </el-form-item>
        <el-form-item label="主指标" prop="primaryMetric">
          <el-input v-model="form.primaryMetric" placeholder="如 GMV、周转天数" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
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
