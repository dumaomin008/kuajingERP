<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { systemUserStore } from '@/stores/system/systemUserStore'

const route = useRoute()
const router = useRouter()
const { getById } = systemUserStore

const id = computed(() => route.params.id as string)
const row = computed(() => getById(id.value))

const permissionRows = computed(() => {
  const r = row.value
  if (!r) return []
  const isAdmin = r.roleName === '超级管理员'
  return [
    { module: '数据中心', read: true, write: isAdmin || r.roleName === '仓储运营', export: isAdmin },
    { module: '仓储管理', read: true, write: isAdmin || r.roleName === '仓储运营', export: isAdmin },
    { module: '财务/成本', read: isAdmin || r.roleName === '财务只读', write: isAdmin, export: isAdmin },
    { module: '系统设置', read: isAdmin, write: isAdmin, export: false },
  ]
})

const auditRows = computed(() => {
  const r = row.value
  if (!r) return []
  return [
    { time: r.updatedAt, action: '档案更新', detail: `角色：${r.roleName}` },
    { time: r.updatedAt, action: '登录成功', detail: 'IP 189.***.***（示意）' },
    { time: r.updatedAt, action: '密码策略校验', detail: '符合复杂度要求' },
  ]
})

function goBack() {
  router.push('/system/users')
}
</script>

<template>
  <div class="erp-detail">
    <div class="erp-detail-hero">
      <el-page-header @back="goBack">
        <template #content>
          <span class="detail-head">{{ row?.displayName || '—' }} · 用户详情</span>
        </template>
      </el-page-header>
    </div>

    <el-empty v-if="!row" description="未找到该记录" class="sys-empty">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <template v-else>
      <el-descriptions title="账号信息" :column="2" border class="sys-desc">
        <el-descriptions-item label="登录名">{{ row.loginName }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="row.status === '正常' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="显示名">{{ row.displayName }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ row.email }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ row.roleName }}</el-descriptions-item>
        <el-descriptions-item label="部门">{{ row.department }}</el-descriptions-item>
        <el-descriptions-item label="最近更新" :span="2">{{ row.updatedAt }}</el-descriptions-item>
      </el-descriptions>

      <el-card shadow="never" class="erp-panel">
        <el-tabs>
          <el-tab-pane label="权限矩阵（示意）">
            <el-table :data="permissionRows" stripe>
              <el-table-column prop="module" label="模块" width="160" />
              <el-table-column prop="read" label="查看" width="88">
                <template #default="{ row: p }">
                  <el-tag :type="p.read ? 'success' : 'info'" size="small">{{ p.read ? '是' : '否' }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="write" label="维护" width="88">
                <template #default="{ row: p }">
                  <el-tag :type="p.write ? 'success' : 'info'" size="small">{{ p.write ? '是' : '否' }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="export" label="导出" width="88">
                <template #default="{ row: p }">
                  <el-tag :type="p.export ? 'success' : 'info'" size="small">{{ p.export ? '是' : '否' }}</el-tag>
                </template>
              </el-table-column>
            </el-table>
            <el-text size="small" type="info" class="tab-hint">接入权限服务后可替换为真实策略引擎结果。</el-text>
          </el-tab-pane>
          <el-tab-pane label="近期安全审计">
            <el-timeline>
              <el-timeline-item v-for="(a, idx) in auditRows" :key="idx" :timestamp="a.time">
                <p class="audit-title">{{ a.action }}</p>
                <p class="audit-desc">{{ a.detail }}</p>
              </el-timeline-item>
            </el-timeline>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
  </div>
</template>

<style scoped>
.detail-head {
  font-weight: 700;
  font-size: 16px;
}

.sys-empty {
  margin-top: 48px;
}

.sys-desc {
  margin: 16px 0 20px;
}

.tab-hint {
  display: block;
  margin-top: 10px;
}

.audit-title {
  margin: 0;
  font-weight: 600;
}

.audit-desc {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}
</style>
