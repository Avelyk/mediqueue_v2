import { activeHold } from '../../main/model.mjs'
import { canSuggest } from '../walk-in-cutoff/trip.mjs'

/**
 * Why a family needs another clinic, or null when this one still works.
 * Offline reports can't be trusted, so they never trigger a suggestion.
 */
export function planReason(f, now) {
  if (f.trip.reason === 'offline') return null
  if (f.level === 6) return 'closed'
  if (f.level === 5) {
    const hold = activeHold(f.r, now)
    if (hold) return hold.kind === 'full' ? 'full' : 'paused'
    return f.r.state === 'off' ? 'off' : 'ended'
  }
  return f.trip.reason === 'late' ? 'late' : null
}

/** Same-service clinics with a current report. Trips known to make the cutoff come first. */
export function planB(f, rows, now) {
  const reason = planReason(f, now)
  if (!reason) return null
  const options = rows
    .filter((o) => o.id !== f.id && canSuggest(o))
    .sort((a, b) => Number(b.trip.reason === 'before') - Number(a.trip.reason === 'before') || a.km - b.km)
    .slice(0, 2)
  return { reason, options }
}
