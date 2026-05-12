/** 系统用户（RBAC 示意） */
export type SystemUser = {
  id: string
  loginName: string
  displayName: string
  email: string
  roleName: string
  department: string
  status: '正常' | '锁定'
  updatedAt: string
}

/** 外部系统 API 连接 */
export type ApiConnection = {
  id: string
  code: string
  name: string
  targetSystem: string
  endpointBase: string
  authType: 'API Key' | 'OAuth2' | 'mTLS'
  env: '生产' | '沙箱'
  status: '已启用' | '已停用'
  updatedAt: string
}

/** 基础主数据配置项 */
export type BasicConfigItem = {
  id: string
  domain: string
  key: string
  label: string
  value: string
  status: '生效' | '草稿'
  updatedAt: string
}
