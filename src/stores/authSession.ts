/** 演示登录：会话仅存 sessionStorage，刷新需重新登录（可按需改为 localStorage） */
const SESSION_KEY = 'mty-erp-auth-session'

export const DEMO_LOGIN = {
  phone: '15155194169',
  password: '1234',
} as const

export type AuthSessionPayload = {
  phone: string
}

function readPayload(): AuthSessionPayload | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthSessionPayload
  } catch {
    return null
  }
}

export function isLoggedIn(): boolean {
  return readPayload() != null
}

export function getSessionPhone(): string | null {
  return readPayload()?.phone ?? null
}

export function login(phone: string, password: string): boolean {
  if (phone === DEMO_LOGIN.phone && password === DEMO_LOGIN.password) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ phone } satisfies AuthSessionPayload))
    return true
  }
  return false
}

export function logout(): void {
  sessionStorage.removeItem(SESSION_KEY)
}
