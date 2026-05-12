<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ProfitBoardSnapshot } from '@/types/operations'
import { profitBoardStore } from '@/stores/operations/profitBoardStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = profitBoardStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<ProfitBoardSnapshot, 'id' | 'updatedAt'>>({
  shopName: '',
  snapshotDate: '',
  ordersCount: 0,
  revenueBrl: 0,
  costBrl: 0,
  adSpendBrl: 0,
  profitBrl: 0,
  marginPct: 0,
  remark: '',
})

const rules: FormRules = {
  shopName: [{ required: true, message: '请输入店铺', trigger: 'blur' }],
  snapshotDate: [{ required: true, message: '请选择日期', trigger: 'change' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.shopName.toLowerCase().includes(q) ||
      r.snapshotDate.includes(q) ||
      r.remark.toLowerCase().includes(q),
  )
})

function syncDerived() {
  const rev = form.revenueBrl
  const cost = form.costBrl + form.adSpendBrl
  form.profitBrl = Math.round((rev - cost) * 100) / 100
  form.marginPct = rev > 0 ? Math.round((form.profitBrl / rev) * 1000) / 10 : 0
}

function resetForm() {
  const today = new Date().toISOString().slice(0, 10)
  form.shopName = ''
  form.snapshotDate = today
  form.ordersCount = 0
  form.revenueBrl = 0
  form.costBrl = 0
  form.adSpendBrl = 0
  form.profitBrl = 0
  form.marginPct = 0
  form.remark = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ProfitBoardSnapshot) {
  isEdit.value = true
  editingId.value = row.id
  form.shopName = row.shopName
  form.snapshotDate = row.snapshotDate
  form.ordersCount = row.ordersCount
  form.revenueBrl = row.revenueBrl
  form.costBrl = row.costBrl
  form.adSpendBrl = row.adSpendBrl
  form.profitBrl = row.profitBrl
  form.marginPct = row.marginPct
  form.remark = row.remark
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  syncDerived()
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: ProfitBoardSnapshot) {
  await ElMessageBox.confirm(`删除「${row.shopName} · ${row.snapshotDate}」快照？`, '确认', {
    type: 'warning',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ProfitBoardSnapshot) {
  router.push(`/operations/profit-board/${row.id}`)
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '利润看板' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-input v-model="filterText" clearable placeholder="店铺 / 日期 / 备注" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">新建快照</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="shopName" label="店铺" min-width="120" />
        <el-table-column prop="snapshotDate" label="日期" width="120" />
        <el-table-column prop="ordersCount" label="订单数" width="90" />
        <el-table-column prop="revenueBrl" label="营收(BRL)" width="120" />
        <el-table-column prop="costBrl" label="货本等(BRL)" width="120" />
        <el-table-column prop="adSpendBrl" label="广告(BRL)" width="100" />
        <el-table-column prop="profitBrl" label="利润(BRL)" width="110" />
        <el-table-column prop="marginPct" label="毛利率%" width="100" />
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

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑快照' : '新建利润快照'" width="560px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="店铺" prop="shopName">
          <el-input v-model="form.shopName" />
        </el-form-item>
        <el-form-item label="快照日期" prop="snapshotDate">
          <el-date-picker
            v-model="form.snapshotDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="订单数">
          <el-input-number v-model="form.ordersCount" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="营收 BRL">
          <el-input-number v-model="form.revenueBrl" :min="0" :precision="2" style="width: 100%" @change="syncDerived" />
        </el-form-item>
        <el-form-item label="货本等 BRL">
          <el-input-number v-model="form.costBrl" :min="0" :precision="2" style="width: 100%" @change="syncDerived" />
        </el-form-item>
        <el-form-item label="广告花费 BRL">
          <el-input-number v-model="form.adSpendBrl" :min="0" :precision="2" style="width: 100%" @change="syncDerived" />
        </el-form-item>
        <el-form-item label="利润 / 毛利率">
          <el-text>{{ form.profitBrl }} BRL · {{ form.marginPct }}%</el-text>
          <el-text type="info" size="small" style="margin-left: 8px">保存时按营收−货本−广告重算</el-text>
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
