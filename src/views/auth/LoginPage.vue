<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { DEMO_LOGIN, login as doLogin } from '@/stores/authSession'

const router = useRouter()
const route = useRoute()

const loading = ref(false)
const form = reactive({
  phone: DEMO_LOGIN.phone,
  password: DEMO_LOGIN.password,
})

async function onSubmit() {
  if (!form.phone.trim()) {
    ElMessage.warning('请输入手机号')
    return
  }
  if (!form.password) {
    ElMessage.warning('请输入密码')
    return
  }
  loading.value = true
  await new Promise((r) => setTimeout(r, 280))
  const ok = doLogin(form.phone.trim(), form.password)
  loading.value = false
  if (!ok) {
    ElMessage.error('账号或密码不正确')
    return
  }
  ElMessage.success('登录成功')
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : ''
  router.replace(redirect && redirect.startsWith('/') ? redirect : '/workflow/hub')
}
</script>

<template>
  <div class="login-page">
    <div class="login-bg" aria-hidden="true" />
    <div class="login-card">
      <div class="login-brand">
        <div class="login-owl" aria-hidden="true">
          <span class="login-owl__eye login-owl__eye--l" />
          <span class="login-owl__eye login-owl__eye--r" />
          <span class="login-owl__beak" />
        </div>
        <div>
          <h1 class="login-title">猫头鹰 巴西境外 ERP</h1>
          <p class="login-sub">猫头鹰运营中台 · 请登录后继续</p>
        </div>
      </div>

      <el-form class="login-form" label-position="top" @submit.prevent="onSubmit">
        <el-form-item label="手机号">
          <el-input
            v-model="form.phone"
            maxlength="11"
            clearable
            placeholder="默认演示账号已填入"
            size="large"
          />
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            maxlength="32"
            placeholder="演示密码"
            size="large"
            autocomplete="current-password"
          />
        </el-form-item>
        <el-button type="primary" class="login-btn" size="large" :loading="loading" native-type="submit">
          进入系统
        </el-button>
      </el-form>

      <p class="login-hint">演示账号：{{ DEMO_LOGIN.phone }} · 密码：{{ DEMO_LOGIN.password }}</p>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  position: relative;
  overflow: hidden;
  background: var(--erp-page-gradient);
}

.login-bg {
  position: absolute;
  inset: -20%;
  background: var(--erp-page-glow);
  pointer-events: none;
}

.login-card {
  position: relative;
  width: min(420px, 100%);
  padding: 32px 28px 26px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(14px);
  box-shadow:
    0 1px 1px rgba(15, 23, 42, 0.04),
    0 18px 48px rgba(15, 23, 42, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.9);
}

.login-brand {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 26px;
}

.login-owl {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  background: linear-gradient(145deg, #6366f1 0%, #8b5cf6 55%, #ec4899 100%);
  position: relative;
  flex-shrink: 0;
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.35);
}

.login-owl__eye {
  position: absolute;
  top: 18px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
}

.login-owl__eye--l {
  left: 12px;
}
.login-owl__eye--r {
  right: 12px;
}

.login-owl__beak {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 9px solid #fde68a;
}

.login-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--erp-headline);
}

.login-sub {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--erp-muted);
}

.login-form {
  margin-top: 4px;
}

.login-form :deep(.el-form-item__label) {
  font-weight: 600;
  color: #475569;
}

.login-btn {
  width: 100%;
  margin-top: 8px;
  border-radius: 12px;
  font-weight: 600;
}

.login-hint {
  margin: 18px 0 0;
  font-size: 12px;
  color: #94a3b8;
  text-align: center;
  line-height: 1.5;
}
</style>
