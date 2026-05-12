<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { FirstMilePlan } from '@/types/workflow'
import { firstMilePlanStore } from '@/stores/workflow/firstMilePlanStore'

const router = useRouter()
const { list, create, update, remove } = firstMilePlanStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<FirstMilePlan, 'id' | 'updatedAt'>>({
  planNo: '',
  destCountry: 'BR',
  mode: '海运',
  skuSummary: '',
  cartonCount: 1,
  customsStatus: '未报关',
  etaDate: '',
  forwarderName: '',
  destWarehouseCode: '',
  volumeCbm: 0,
  grossWeightKg: 0,
  declareAmountUsd: 0,
  remark: '',
})

const rules: FormRules = {
  planNo: [{ required: true, message: '请输入计划号', trigger: 'blur' }],
  skuSummary: [{ required: true, message: '请输入 SKU 摘要', trigger: 'blur' }],
  etaDate: [{ required: true, message: '请选择 ETA', trigger: 'change' }],
  forwarderName: [{ required: true, message: '请输入货代', trigger: 'blur' }],
  destWarehouseCode: [{ required: true, message: '请输入目的仓编码', trigger: 'blur' }],
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

const filterText = ref('')
const statusTab = ref<string>('全部')

const customsAll = [
  '全部',
  '未报关',
  '已出口报关',
  '国际在途',
  '清关完成',
  '已入仓',
] as const

const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  let rows = list.value
  if (statusTab.value !== '全部') {
    rows = rows.filter((r) => r.customsStatus === statusTab.value)
  }
  if (!q) return rows
  return rows.filter(
    (r) =>
      r.planNo.toLowerCase().includes(q) ||
      r.skuSummary.toLowerCase().includes(q) ||
      r.forwarderName.toLowerCase().includes(q) ||
      r.destWarehouseCode.toLowerCase().includes(q),
  )
})

const stats = computed(() => {
  const rows = list.value
  return {
    n: rows.length,
    cbm: rows.reduce((a, r) => a + r.volumeCbm, 0),
    kg: rows.reduce((a, r) => a + r.grossWeightKg, 0),
    usd: rows.reduce((a, r) => a + r.declareAmountUsd, 0),
  }
})

function statusTagType(s: FirstMilePlan['customsStatus']) {
  const map: Record<FirstMilePlan['customsStatus'], 'info' | 'warning' | 'success' | 'primary'> = {
    未报关: 'info',
    已出口报关: 'warning',
    国际在途: 'primary',
    清关完成: 'success',
    已入仓: 'success',
  }
  return map[s]
}

function resetForm() {
  form.planNo = ''
  form.destCountry = 'BR'
  form.mode = '海运'
  form.skuSummary = ''
  form.cartonCount = 1
  form.customsStatus = '未报关'
  form.etaDate = todayStr()
  form.forwarderName = ''
  form.destWarehouseCode = ''
  form.volumeCbm = 0
  form.grossWeightKg = 0
  form.declareAmountUsd = 0
  form.remark = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: FirstMilePlan) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    planNo: row.planNo,
    destCountry: row.destCountry,
    mode: row.mode,
    skuSummary: row.skuSummary,
    cartonCount: row.cartonCount,
    customsStatus: row.customsStatus,
    etaDate: row.etaDate,
    forwarderName: row.forwarderName,
    destWarehouseCode: row.destWarehouseCode,
    volumeCbm: row.volumeCbm,
    grossWeightKg: row.grossWeightKg,
    declareAmountUsd: row.declareAmountUsd,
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

