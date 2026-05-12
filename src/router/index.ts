import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { layoutChildRoutes } from '@/config/menu'
import { isLoggedIn } from '@/stores/authSession'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/LoginPage.vue'),
    meta: { title: '登录', public: true },
  },
  {
    path: '/',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: '/workflow/hub',
    children: layoutChildRoutes,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, _from, next) => {
  if (to.meta.public) {
    if (to.name === 'login' && isLoggedIn()) {
      next({ path: '/workflow/hub' })
      return
    }
    next()
    return
  }
  if (!isLoggedIn()) {
    const q =
      to.path !== '/' && to.path !== '/login' ? { redirect: to.fullPath } : undefined
    next({ path: '/login', query: q })
    return
  }
  next()
})

router.afterEach((to) => {
  const title = (to.meta.title as string) || '猫头鹰 巴西境外 ERP'
  document.title = `${title} · 猫头鹰 ERP`
})

export default router
