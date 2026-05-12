import type { DevLibraryItem } from '@/types/data-center'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-pp-dev-library-v2'

function seed(): DevLibraryItem[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'dev-demo-1',
      code: 'DEV-2026-001',
      linkedSku: 'BR-SUN-2001',
      titleZh: '偏光墨镜 Listing 素材包',
      titlePt: 'Óculos polarizado — pacote de mídia',
      sourceLang: '中文源稿',
      status: '已定稿',
      remark: '含主图 6 张、场景图与 UV 宣称文案',
      updatedAt: d,
    },
    {
      id: 'dev-demo-2',
      code: 'DEV-2026-002',
      linkedSku: 'BR-READ-3001',
      titleZh: '老花镜 +2.50 多语言卖点',
      titlePt: 'Óculos de leitura +2,50 — bullets',
      sourceLang: '英文源稿',
      status: '草稿',
      remark: '待医疗宣称合规复核',
      updatedAt: d,
    },
  ]
}

export const devLibraryStore = createLocalListStore<DevLibraryItem>(KEY, seed)
