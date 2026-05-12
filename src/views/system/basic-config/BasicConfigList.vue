<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { BasicConfigItem } from '@/types/system'
import { basicConfigStore } from '@/stores/system/basicConfigStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = basicConfigStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<BasicConfigItem, 'id' | 'updatedAt'>>({
  domain: '',
  key: '',
  label: '',
  value: '',
  status: '草稿',
})

const rules: FormRules = {
  domain: [{ required: true, message: '请选择域', trigger: 'change' }],
  key: [{ required: true, message: '请输入配置键', trigger: 'blur' }],
  label: [{ required: true, message: '请输入显示名称', trigger: 'blur' }],
  value: [{ required: true, message: '请输入配置值', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.domain.toLowerCase().includes(q) ||
      r.key.toLowerCase().includes(q) ||
      r.label.toLowerCase().includes(q) ||
      r.value.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.domain = ''
  form.key = ''
  form.label = ''
  form.value = ''
  form.status = '草稿'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: BasicConfigItem) {
  isEdit.value = true
  editingId.value = row.id
  form.domain = row.domain
  form.key = row.key
  form.label = row.label
  form.value = row.value
  form.status = row.status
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
    ElMessage.success('已新增配置项')
  }
  dialogVisible.value = false
}

async function onDelete(row: BasicConfigItem) {
  await ElMessageBox.confirm(`确定删除配置「${row.label}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: BasicConfigItem) {
  router.push(`/system/basic-config/${row.id}`)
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
            placeholder="按域 / 键 / 标签 / 值筛选"
            style="max-width: 300px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增配置</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="domain" label="域" width="130" />
        <el-table-column prop="key" label="配置键" min-width="140" />
        <el-table-column prop="label" label="显示名称" min-width="140" />
        <el-table-column prop="value" label="值" min-width="120" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="88">
          <template #default="{ row }">
            <el-tag :type="row.status === '生效' ? 'success' : 'warning'" size="small">
              {{ row.status }}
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
      :title="isEdit ? '编辑基础配置' : '新增基础配置'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px">
        <el-form-item label="域" prop="domain">
          <el-select v-model="form.domain" placeholder="选择域" style="width: 100%">
            <el-option label="币种与汇率" value="币种与汇率" />
            <el-option label="税务" value="税务" />
            <el-option label="仓库" value="仓库" />
            <el-option label="物流" value="物流" />
            <el-option label="平台店铺" value="平台店铺" />
          </el-select>
        </el-form-item>
        <el-form-item label="配置键" prop="key">
          <el-input v-model="form.key" :disabled="isEdit" placeholder="大写下划线，如 DEFAULT_CURRENCY" />
        </el-form-item>
        <el-form-item label="显示名称" prop="label">
          <el-input v-model="form.label" />
        </el-form-item>
        <el-form-item label="值" prop="value">
          <el-input v-model="form.value" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="生效">生效</el-radio>
            <el-radio value="草稿">草稿</el-radio>
          </el-radio-group>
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
