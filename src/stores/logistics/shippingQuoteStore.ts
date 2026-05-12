import type { ShippingQuote } from '@/types/logistics'
import { createLocalListStore } from '@/utils/localListStore'

const KEY = 'mty-erp-logistics-shipping-quote'

function seed(): ShippingQuote[] {
  const d = new Date().toISOString().slice(0, 19).replace('T', ' ')
  return [
    {
      id: 'sq-demo-1',
      quoteNo: 'FQ-2026-00102',
      fromWarehouse: 'GRU-Hub-A',
      destCountry: 'BR',
      weightKg: 2.4,
      winnerCarrier: 'Correios / PAC',
      totalBrl: 48.9,
      etaDays: 9,
      status: '已采用',
      updatedAt: d,
    },
    {
      id: 'sq-demo-2',
      quoteNo: 'FQ-2026-00103',
      fromWarehouse: 'SZX-Hub-1',
      destCountry: 'BR',
      weightKg: 12.0,
      winnerCarrier: 'DHL Express Brasil',
      totalBrl: 312.5,
      etaDays: 5,
      status: '草稿',
      updatedAt: d,
    },
  ]
}

export const shippingQuoteStore = createLocalListStore<ShippingQuote>(KEY, seed)
