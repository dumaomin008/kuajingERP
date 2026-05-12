import { ref, type Ref } from 'vue'

export type LocalListStoreOptions<T> = {
  /** 从 localStorage 恢复后做一次字段修补；若返回值与原始 JSON 不同会回写存储 */
  sanitizeLoaded?: (rows: T[]) => T[]
}

export type LocalListStore<T extends { id: string; updatedAt: string }> = {
  list: Ref<T[]>
  getById: (id: string) => T | undefined
  create: (row: Omit<T, 'id' | 'updatedAt'>) => T
  update: (id: string, patch: Partial<Omit<T, 'id' | 'updatedAt'>>) => T | null
  remove: (id: string) => boolean
}

function nowDate(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ')
}

export function createLocalListStore<T extends { id: string; updatedAt: string }>(
  storageKey: string,
  seed: () => T[],
  options?: LocalListStoreOptions<T>,
): LocalListStore<T> {
  const list = ref<T[]>([]) as Ref<T[]>

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(list.value))
    } catch {
      /* ignore */
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        const original = JSON.parse(raw) as T[]
        const next = options?.sanitizeLoaded ? options.sanitizeLoaded(original) : original
        list.value = next
        if (options?.sanitizeLoaded && JSON.stringify(next) !== JSON.stringify(original)) {
          persist()
        }
        return
      }
    } catch {
      /* ignore */
    }
    list.value = seed()
    persist()
  }

  load()

  function getById(id: string) {
    return list.value.find((r) => r.id === id)
  }

  function create(row: Omit<T, 'id' | 'updatedAt'>) {
    const id =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`
    const next = {
      ...row,
      id,
      updatedAt: nowDate(),
    } as T
    list.value = [next, ...list.value]
    persist()
    return next
  }

  function update(id: string, patch: Partial<Omit<T, 'id' | 'updatedAt'>>) {
    const idx = list.value.findIndex((r) => r.id === id)
    if (idx === -1) return null
    const cur = list.value[idx]
    const next = {
      ...cur,
      ...patch,
      id: cur.id,
      updatedAt: nowDate(),
    } as T
    const copy = [...list.value]
    copy[idx] = next
    list.value = copy
    persist()
    return next
  }

  function remove(id: string) {
    const before = list.value.length
    list.value = list.value.filter((r) => r.id !== id)
    const ok = list.value.length < before
    if (ok) persist()
    return ok
  }

  return { list, getById, create, update, remove }
}
