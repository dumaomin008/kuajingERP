<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { OrderMaster } from '@/types/data-center'
import { orderMasterStore } from '@/stores/dataCenter/orderMasterStore'

const router = useRouter()
const { list, create, update, remove } = orderMasterStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

function genErpOrderNo() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  return `SO-${d}-${Math.floor(1000 + Math.random() * 9000)}`
}

const form = reactive<Omit<OrderMaster, 'id' | 'updatedAt'>>({
  erpOrderNo: '',
  platformOrderId: '',
  platform: 'Amazon',
  shopName: '',
  msku: '',
  orderTime: '',
  shipDeadline: '',
  buyerName: '',
  buyerEmailMasked: '',
  countryCode: 'BR',
  currency: 'BRL',
  amountBrl: 0,
  estimatedProfitBrl: 0,
  orderStatus: '待发货',
  refundStatus: '无',
  paymentStatus: '未付款',
  logisticsStatus: '未发货',
  shipChannel: '',
  trackingNo: '',
})

const rules: FormRules = {
  platformOrderId: [{ required: true, message: '请输入平台订单号', trigger: 'blur' }],
  shopName: [{ required: true, message: '请输入店铺', trigger: 'blur' }],
  msku: [{ required: true, message: '请输入 MSKU', trigger: 'blur' }],
  buyerName: [{ required: true, message: '请输入买家', trigger: 'blur' }],
  orderTime: [{ required: true, message: '请选择下单时间', trigger: 'change' }],
  amountBrl: [{ required: true, message: '请输入订单金额', trigger: 'change' }],
}

const filterText = ref('')
const statusTab = ref<string>('全部')

const statusOptions = [
  '全部',
  '待付款',
  '待发货',
  '已发货',
  '已完成',
  '已取消',
  '异常',
] as const

const stats = computed(() => {
  const rows = list.value
  const by = (s: OrderMaster['orderStatus']) => rows.filter((r) => r.orderStatus === s).length
  return {
    total: rows.length,
    pendingPay: by('待付款'),
    pendingShip: by('待发货'),
    shipped: by('已发货'),
    done: by('已完成'),
    estProfit: rows.reduce((a, r) => a + r.estimatedProfitBrl, 0),
  }
})

const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  let rows = list.value
  if (statusTab.value !== '全部') {
    rows = rows.filter((r) => r.orderStatus === statusTab.value)
  }
  if (!q) return rows
  return rows.filter(
    (r) =>
      r.erpOrderNo.toLowerCase().includes(q) ||
      r.platformOrderId.toLowerCase().includes(q) ||
      r.shopName.toLowerCase().includes(q) ||
      r.msku.toLowerCase().includes(q) ||
      r.buyerName.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      (r.trackingNo && r.trackingNo.toLowerCase().includes(q)),
  )
})

function orderStatusTagType(s: OrderMaster['orderStatus']) {
  const map: Record<OrderMaster['orderStatus'], 'info' | 'warning' | 'success' | 'danger' | 'primary'> = {
    待付款: 'warning',
    待发货: 'primary',
    已发货: 'primary',
    已完成: 'success',
    已取消: 'info',
    异常: 'danger',
  }
  return map[s] || 'info'
}

function nowStr() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ')
}

