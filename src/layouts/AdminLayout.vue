<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { menuGroups } from '@/config/menu'
import { getSessionPhone, logout as clearSession } from '@/stores/authSession'

const route = useRoute()
const router = useRouter()
const sessionPhone = ref<string | null>(null)

onMounted(() => {
  sessionPhone.value = getSessionPhone()
})

function onLogout() {
  clearSession()
  sessionPhone.value = null
  router.replace('/login')
}
const isCollapse = ref(false)
const drawerVisible = ref(false)
const isMobile = ref(false)

function updateBreakpoint() {
  isMobile.value = window.matchMedia('(max-width: 992px)').matches
}

updateBreakpoint()
window.addEventListener('resize', updateBreakpoint)

const activeMenu = computed(() => (route.meta.activeMenu as string) || route.path)

watch(
  () => route.fullPath,
  () => {
    if (isMobile.value) drawerVisible.value = false
  },
)

function toggleSidebar() {
  if (isMobile.value) {
    drawerVisible.value = true
  } else {
    isCollapse.value = !isCollapse.value
  }
}
</script>

<template>
  <el-container class="admin-root">
    <el-header class="admin-header" height="56px">
      <div class="header-left">
        <el-button
          class="nav-trigger"
          text
          :aria-label="isMobile ? '打开菜单' : '收起或展开侧栏'"
          @click="toggleSidebar"
        >
          <el-icon :size="22">
            <Expand v-if="isCollapse && !isMobile" />
            <Fold v-else-if="!isMobile" />
            <Menu v-else />
          </el-icon>
        </el-button>
        <div class="brand">
          <span class="brand-mark">猫头鹰</span>
          <span class="brand-text">巴西境外 ERP</span>
        </div>
      </div>
      <div class="header-right">
        <span v-if="sessionPhone" class="header-user">{{ sessionPhone }}</span>
        <el-button type="primary" link class="header-logout" @click="onLogout">退出</el-button>
        <el-tag type="info" effect="plain" size="small">响应式预览</el-tag>
      </div>
    </el-header>

    <el-container class="admin-body">
      <!-- 桌面侧栏 -->
      <el-aside
        v-show="!isMobile"
        :width="isCollapse ? '72px' : '240px'"
        class="admin-aside"
      >
        <el-scrollbar class="aside-scroll">
          <el-menu
            :default-active="activeMenu"
            :collapse="isCollapse"
            :collapse-transition="false"
            router
            class="side-menu"
          >
            <el-sub-menu
              v-for="group in menuGroups"
              :key="group.id"
              :index="group.id"
            >
              <template #title>
                <el-icon class="menu-group-icon">
                  <component :is="group.icon" />
                </el-icon>
                <span>{{ group.title }}</span>
              </template>
              <el-menu-item
                v-for="item in group.children"
                :key="item.path"
                :index="item.path"
              >
                {{ item.title }}
              </el-menu-item>
            </el-sub-menu>
          </el-menu>
        </el-scrollbar>
      </el-aside>

      <!-- 移动端抽屉菜单 -->
      <el-drawer
        v-model="drawerVisible"
        direction="ltr"
        size="280px"
        :with-header="false"
        class="mobile-drawer"
        append-to-body
      >
        <div class="drawer-brand">
          <span class="brand-mark">猫头鹰</span>
          <span class="brand-text">巴西境外 ERP</span>
        </div>
        <el-scrollbar class="drawer-scroll">
          <el-menu
            :default-active="activeMenu"
            router
            class="side-menu drawer-menu"
            @select="drawerVisible = false"
          >
            <el-sub-menu
              v-for="group in menuGroups"
              :key="group.id"
              :index="group.id"
            >
              <template #title>
                <el-icon class="menu-group-icon">
                  <component :is="group.icon" />
                </el-icon>
                <span>{{ group.title }}</span>
              </template>
              <el-menu-item
                v-for="item in group.children"
                :key="item.path"
                :index="item.path"
              >
                {{ item.title }}
              </el-menu-item>
            </el-sub-menu>
          </el-menu>
        </el-scrollbar>
      </el-drawer>

      <el-main class="admin-main">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.admin-root {
  min-height: 100vh;
  background: var(--erp-bg);
  flex-direction: column;
}

.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: var(--erp-header-gradient);
  color: #f8fafc;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.12), 0 8px 24px rgba(99, 102, 241, 0.22);
  z-index: 20;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.nav-trigger {
  color: #f8fafc !important;
  padding: 8px;
}

.brand {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.brand-mark {
  font-weight: 800;
  letter-spacing: 0.02em;
  font-size: 16px;
  color: #fde68a;
}

.brand-text {
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-right {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-user {
  font-size: 13px;
  color: #e0e7ff;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.header-logout {
  color: #fafafa !important;
  font-weight: 600;
}

.admin-body {
  flex: 1;
  min-height: 0;
}

.admin-aside {
  background: #fff;
  border-right: 1px solid var(--erp-border);
  transition: width 0.2s ease;
  box-shadow: 4px 0 24px rgba(15, 39, 68, 0.04);
}

.aside-scroll {
  height: calc(100vh - 56px);
}

.side-menu {
  border-right: none;
  padding: 12px 0 24px;
}

.side-menu:not(.el-menu--collapse) {
  padding-right: 8px;
}

.menu-group-icon {
  margin-right: 6px;
}

.admin-main {
  padding: 20px;
  min-height: calc(100vh - 56px);
  background: var(--erp-bg);
}

.drawer-brand {
  padding: 16px 16px 8px;
  border-bottom: 1px solid var(--erp-border);
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.drawer-scroll {
  height: calc(100vh - 72px);
}

.drawer-menu {
  padding-top: 8px;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>

<style>
/* 抽屉内边距由 Element 控制，统一主色 */
.mobile-drawer .el-drawer__body {
  padding: 0;
}
</style>
