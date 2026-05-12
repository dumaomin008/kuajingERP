import type { BasicConfigItem } from '@/types/system'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-system-basic-config'

function seed(): BasicConfigItem[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'cfg-demo-1',
      domain: '币种与汇率',
      key: 'DEFAULT_CURRENCY',
      label: '本位币',
      value: 'BRL',
      status: '生效',
      updatedAt: d,
    },
    {
      id: 'cfg-demo-2',
      domain: '税务',
      key: 'ICMS_DEFAULT',
      label: 'ICMS 默认税率（示意）',
      value: '18%',
      status: '生效',
      updatedAt: d,
    },
    {
      id: 'cfg-demo-3',
      domain: '仓库',
      key: 'WH_DEFAULT_BR',
      label: '巴西默认发货仓',
      value: 'BR-SP-DC01',
      status: '草稿',
      updatedAt: d,
    },
  ]
}

export const basicConfigStore = createLocalListStore<BasicConfigItem>(KEY, seed)