function resetForm() {
  form.erpOrderNo = genErpOrderNo()
  form.platformOrderId = ''
  form.platform = 'Amazon'
  form.shopName = ''
  form.msku = ''
  form.orderTime = nowStr()
  form.shipDeadline = ''
  form.buyerName = ''
  form.buyerEmailMasked = '***@'
  form.countryCode = 'BR'
  form.currency = 'BRL'
  form.amountBrl = 0
  form.estimatedProfitBrl = 0
  form.orderStatus = '待发货'
  form.refundStatus = '无'
  form.paymentStatus = '未付款'
  form.logisticsStatus = '未发货'
  form.shipChannel = ''
  form.trackingNo = '—'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: OrderMaster) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    erpOrderNo: row.erpOrderNo,
    platformOrderId: row.platformOrderId,
    platform: row.platform,
    shopName: row.shopName,
    msku: row.msku,
    orderTime: row.orderTime,
    shipDeadline: row.shipDeadline,
    buyerName: row.buyerName,
    buyerEmailMasked: row.buyerEmailMasked,
    countryCode: row.countryCode,
    currency: row.currency,
    amountBrl: row.amountBrl,
    estimatedProfitBrl: row.estimatedProfitBrl,
    orderStatus: row.orderStatus,
    refundStatus: row.refundStatus,
    paymentStatus: row.paymentStatus,
    logisticsStatus: row.logisticsStatus,
    shipChannel: row.shipChannel,
    trackingNo: row.trackingNo,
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
    ElMessage.success('已新增订单')
  }
  dialogVisible.value = false
}

