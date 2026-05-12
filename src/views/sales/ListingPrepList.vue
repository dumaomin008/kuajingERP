<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ListingPrepTask } from '@/types/business-flow'
import { listingPrepStore } from '@/stores/sales/listingPrepStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = listingPrepStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ListingPrepTask, 'id' | 'updatedAt'>>({
  sku: '',
  mediaStatus: '待拍摄',
  langsReady: '中文',
  priceDraftBrl: 0,
  stockPlanNote: '',
  status: '进行中',
})

const rules: FormRules = {
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter((r) => r.sku.toLowerCase().includes(q) || r.stockPlanNote.toLowerCase().includes(q))
})

function resetForm() {
  form.sku = ''
  form.mediaStatus = '待拍摄'
  form.langsReady = '中文'
  form.priceDraftBrl = 0
  form.stockPlanNote = ''
  form.status = '进行中'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ListingPrepTask) {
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

async function onDelete(row: ListingPrepTask) {
  await ElMessageBox.confirm(`确定删除 SKU「${row.sku}」的 Listing 准备任务吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ListingPrepTask) {
  router.push(`/sales/listing-prep/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="按 SKU 筛选" style="max-width: 260px" />
        <el-button type="primary" @click="openCreate">新增准备任务</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%">
        <el-table-column prop="sku" label="SKU" min-width="120" />
        <el-table-column prop="mediaStatus" label="素材" width="100" />
        <el-table-column prop="langsReady" label="语言" width="120" />
        <el-table-column prop="priceDraftBrl" label="预置价 (BRL)" width="130" />
        <el-table-column prop="status" label="状态" width="100" />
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
      :title="isEdit ? '编辑 Listing 准备' : '新增 Listing 准备'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="素材进度">
          <el-select v-model="form.mediaStatus" style="width: 100%">
            <el-option label="待拍摄" value="待拍摄" />
            <el-option label="剪辑中" value="剪辑中" />
            <el-option label="已定稿" value="已定稿" />
          </el-select>
        </el-form-item>
        <el-form-item label="多语言">
          <el-select v-model="form.langsReady" style="width: 100%">
            <el-option label="中文" value="中文" />
            <el-option label="中+英" value="中+英" />
            <el-option label="中+英+葡" value="中+英+葡" />
          </el-select>
        </el-form-item>
        <el-form-item label="预置价格">
          <el-input-number v-model="form.priceDraftBrl" :min="0" :step="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="备货计划">
          <el-input v-model="form.stockPlanNote" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="进行中" value="进行中" />
            <el-option label="可上架" value="可上架" />
            <el-option label="阻塞" value="阻塞" />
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
