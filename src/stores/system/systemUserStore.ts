import type { SystemUser } from '@/types/system'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-system-users'

function seed(): SystemUser[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'u-demo-1',
      loginName: 'admin.br',
      displayName: '系统管理员',
      email: 'admin@example.com',
      roleName: '超级管理员',
      department: '总部',
      status: '正常',
      updatedAt: d,
    },
    {
      id: 'u-demo-2',
      loginName: 'ops.wms',
      displayName: '仓储对接',
      email: 'wms@example.com',
      roleName: '仓储运营',
      department: '履约中心',
      status: '正常',
      updatedAt: d,
    },
  ]
}

export const systemUserStore = createLocalListStore<SystemUser>(KEY, seed)
