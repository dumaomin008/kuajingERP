<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ProductMaster } from '@/types/data-center'
import { DEMO_EYEWEAR_IMAGES, productMainImageSrc } from '@/constants/demoEyewear'
import { productMasterStore } from '@/stores/dataCenter/productMasterStore'

const router = useRouter()
const { list, create, update, remove } = productMasterStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ProductMaster, 'id' | 'updatedAt'>>({
  sku: '',
  msku: '',
  brand: '',
  nameZh: '',
  namePt: '',
  category: '',
  fnsku: '',
  mainImageUrl: '',
  sellableQty: 0,
  grossMarginPct: 0,
  status: '启用',
  saleStatus: '在售',
})

const rules: FormRules = {
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
  msku: [{ required: true, message: '请输入 MSKU', trigger: 'blur' }],
  nameZh: [{ required: true, message: '请输入中文名', trigger: 'blur' }],
  namePt: [{ required: true, message: '请输入葡语名', trigger: 'blur' }],
  category: [{ required: true, message: '请选择类目', trigger: 'change' }],
}

const filterSku = ref('')
const saleTab = ref<string>('全部')

const saleTabs = ['全部', '在售', '停售', '清仓'] as const

const filteredList = computed(() => {
  const q = filterSku.value.trim().toLowerCase()
  let rows = list.value
  if (saleTab.value !== '全部') {
    rows = rows.filter((r) => r.saleStatus === saleTab.value)
  }
  if (!q) return rows
  return rows.filter(
    (r) =>
      r.sku.toLowerCase().includes(q) ||
      r.msku.toLowerCase().includes(q) ||
      r.nameZh.toLowerCase().includes(q) ||
      r.namePt.toLowerCase().includes(q) ||
      r.brand.toLowerCase().includes(q) ||
      r.fnsku.toLowerCase().includes(q) ||
      r.mainImageUrl.toLowerCase().includes(q),
  )
})

const stats = computed(() => {
  const rows = list.value
  const qty = rows.reduce((a, r) => a + r.sellableQty, 0)
  const avgMargin =
    rows.length === 0 ? 0 : rows.reduce((a, r) => a + r.grossMarginPct, 0) / rows.length
  return { n: rows.length, qty, avgMargin }
})

