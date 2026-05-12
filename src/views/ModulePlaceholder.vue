<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => (route.meta.title as string) || '模块')
const parentTitle = computed(() => (route.meta.parentTitle as string) || '')
const description = computed(() => (route.meta.description as string) || '')

const mockColumns = [
  { prop: 'code', label: '单据号', width: 160 },
  { prop: 'status', label: '状态', width: 100 },
  { prop: 'owner', label: '负责人', width: 100 },
  { prop: 'updated', label: '最近更新', minWidth: 168 },
]

const mockRows = [
  { code: 'DEMO-001', status: '待处理', owner: '—', updated: '—' },
  { code: 'DEMO-002', status: '进行中', owner: '—', updated: '—' },
  { code: 'DEMO-003', status: '已完成', owner: '—', updated: '—' },
]
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ title }}</h1>
        <p v-if="description" class="erp-workset__sub">{{ description }}</p>
        <p v-else class="erp-workset__sub">占位模块，接入接口后可按列表 + 详情下钻模板扩展。</p>
      </div>
      <div class="head-tags">
        <el-tag v-if="parentTitle" type="primary" effect="light" size="small">{{ parentTitle }}</el-tag>
        <el-button type="primary" disabled>新建</el-button>
      </div>
    </header>

    <div class="erp-stat-row">
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">全部</span>
        <span class="erp-stat-card__value">3</span>
        <span class="erp-stat-card__hint">示意</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">待处理</span>
        <span class="erp-stat-card__value">1</span>
      </div>
      <div class="erp-stat-card">
        <span class="erp-stat-card__label">进行中</span>
        <span class="erp-stat-card__value">1</span>
      </div>
    </div>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <el-input disabled placeholder="关键词 / 单号（占位）" style="width: min(320px, 100%)" />
        <el-button disabled>筛选</el-button>
      </div>
      <el-table :data="mockRows" stripe class="erp-table" style="width: 100%">
        <el-table-column
          v-for="col in mockColumns"
          :key="col.prop"
          :prop="col.prop"
          :label="col.label"
          :width="col.width"
          :min-width="col.minWidth"
        />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default>
            <el-button link type="primary" size="small" disabled>详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.head-tags {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
</style>
