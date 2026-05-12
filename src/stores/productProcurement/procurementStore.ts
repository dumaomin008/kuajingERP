import type { ProcurementOrder } from '@/types/data-center'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-pp-procurement-v2'

function seed(): ProcurementOrder[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'po-demo-1',
      poNo: 'PO-BR-2026-01001',
      supplierName: '丹阳 Alpha 镜业有限公司',
      sku: 'BR-OCP-5001',
      qty: 500,
      unitCostBrl: 42.5,
      status: '在途',
      expectedArrivalDate: '2026-05-28',
      updatedAt: d,
    },
    {
      id: 'po-demo-2',
      poNo: 'PO-BR-2026-01002',
      supplierName: '台州 Beta 镜片厂',
      sku: 'BR-LNS-CR39',
      qty: 1200,
      unitCostBrl: 18.0,
      status: '待审批',
      expectedArrivalDate: '2026-06-05',
      updatedAt: d,
    },
  ]
}

export const procurementStore = createLocalListStore<ProcurementOrder>(KEY, seed)