function resetForm() {
  form.sku = ''
  form.msku = ''
  form.brand = ''
  form.nameZh = ''
  form.namePt = ''
  form.category = ''
  form.fnsku = ''
  form.mainImageUrl = DEMO_EYEWEAR_IMAGES.opticalMetal
  form.sellableQty = 0
  form.grossMarginPct = 0
  form.status = '启用'
  form.saleStatus = '在售'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ProductMaster) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    sku: row.sku,
    msku: row.msku,
    brand: row.brand,
    nameZh: row.nameZh,
    namePt: row.namePt,
    category: row.category,
    fnsku: row.fnsku,
    mainImageUrl: row.mainImageUrl,
    sellableQty: row.sellableQty,
    grossMarginPct: row.grossMarginPct,
    status: row.status,
    saleStatus: row.saleStatus,
  })
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (!form.mainImageUrl.trim()) {
    form.mainImageUrl = DEMO_EYEWEAR_IMAGES.opticalMetal
  }
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: ProductMaster) {
  await ElMessageBox.confirm(`删除 SKU「${row.sku}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ProductMaster) {
  router.push(`/data-center/product-master/${row.id}`)
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">商品管理</h1>
        <p class="erp-workset__sub">
          演示类目为眼镜 / 墨镜 / 老花镜 / 镜片；含主图 URL。与刊登、广告、补货等模块共用主档（本地持久化）。
        </p>
      </div>
      <el-button type="primary" @click="openCreate">新建商品</el-button>
    </header>

    <div class="erp-stat-row">
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">SKU 数</span>
        <span class="erp-stat-card__value">{{ stats.n }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">可售库存 Σ</span>
        <span class="erp-stat-card__value">{{ stats.qty.toLocaleString('pt-BR') }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">平均毛利率</span>
        <span class="erp-stat-card__value">{{ stats.avgMargin.toFixed(1) }}%</span>
      </div>
    </div>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-radio-group v-model="saleTab" size="small">
          <el-radio-button v-for="s in saleTabs" :key="s" :label="s">{{ s }}</el-radio-button>
        </el-radio-group>
        <el-input
          v-model="filterSku"
          clearable
          placeholder="SKU / MSKU / FNSKU / 品牌 / 标题"
          style="width: min(360px, 100%)"
        />
      </div>

      <el-table :data="filteredList" stripe class="erp-table" max-height="520">
        <el-table-column label="主图" width="72" align="center">
          <template #default="{ row }">
            <el-image
              :src="productMainImageSrc(row.mainImageUrl)"
              referrerpolicy="no-referrer"
              fit="cover"
              class="pm-thumb"
              :preview-src-list="[productMainImageSrc(row.mainImageUrl)]"
              preview-teleported
            >
              <template #error>
                <div class="pm-img-error" title="加载失败">—</div>
              </template>
            </el-image>
          </template>
        </el-table-column>
        <el-table-column prop="sku" label="SKU" min-width="120" fixed="left" />
        <el-table-column prop="msku" label="MSKU" min-width="120" show-overflow-tooltip />
        <el-table-column prop="fnsku" label="FNSKU" width="110" show-overflow-tooltip />
        <el-table-column prop="brand" label="品牌" width="100" show-overflow-tooltip />
        <el-table-column prop="nameZh" label="品名（中）" min-width="120" show-overflow-tooltip />
        <el-table-column prop="namePt" label="品名（PT）" min-width="120" show-overflow-tooltip />
        <el-table-column prop="category" label="类目" min-width="120" show-overflow-tooltip />
        <el-table-column prop="sellableQty" label="可售" width="88" align="right" />
        <el-table-column prop="grossMarginPct" label="毛利率%" width="92" align="right">
          <template #default="{ row }">{{ row.grossMarginPct.toFixed(1) }}</template>
        </el-table-column>
        <el-table-column prop="saleStatus" label="销售状态" width="88" />
        <el-table-column prop="status" label="主数据" width="88">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small" effect="light">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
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

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑商品' : '新建商品'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="104px">
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="MSKU" prop="msku">
          <el-input v-model="form.msku" />
        </el-form-item>
        <el-form-item label="FNSKU">
          <el-input v-model="form.fnsku" />
        </el-form-item>
        <el-form-item label="主图 URL">
          <el-input v-model="form.mainImageUrl" placeholder="https://…" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item v-if="form.mainImageUrl" label="预览">
          <el-image
            :src="productMainImageSrc(form.mainImageUrl)"
            referrerpolicy="no-referrer"
            fit="cover"
            class="pm-preview"
          >
            <template #error>
              <div class="pm-img-error pm-img-error--lg" title="加载失败">—</div>
            </template>
          </el-image>
        </el-form-item>
        <el-form-item label="品牌">
          <el-input v-model="form.brand" />
        </el-form-item>
        <el-form-item label="中文名" prop="nameZh">
          <el-input v-model="form.nameZh" />
        </el-form-item>
        <el-form-item label="葡语名" prop="namePt">
          <el-input v-model="form.namePt" />
        </el-form-item>
        <el-form-item label="类目" prop="category">
          <el-select v-model="form.category" style="width: 100%" filterable allow-create default-first-option>
            <el-option label="Health > Eyewear > Frames" value="Health > Eyewear > Frames" />
            <el-option label="Health > Eyewear > Reading Glasses" value="Health > Eyewear > Reading Glasses" />
            <el-option label="Health > Eyewear > Lenses" value="Health > Eyewear > Lenses" />
            <el-option label="Apparel > Sunglasses" value="Apparel > Sunglasses" />
          </el-select>
        </el-form-item>
        <el-form-item label="可售库存">
          <el-input-number v-model="form.sellableQty" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="毛利率 %">
          <el-input-number v-model="form.grossMarginPct" :min="0" :max="99.9" :precision="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="销售状态">
          <el-select v-model="form.saleStatus" style="width: 100%">
            <el-option label="在售" value="在售" />
            <el-option label="停售" value="停售" />
            <el-option label="清仓" value="清仓" />
          </el-select>
        </el-form-item>
        <el-form-item label="主数据状态">
          <el-radio-group v-model="form.status">
            <el-radio value="启用">启用</el-radio>
            <el-radio value="停用">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.pm-thumb {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  border: 1px solid var(--erp-border, #e5e7eb);
}

.pm-preview {
  width: 120px;
  height: 120px;
  border-radius: 12px;
  border: 1px solid var(--erp-border, #e5e7eb);
}

.pm-img-error {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  background: var(--el-fill-color-light);
  border: 1px dashed var(--erp-border, #e5e7eb);
}

.pm-img-error--lg {
  width: 120px;
  height: 120px;
  border-radius: 12px;
}
</style>