async function onDelete(row: FirstMilePlan) {
  await ElMessageBox.confirm(`删除「${row.planNo}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: FirstMilePlan) {
  router.push(`/first-mile/shipment-plans/${row.id}`)
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">头程发货计划</h1>
        <p class="erp-workset__sub">
          计划号、目的国与运输方式、SKU 组套、箱数与关务节点；扩展货代、目的仓、体积重与申报金额等头程台账字段，下钻查看全链路节点。
        </p>
      </div>
      <el-button type="primary" @click="openCreate">新建计划</el-button>
    </header>

    <div class="erp-stat-row">
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">在库计划数</span>
        <span class="erp-stat-card__value">{{ stats.n }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">体积合计 (CBM)</span>
        <span class="erp-stat-card__value">{{ stats.cbm.toFixed(1) }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">毛重合计 (kg)</span>
        <span class="erp-stat-card__value">{{ stats.kg.toLocaleString('pt-BR') }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">申报金额 Σ (USD)</span>
        <span class="erp-stat-card__value">{{ stats.usd.toLocaleString('en-US', { maximumFractionDigits: 0 }) }}</span>
      </div>
    </div>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-radio-group v-model="statusTab" size="small">
          <el-radio-button v-for="s in customsAll" :key="s" :label="s">{{ s }}</el-radio-button>
        </el-radio-group>
        <el-input v-model="filterText" clearable placeholder="计划号 / SKU 摘要 / 货代 / 目的仓" style="width: min(380px, 100%)" />
      </div>

      <el-table :data="filteredList" stripe class="erp-table" max-height="520">
        <el-table-column prop="planNo" label="计划号" min-width="140" fixed="left" />
        <el-table-column prop="destCountry" label="目的国" width="80" />
        <el-table-column prop="mode" label="运输方式" width="88" />
        <el-table-column prop="customsStatus" label="关务状态" width="108">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.customsStatus)" size="small" effect="light">
              {{ row.customsStatus }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="cartonCount" label="箱数" width="72" align="right" />
        <el-table-column prop="volumeCbm" label="体积(m³)" width="100" align="right">
          <template #default="{ row }">{{ row.volumeCbm.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="grossWeightKg" label="毛重(kg)" width="100" align="right">
          <template #default="{ row }">{{ row.grossWeightKg.toLocaleString('pt-BR') }}</template>
        </el-table-column>
        <el-table-column prop="declareAmountUsd" label="申报(USD)" width="112" align="right">
          <template #default="{ row }">{{ row.declareAmountUsd.toLocaleString('en-US') }}</template>
        </el-table-column>
        <el-table-column prop="forwarderName" label="货代" min-width="120" show-overflow-tooltip />
        <el-table-column prop="destWarehouseCode" label="目的仓" width="120" />
        <el-table-column prop="etaDate" label="ETA" width="108" />
        <el-table-column prop="skuSummary" label="SKU 摘要" min-width="160" show-overflow-tooltip />
        <el-table-column prop="updatedAt" label="更新" width="156" />
        <el-table-column label="操作" width="168" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑头程计划' : '新建头程计划'" width="600px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="计划号" prop="planNo">
          <el-input v-model="form.planNo" />
        </el-form-item>
        <el-form-item label="目的国">
          <el-input v-model="form.destCountry" maxlength="2" />
        </el-form-item>
        <el-form-item label="运输方式">
          <el-select v-model="form.mode" style="width: 100%">
            <el-option label="海运" value="海运" />
            <el-option label="空运" value="空运" />
            <el-option label="铁路" value="铁路" />
            <el-option label="多式" value="多式" />
          </el-select>
        </el-form-item>
        <el-form-item label="关务状态">
          <el-select v-model="form.customsStatus" style="width: 100%">
            <el-option label="未报关" value="未报关" />
            <el-option label="已出口报关" value="已出口报关" />
            <el-option label="国际在途" value="国际在途" />
            <el-option label="清关完成" value="清关完成" />
            <el-option label="已入仓" value="已入仓" />
          </el-select>
        </el-form-item>
        <el-form-item label="货代" prop="forwarderName">
          <el-input v-model="form.forwarderName" />
        </el-form-item>
        <el-form-item label="目的仓编码" prop="destWarehouseCode">
          <el-input v-model="form.destWarehouseCode" />
        </el-form-item>
        <el-form-item label="体积 CBM">
          <el-input-number v-model="form.volumeCbm" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="毛重 kg">
          <el-input-number v-model="form.grossWeightKg" :min="0" :precision="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="申报金额 USD">
          <el-input-number v-model="form.declareAmountUsd" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="箱数">
          <el-input-number v-model="form.cartonCount" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="ETA" prop="etaDate">
          <el-date-picker v-model="form.etaDate" type="date" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
        <el-form-item label="SKU 摘要" prop="skuSummary">
          <el-input v-model="form.skuSummary" type="textarea" :rows="2" />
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
