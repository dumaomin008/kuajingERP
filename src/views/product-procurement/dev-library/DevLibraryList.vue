<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { DevLibraryItem } from '@/types/data-center'
import { devLibraryStore } from '@/stores/productProcurement/devLibraryStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = devLibraryStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<DevLibraryItem, 'id' | 'updatedAt'>>({
  code: '',
  linkedSku: '',
  titleZh: '',
  titlePt: '',
  sourceLang: '中文源稿',
  status: '草稿',
  remark: '',
})

const rules: FormRules = {
  code: [{ required: true, message: '请输入资料编号', trigger: 'blur' }],
  linkedSku: [{ required: true, message: '请输入关联 SKU', trigger: 'blur' }],
  titleZh: [{ required: true, message: '请输入中文标题', trigger: 'blur' }],
  titlePt: [{ required: true, message: '请输入葡语标题', trigger: 'blur' }],
  sourceLang: [{ required: true, message: '请选择源稿语言', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.code.toLowerCase().includes(q) ||
      r.linkedSku.toLowerCase().includes(q) ||
      r.titleZh.toLowerCase().includes(q) ||
      r.titlePt.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.code = ''
  form.linkedSku = ''
  form.titleZh = ''
  form.titlePt = ''
  form.sourceLang = '中文源稿'
  form.status = '草稿'
  form.remark = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: DevLibraryItem) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    code: row.code,
    linkedSku: row.linkedSku,
    titleZh: row.titleZh,
    titlePt: row.titlePt,
    sourceLang: row.sourceLang,
    status: row.status,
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

async function onDelete(row: DevLibraryItem) {
  await ElMessageBox.confirm(`确定删除资料「${row.code}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: DevLibraryItem) {
  router.push(`/product-procurement/dev-library/${row.id}`)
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
            placeholder="编号 / SKU / 标题"
            style="max-width: 280px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增开发资料</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="code" label="资料编号" min-width="130" />
        <el-table-column prop="linkedSku" label="关联 SKU" min-width="120" />
        <el-table-column prop="titleZh" label="中文标题" min-width="140" show-overflow-tooltip />
        <el-table-column prop="titlePt" label="葡语标题" min-width="140" show-overflow-tooltip />
        <el-table-column prop="sourceLang" label="源稿" width="108" />
        <el-table-column prop="status" label="状态" width="88">
          <template #default="{ row }">
            <el-tag
              :type="row.status === '已刊登' ? 'success' : row.status === '已定稿' ? 'warning' : 'info'"
              size="small"
            >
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
      :title="isEdit ? '编辑开发资料' : '新增开发资料'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="108px">
        <el-form-item label="资料编号" prop="code">
          <el-input v-model="form.code" :disabled="isEdit" placeholder="如 DEV-2026-xxx" />
        </el-form-item>
        <el-form-item label="关联 SKU" prop="linkedSku">
          <el-input v-model="form.linkedSku" placeholder="对应产品主数据 SKU" />
        </el-form-item>
        <el-form-item label="中文标题" prop="titleZh">
          <el-input v-model="form.titleZh" />
        </el-form-item>
        <el-form-item label="葡语标题" prop="titlePt">
          <el-input v-model="form.titlePt" />
        </el-form-item>
        <el-form-item label="源稿语言" prop="sourceLang">
          <el-select v-model="form.sourceLang" style="width: 100%">
            <el-option label="中文源稿" value="中文源稿" />
            <el-option label="英文源稿" value="英文源稿" />
            <el-option label="葡语源稿" value="葡语源稿" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="草稿">草稿</el-radio>
            <el-radio value="已定稿">已定稿</el-radio>
            <el-radio value="已刊登">已刊登</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="2" />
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
