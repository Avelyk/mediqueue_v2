// The key predates this feature folder. Keeping it preserves earlier bookmarks.
const KEY = 'favorites'

/** Saved clinic IDs. Damaged data or unknown clinics are dropped instead of breaking the page. */
export function readSaved(storage, known) {
  try {
    const ids = JSON.parse(storage.getItem(KEY) || '[]')
    return Array.isArray(ids) ? [...new Set(ids)].filter((id) => known.includes(id)) : []
  } catch {
    return []
  }
}

export function writeSaved(storage, ids) {
  storage.setItem(KEY, JSON.stringify(ids))
}

export const toggleId = (ids, id) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])
