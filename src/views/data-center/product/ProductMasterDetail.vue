<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productMainImageSrc } from '@/constants/demoEyewear'
import { productMasterStore } from '@/stores/dataCenter/productMasterStore'

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const dimRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { key: 'title_zh', label: '商品标题（中文）', value: r.nameZh },
    { key: 'title_pt', label: '商品标题（PT-BR）', value: r.namePt },
    { key: 'bullet_1', label: '卖点 1', value: 'Bloqueio UV / conforto visual（示意）' },
    { key: 'bullet_2', label: '卖点 2', value: 'Leve para uso diário; embalagem com flanela（示意）' },
    { key: 'search_terms', label: '搜索关键词', value: 'óculos; armação; lentes; sol; leitura（示意）' },
  ]
})

const bundleRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { childSku: `${r.sku}-CASE`, qty: 1, role: '镜盒' },
    { childSku: `${r.sku}-CLOTH`, qty: 1, role: '镜布' },
  ]
})

const channelRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { channel: 'Amazon BR', sid: 'A1PA6795UKMFR9（示意）', status: '在售', msku: r.msku },
    { channel: 'Mercado Livre', sid: 'MLB-USER-01', status: r.saleStatus, msku: r.msku },
  ]
})

function goBack() {
  router.push('/data-center/product-master')
}
</script>

<template>
  <div class="erp-detail">
    <template v-if="!row">
      <div class="erp-detail-hero">
        <el-page-header @back="goBack">
          <template #content>
            <span class="erp-detail-title">商品详情</span>
          </template>
        </el-page-header>
      </div>
      <el-empty description="未找到该商品">
        <el-button type="primary" @click="goBack">返回列表</el-button>
      </el-empty>
    </template>

    <template v-else>
      <div class="erp-detail-hero">
        <el-page-header @back="goBack">
          <template #content>
            <div class="pm-hero-row">
              <el-image
                class="pm-hero-img"
                :src="productMainImageSrc(row.mainImageUrl)"
                referrerpolicy="no-referrer"
                fit="cover"
                :preview-src-list="[productMainImageSrc(row.mainImageUrl)]"
                preview-teleported
              >
                <template #error>
                  <div class="pm-img-error pm-img-error--hero" title="加载失败">—</div>
                </template>
              </el-image>
              <div class="pm-hero-text">
                <div class="erp-detail-hero__top">
                  <span class="erp-detail-title">{{ row.sku }}</span>
                  <el-tag size="small" effect="plain">{{ row.brand }}</el-tag>
                  <el-tag type="success" size="small" effect="light">{{ row.saleStatus }}</el-tag>
                  <el-tag :type="row.status === '启用' ? 'primary' : 'info'" size="small" effect="light">
                    主数据 {{ row.status }}
                  </el-tag>
                </div>
                <p class="erp-detail-meta">{{ row.nameZh }} · {{ row.namePt }}</p>
              </div>
            </div>
          </template>
        </el-page-header>
      </div>

      <el-card shadow="never" class="erp-panel" style="margin-bottom: 14px">
        <template #header>
          <span style="font-weight: 700">基本信息</span>
        </template>
        <el-descriptions :column="3" border size="small">
          <el-descriptions-item label="主图" :span="3">
            <el-image
              :src="productMainImageSrc(row.mainImageUrl)"
              referrerpolicy="no-referrer"
              style="width: 160px; height: 160px; border-radius: 12px"
              fit="cover"
              :preview-src-list="[productMainImageSrc(row.mainImageUrl)]"
              preview-teleported
            >
              <template #error>
                <div class="pm-img-error pm-img-error--block" title="加载失败">—</div>
              </template>
            </el-image>
          </el-descriptions-item>
          <el-descriptions-item label="SKU">{{ row.sku }}</el-descriptions-item>
          <el-descriptions-item label="MSKU">{{ row.msku }}</el-descriptions-item>
          <el-descriptions-item label="FNSKU">{{ row.fnsku }}</el-descriptions-item>
          <el-descriptions-item label="品牌">{{ row.brand }}</el-descriptions-item>
          <el-descriptions-item label="类目" :span="2">{{ row.category }}</el-descriptions-item>
          <el-descriptions-item label="可售库存">{{ row.sellableQty.toLocaleString('pt-BR') }}</el-descriptions-item>
          <el-descriptions-item label="毛利率">{{ row.grossMarginPct.toFixed(1) }}%</el-descriptions-item>
          <el-descriptions-item label="最近更新">{{ row.updatedAt }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card shadow="never" class="erp-panel">
        <el-tabs class="erp-detail-tabs">
          <el-tab-pane label="多语言与卖点">
            <el-table :data="dimRows" stripe class="erp-table">
              <el-table-column prop="label" label="维度" width="200" />
              <el-table-column prop="value" label="内容" min-width="240" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="站点与刊登">
            <el-table :data="channelRows" stripe class="erp-table">
              <el-table-column prop="channel" label="渠道" width="140" />
              <el-table-column prop="sid" label="店铺/站点 ID" min-width="180" show-overflow-tooltip />
              <el-table-column prop="status" label="状态" width="88" />
              <el-table-column prop="msku" label="MSKU" min-width="120" />
            </el-table>
            <p class="erp-muted" style="margin-top: 10px">示意多站点映射，接入后可拉取各平台 Listing 状态。</p>
          </el-tab-pane>
          <el-tab-pane label="组合子件 (BOM)">
            <el-table :data="bundleRows" stripe class="erp-table">
              <el-table-column prop="childSku" label="子 SKU" min-width="140" />
              <el-table-column prop="qty" label="数量" width="80" align="center" />
              <el-table-column prop="role" label="角色" width="100" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="成本与采购">
            <el-empty description="采购价、供应商报价、最近一次入库成本等（占位）" :image-size="72" />
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.pm-hero-text {
  min-width: 0;
  flex: 1;
}

.pm-hero-img {
  width: 88px;
  height: 88px;
  border-radius: 14px;
  border: 1px solid var(--erp-border, #e5e7eb);
  flex-shrink: 0;
}

.pm-img-error {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  background: var(--el-fill-color-light);
  border: 1px dashed var(--erp-border, #e5e7eb);
}

.pm-img-error--hero {
  width: 88px;
  height: 88px;
  border-radius: 14px;
}

.pm-img-error--block {
  width: 160px;
  height: 160px;
  border-radius: 12px;
}

.erp-panel {
  border-radius: 16px;
}
</style>