async function onDelete(row: OrderMaster) {
  await ElMessageBox.confirm(`删除系统单「${row.erpOrderNo}」？`, '确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: OrderMaster) {
  router.push(`/data-center/order-master/${row.id}`)
}

function fmtMoney(n: number) {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">订单管理</h1>
        <p class="erp-workset__sub">
          多平台订单聚合列表：系统单号、店铺、MSKU、下单/发货时限、金额与预估利润、配送与跟踪号；下钻可查看商品行与费用拆分（演示数据）。
        </p>
      </div>
      <el-button type="primary" @click="openCreate">新建订单</el-button>
    </header>

    <div class="erp-stat-row">
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">全部订单</span>
        <span class="erp-stat-card__value">{{ stats.total }}</span>
        <span class="erp-stat-card__hint">当前筛选维度内笔数</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">待付款</span>
        <span class="erp-stat-card__value">{{ stats.pendingPay }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">待发货</span>
        <span class="erp-stat-card__value">{{ stats.pendingShip }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">已发货</span>
        <span class="erp-stat-card__value">{{ stats.shipped }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">已完成</span>
        <span class="erp-stat-card__value">{{ stats.done }}</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">列表预估利润 Σ</span>
        <span class="erp-stat-card__value">{{ fmtMoney(stats.estProfit) }}</span>
      </div>
    </div>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-radio-group v-model="statusTab" size="small">
          <el-radio-button v-for="s in statusOptions" :key="s" :label="s">{{ s }}</el-radio-button>
        </el-radio-group>
        <el-input
          v-model="filterText"
          clearable
          placeholder="系统单号 / 平台单号 / 店铺 / MSKU / 买家 / 运单号"
          style="width: min(420px, 100%)"
        />
      </div>

      <el-table :data="filteredList" stripe class="erp-table" style="width: 100%" max-height="560">
        <el-table-column prop="erpOrderNo" label="系统订单号" min-width="132" fixed="left" />
        <el-table-column prop="platformOrderId" label="平台订单号" min-width="138" />
        <el-table-column prop="platform" label="平台" width="96" />
        <el-table-column prop="shopName" label="店铺" min-width="120" show-overflow-tooltip />
        <el-table-column prop="msku" label="MSKU" min-width="120" show-overflow-tooltip />
        <el-table-column prop="orderTime" label="下单时间" width="158" />
        <el-table-column prop="shipDeadline" label="发货时限" width="158" />
        <el-table-column prop="orderStatus" label="订单状态" width="100">
          <template #default="{ row }">
            <el-tag :type="orderStatusTagType(row.orderStatus)" size="small" effect="light">
              {{ row.orderStatus }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="amountBrl" label="订单金额" width="118" align="right">
          <template #default="{ row }">{{ fmtMoney(row.amountBrl) }}</template>
        </el-table-column>
        <el-table-column prop="estimatedProfitBrl" label="预估利润" width="110" align="right">
          <template #default="{ row }">{{ fmtMoney(row.estimatedProfitBrl) }}</template>
        </el-table-column>
        <el-table-column prop="paymentStatus" label="付款" width="88" />
        <el-table-column prop="logisticsStatus" label="物流" width="88" />
        <el-table-column prop="shipChannel" label="配送方式" min-width="120" show-overflow-tooltip />
        <el-table-column prop="trackingNo" label="运单号" min-width="128" show-overflow-tooltip />
        <el-table-column prop="countryCode" label="国家" width="64" />
        <el-table-column prop="updatedAt" label="更新时间" width="158" />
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
      :title="isEdit ? '编辑订单' : '新建订单'"
      width="640px"
      destroy-on-close
      class="order-dialog"
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="112px">
        <el-form-item label="系统订单号">
          <el-input v-model="form.erpOrderNo" disabled />
        </el-form-item>
        <el-form-item label="平台订单号" prop="platformOrderId">
          <el-input v-model="form.platformOrderId" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="平台">
          <el-select v-model="form.platform" style="width: 100%">
            <el-option label="Amazon" value="Amazon" />
            <el-option label="Mercado Livre" value="Mercado Livre" />
            <el-option label="Shopify" value="Shopify" />
            <el-option label="Shopee" value="Shopee" />
            <el-option label="TikTok Shop" value="TikTok Shop" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺" prop="shopName">
          <el-input v-model="form.shopName" />
        </el-form-item>
        <el-form-item label="MSKU" prop="msku">
          <el-input v-model="form.msku" />
        </el-form-item>
        <el-form-item label="下单时间" prop="orderTime">
          <el-date-picker
            v-model="form.orderTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="发货时限">
          <el-date-picker
            v-model="form.shipDeadline"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="买家" prop="buyerName">
          <el-input v-model="form.buyerName" />
        </el-form-item>
        <el-form-item label="买家邮箱(掩码)">
          <el-input v-model="form.buyerEmailMasked" />
        </el-form-item>
        <el-form-item label="国家">
          <el-input v-model="form.countryCode" maxlength="2" style="width: 120px" />
        </el-form-item>
        <el-form-item label="币种">
          <el-select v-model="form.currency" style="width: 120px">
            <el-option label="BRL" value="BRL" />
            <el-option label="USD" value="USD" />
          </el-select>
        </el-form-item>
        <el-form-item label="订单金额" prop="amountBrl">
          <el-input-number v-model="form.amountBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="预估利润">
          <el-input-number v-model="form.estimatedProfitBrl" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="订单状态">
          <el-select v-model="form.orderStatus" style="width: 100%">
            <el-option label="待付款" value="待付款" />
            <el-option label="待发货" value="待发货" />
            <el-option label="已发货" value="已发货" />
            <el-option label="已完成" value="已完成" />
            <el-option label="已取消" value="已取消" />
            <el-option label="异常" value="异常" />
          </el-select>
        </el-form-item>
        <el-form-item label="退款状态">
          <el-select v-model="form.refundStatus" style="width: 100%">
            <el-option label="无" value="无" />
            <el-option label="退款中" value="退款中" />
            <el-option label="已退款" value="已退款" />
          </el-select>
        </el-form-item>
        <el-form-item label="付款状态">
          <el-select v-model="form.paymentStatus" style="width: 100%">
            <el-option label="未付款" value="未付款" />
            <el-option label="已付款" value="已付款" />
            <el-option label="部分退款" value="部分退款" />
            <el-option label="已退款" value="已退款" />
          </el-select>
        </el-form-item>
        <el-form-item label="物流状态">
          <el-select v-model="form.logisticsStatus" style="width: 100%">
            <el-option label="未发货" value="未发货" />
            <el-option label="已发货" value="已发货" />
            <el-option label="运输中" value="运输中" />
            <el-option label="已签收" value="已签收" />
            <el-option label="异常" value="异常" />
          </el-select>
        </el-form-item>
        <el-form-item label="配送方式">
          <el-input v-model="form.shipChannel" />
        </el-form-item>
        <el-form-item label="运单号">
          <el-input v-model="form.trackingNo" />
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
.order-dialog :deep(.el-form-item) {
  margin-bottom: 14px;
}
</style>
