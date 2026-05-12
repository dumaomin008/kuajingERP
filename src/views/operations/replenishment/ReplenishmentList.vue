<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ReplenishmentLine } from '@/types/operations'
import { replenishmentStore } from '@/stores/operations/replenishmentStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = replenishmentStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<ReplenishmentLine, 'id' | 'updatedAt'>>({
  sku: '',
  channel: '',
  avgDailySales7d: 0,
  daysOfCover: 0,
  safetyStock: 0,
  onHandQty: 0,
  inTransitQty: 0,
  suggestPoQty: 0,
  status: '待确认',
  remark: '',
})

const rules: FormRules = {
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  channel: [{ required: true, message: '请输入渠道', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.sku.toLowerCase().includes(q) ||
      r.channel.toLowerCase().includes(q) ||
      r.remark.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.sku = ''
  form.channel = 'Amazon BR'
  form.avgDailySales7d = 0
  form.daysOfCover = 0
  form.safetyStock = 0
  form.onHandQty = 0
  form.inTransitQty = 0
  form.suggestPoQty = 0
  form.status = '待确认'
  form.remark = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ReplenishmentLine) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    sku: row.sku,
    channel: row.channel,
    avgDailySales7d: row.avgDailySales7d,
    daysOfCover: row.daysOfCover,
    safetyStock: row.safetyStock,
    onHandQty: row.onHandQty,
    inTransitQty: row.inTransitQty,
    suggestPoQty: row.suggestPoQty,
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
    ElMessage.success('已保存')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: ReplenishmentLine) {
  await ElMessageBox.confirm(`删除「${row.sku}」补货行？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ReplenishmentLine) {
  router.push(`/operations/replenishment/${row.id}`)
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '智能补货' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-input v-model="filterText" clearable placeholder="SKU / 渠道 / 备注" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">新建建议行</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="sku" label="SKU" min-width="120" />
        <el-table-column prop="channel" label="渠道" width="120" />
        <el-table-column prop="avgDailySales7d" label="7日均销" width="100" />
        <el-table-column prop="daysOfCover" label="覆盖天数" width="100" />
        <el-table-column prop="safetyStock" label="安全库存" width="100" />
        <el-table-column prop="onHandQty" label="在库" width="80" />
        <el-table-column prop="inTransitQty" label="在途" width="80" />
        <el-table-column prop="suggestPoQty" label="建议采购" width="100" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑补货建议' : '新建补货建议'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="渠道" prop="channel">
          <el-input v-model="form.channel" />
        </el-form-item>
        <el-form-item label="7 日均销">
          <el-input-number v-model="form.avgDailySales7d" :min="0" :precision="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="覆盖天数">
          <el-input-number v-model="form.daysOfCover" :min="0" :precision="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="安全库存">
          <el-input-number v-model="form.safetyStock" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="在库数量">
          <el-input-number v-model="form.onHandQty" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="在途数量">
          <el-input-number v-model="form.inTransitQty" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="建议采购量">
          <el-input-number v-model="form.suggestPoQty" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待确认" value="待确认" />
            <el-option label="已下单" value="已下单" />
            <el-option label="已忽略" value="已忽略" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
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

<style scoped></style>
