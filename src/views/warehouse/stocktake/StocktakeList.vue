<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { StocktakeDoc } from '@/types/warehouse'
import { stocktakeStore } from '@/stores/warehouse/stocktakeStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = stocktakeStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<StocktakeDoc, 'id' | 'updatedAt'>>({
  docNo: '',
  mode: '周期盘点',
  warehouseCode: '',
  status: '草稿',
  diffSkuCount: 0,
})

const rules: FormRules = {
  docNo: [{ required: true, message: '请输入盘点单号', trigger: 'blur' }],
  warehouseCode: [{ required: true, message: '请输入仓库编码', trigger: 'blur' }],
  diffSkuCount: [{ required: true, message: '请输入差异 SKU 数', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.docNo.toLowerCase().includes(q) ||
      r.warehouseCode.toLowerCase().includes(q) ||
      r.mode.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.docNo = ''
  form.mode = '周期盘点'
  form.warehouseCode = ''
  form.status = '草稿'
  form.diffSkuCount = 0
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: StocktakeDoc) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    docNo: row.docNo,
    mode: row.mode,
    warehouseCode: row.warehouseCode,
    status: row.status,
    diffSkuCount: row.diffSkuCount,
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

async function onDelete(row: StocktakeDoc) {
  await ElMessageBox.confirm(`确定删除盘点单「${row.docNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: StocktakeDoc) {
  router.push(`/warehouse/stocktake/${row.id}`)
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
            placeholder="单号 / 仓库 / 模式"
            style="max-width: 260px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增盘点单</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="docNo" label="盘点单号" min-width="140" />
        <el-table-column prop="mode" label="模式" width="110" />
        <el-table-column prop="warehouseCode" label="仓库" width="100" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="diffSkuCount" label="差异 SKU" width="100" />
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
      :title="isEdit ? '编辑盘点单' : '新增盘点单'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="盘点单号" prop="docNo">
          <el-input v-model="form.docNo" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="模式" prop="mode">
          <el-select v-model="form.mode" style="width: 100%">
            <el-option label="周期盘点" value="周期盘点" />
            <el-option label="动态盘点" value="动态盘点" />
            <el-option label="全盘" value="全盘" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库编码" prop="warehouseCode">
          <el-input v-model="form.warehouseCode" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="进行中" value="进行中" />
            <el-option label="已完成" value="已完成" />
          </el-select>
        </el-form-item>
        <el-form-item label="差异 SKU 数" prop="diffSkuCount">
          <el-input-number v-model="form.diffSkuCount" :min="0" style="width: 100%" />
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
