<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { firstMilePlanStore } from '@/stores/workflow/firstMilePlanStore'

const route = useRoute()
const router = useRouter()
const { getById } = firstMilePlanStore
const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const statusOrder = ['未报关', '已出口报关', '国际在途', '清关完成', '已入仓']

const statusTagType = computed(() => {
  const s = row.value?.customsStatus
  if (!s) return 'info'
  if (s === '未报关') return 'info'
  if (s === '已出口报关') return 'warning'
  if (s === '国际在途') return 'primary'
  if (s === '清关完成' || s === '已入仓') return 'success'
  return 'info'
})

const timeline = computed(() => {
  const r = row.value
  if (!r) return []
  const idx = Math.max(0, statusOrder.indexOf(r.customsStatus))
  const labels = [
    { t: '发货计划 / 贴标装箱', d: '按销量预测组货；SKU/FBA 或海外仓标签、箱唛与装箱清单' },
    { t: '出口报关', d: '发票箱单、委托货代、完成出口报关' },
    { t: '国际运输', d: '海运、空运或铁路发往目的国' },
    { t: '目的国清关', d: '关税与增值税，完成进口清关' },
    { t: '入目的仓', d: '卡车或快递送至最终仓库' },
  ]
  return labels.map((item, i) => ({
    ...item,
    done: i <= idx,
  }))
})

function goBack() {
  router.push('/first-mile/shipment-plans')
}
</script>

<template>
  <div class="erp-detail">
    <template v-if="!row">
      <div class="erp-detail-hero erp-detail-hero--bare">
        <el-page-header @back="goBack">
          <template #content>
            <span class="detail-head">头程计划详情</span>
          </template>
        </el-page-header>
      </div>
      <el-empty description="未找到记录" class="dc-empty">
        <el-button type="primary" round @click="goBack">返回列表</el-button>
      </el-empty>
    </template>

    <template v-else>
      <header class="erp-detail-hero">
        <div class="hero-grid">
          <div class="hero-main">
            <el-page-header class="hero-page-header" @back="goBack">
              <template #content>
                <div class="hero-titles">
                  <span class="detail-title">{{ row.planNo }}</span>
                  <el-tag :type="statusTagType" effect="light" round size="small">
                    {{ row.customsStatus }}
                  </el-tag>
                </div>
              </template>
            </el-page-header>
            <p class="hero-lead">头程发货计划 · {{ row.mode }} → {{ row.destCountry }}</p>
            <div class="hero-chips" role="list">
              <span class="chip" role="listitem"><em>ETA</em>{{ row.etaDate }}</span>
              <span class="chip" role="listitem"><em>箱数</em>{{ row.cartonCount }}</span>
              <span class="chip" role="listitem"><em>体积</em>{{ row.volumeCbm }} CBM</span>
              <span class="chip" role="listitem"><em>申报</em>USD {{ row.declareAmountUsd.toLocaleString('en-US') }}</span>
              <span class="chip" role="listitem"><em>更新</em>{{ row.updatedAt }}</span>
            </div>
          </div>
          <div class="hero-illus" aria-hidden="true">
            <span class="blob blob-a" />
            <span class="blob blob-b" />
            <span class="illus-face">🦉</span>
          </div>
        </div>
      </header>

      <p class="hero-hint">关务时间轴与列表中的状态联动；以下为台账字段，便于与货代、海外仓对账。</p>

      <el-card shadow="never" class="summary-card">
        <template #header>
          <span class="card-head">计划与关务台账</span>
        </template>
        <el-descriptions :column="3" border class="inner-desc" size="small">
          <el-descriptions-item label="计划号" :span="1">{{ row.planNo }}</el-descriptions-item>
          <el-descriptions-item label="目的国">{{ row.destCountry }}</el-descriptions-item>
          <el-descriptions-item label="运输方式">{{ row.mode }}</el-descriptions-item>
          <el-descriptions-item label="关务状态">{{ row.customsStatus }}</el-descriptions-item>
          <el-descriptions-item label="箱数">{{ row.cartonCount }}</el-descriptions-item>
          <el-descriptions-item label="ETA">{{ row.etaDate }}</el-descriptions-item>
          <el-descriptions-item label="货代">{{ row.forwarderName }}</el-descriptions-item>
          <el-descriptions-item label="目的仓编码">{{ row.destWarehouseCode }}</el-descriptions-item>
          <el-descriptions-item label="体积 (CBM)">{{ row.volumeCbm.toFixed(2) }}</el-descriptions-item>
          <el-descriptions-item label="毛重 (kg)">{{ row.grossWeightKg.toLocaleString('pt-BR') }}</el-descriptions-item>
          <el-descriptions-item label="申报金额 (USD)">
            {{ row.declareAmountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
          </el-descriptions-item>
          <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
          <el-descriptions-item label="SKU 摘要" :span="3">{{ row.skuSummary }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="3">{{ row.remark || '—' }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card shadow="never" class="timeline-card">
        <template #header>
          <span class="card-head">全链路节点</span>
          <span class="card-head-sub">与关务状态联动示意</span>
        </template>
        <el-timeline class="plan-timeline">
          <el-timeline-item
            v-for="(item, index) in timeline"
            :key="index"
            :type="item.done ? 'success' : 'info'"
            :hollow="!item.done"
            :timestamp="item.t"
            placement="top"
          >
            <p class="tl-desc">{{ item.d }}</p>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.hero-hint {
  margin: 0 0 16px;
  font-size: 13px;
  color: #64748b;
  line-height: 1.55;
}

.erp-detail-hero {
  margin-bottom: 16px;
  padding: 22px 26px;
  border-radius: 20px;
  background: linear-gradient(125deg, #fffbeb 0%, #fef9c3 38%, #f0f9ff 100%);
  border: 1px solid rgba(148, 163, 184, 0.28);
  box-shadow: 0 18px 48px rgba(15, 39, 68, 0.07);
}

.erp-detail-hero--bare {
  background: linear-gradient(125deg, #ffffff 0%, #f8fafc 50%, #eff6ff 100%);
  box-shadow: 0 12px 36px rgba(15, 39, 68, 0.06);
}

.hero-grid {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 20px;
}

.hero-main {
  flex: 1;
  min-width: 0;
}

.hero-page-header {
  padding: 0;
  margin-bottom: 4px;
}

.hero-page-header :deep(.el-page-header__header) {
  margin-bottom: 0;
}

.hero-titles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.detail-title {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--erp-headline);
}

.detail-head {
  font-weight: 700;
  font-size: 16px;
  color: var(--erp-text);
}

.hero-lead {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.55;
  color: #475569;
}

.hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.chip {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 6px 12px;
  font-size: 13px;
  color: var(--erp-text);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-radius: 999px;
  backdrop-filter: blur(6px);
}

.chip em {
  font-style: normal;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--erp-muted);
}

.hero-illus {
  position: relative;
  width: 100px;
  height: 100px;
  flex-shrink: 0;
  align-self: center;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(0.5px);
}

.blob-a {
  inset: 6px;
  background: radial-gradient(circle at 30% 30%, #fde68a, #fbbf24);
  opacity: 0.45;
}

.blob-b {
  inset: 22px;
  background: radial-gradient(circle at 70% 70%, #7dd3fc, #38bdf8);
  opacity: 0.35;
}

.illus-face {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  line-height: 1;
  filter: drop-shadow(0 4px 8px rgba(15, 39, 68, 0.12));
}

.dc-tip {
  margin-bottom: 16px;
  border-radius: 12px;
}

.summary-card,
.timeline-card {
  border-radius: 14px;
  border: 1px solid var(--erp-border);
}

.summary-card {
  margin-bottom: 16px;
}

.summary-card :deep(.el-card__header) {
  padding: 14px 18px;
  border-bottom: 1px solid var(--erp-border);
}

.timeline-card :deep(.el-card__header) {
  padding: 14px 18px;
  border-bottom: 1px solid var(--erp-border);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.card-head {
  font-weight: 700;
  font-size: 15px;
  color: var(--erp-text);
}

.card-head-sub {
  font-size: 13px;
  font-weight: 400;
  color: var(--erp-muted);
}

.inner-desc {
  margin: 0;
}

.inner-desc :deep(.el-descriptions__label) {
  width: 108px;
}

.timeline-card :deep(.el-card__body) {
  padding: 18px 18px 8px;
}

.plan-timeline {
  padding-left: 4px;
}

.tl-desc {
  margin: 4px 0 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--erp-muted);
}

.dc-empty {
  margin-top: 28px;
}
</style>
