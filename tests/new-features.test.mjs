import assert from 'node:assert/strict'
import test from 'node:test'
import {
  activeHold,
  applyUpdate,
  distance,
  facilities,
  MIN,
  places,
  seed,
  services,
  START,
  status,
} from '../src/main/model.mjs'
import { withTrip } from '../src/features/walk-in-cutoff/trip.mjs'
import { planB } from '../src/features/plan-b/plan-b.mjs'
import { visitGuide } from '../src/features/before-you-go/guide.mjs'
import { readSaved, toggleId, writeSaved } from '../src/features/saved-clinics/saved.mjs'
import { careMessage, linkedClinic } from '../src/features/care-circle/share.mjs'
import { bookingPage } from '../src/features/booking-links/booking.mjs'

const carmen = facilities[0]
const report = seed().carmen.general
const full = { hold: { kind: 'full', until: null } }
function rowsFor(service, data, { now = START, minutes = '', online = true } = {}) {
  return facilities
    .filter((f) => service in f.seed)
    .map((f) => {
      const r = data[f.id][service]
      const row = { ...f, r, km: distance(places.Carmen, f.point), level: status(f, service, r, now) }
      return withTrip(row, service, now, online, { minutes, desks: {} })
    })
}
const plan = (data, options) => {
  const rows = rowsFor('general', data, options)
  return planB(
    rows.find((f) => f.id === 'carmen'),
    rows,
    options?.now ?? START,
  )
}

test('Quick updates pause a service and lifting the pause restores its report', () => {
  const held = applyUpdate(report, full, START)
  assert.equal(status(carmen, 'general', held, START), 5)
  assert.equal(held.cutoff, report.cutoff)
  const open = applyUpdate(held, { hold: null }, START + MIN)
  assert.equal(status(carmen, 'general', open, START + MIN), 0)
  assert.equal(open.doctor, true)
})
test('A temporary closure reopens by itself', () => {
  const until = START + 30 * MIN
  const held = applyUpdate(report, { hold: { kind: 'closed', until } }, START)
  assert.equal(status(carmen, 'general', held, until - 1), 5)
  assert.equal(activeHold(held, until), null)
  assert.equal(status(carmen, 'general', held, until), 0)
})
test('Confirming or closing a service clears the pause, and bad pauses are rejected', () => {
  const held = applyUpdate(report, full, START)
  assert.equal(applyUpdate(held, { state: 'on', crowd: 0 }, START).hold, null)
  assert.equal(applyUpdate(held, { state: 'off' }, START).hold, null)
  for (const hold of [
    'full',
    {},
    { kind: 'nap' },
    { kind: 'full', until: START + MIN },
    { kind: 'closed', until: START },
    { kind: 'closed', until: START + 0.5 },
    { kind: 'closed', until: 1200 * MIN },
    { kind: 'closed', until: null, note: 'x' },
  ])
    assert.throws(() => applyUpdate(report, { hold }, START))
  assert.throws(() => applyUpdate(seed().reyna.general, full, START))
})
test('Plan B appears when full or late, offers the same service, and stays quiet otherwise', () => {
  const data = seed()
  assert.equal(plan(data), null)
  const late = plan(data, { minutes: '75' })
  assert.equal(late.reason, 'late')
  assert.deepEqual(
    late.options.map((f) => f.id),
    ['borja'],
  )
  data.carmen.general = applyUpdate(report, full, START)
  const result = plan(data)
  assert.equal(result.reason, 'full')
  assert.equal(result.options[0].id, 'borja')
  assert.ok(result.options.every((f) => f.id !== 'carmen' && f.level < 2))
  assert.equal(plan(data, { online: false }), null)
})
test('Plan B never sends families to a full clinic', () => {
  const data = seed()
  data.carmen.general = applyUpdate(report, full, START)
  data.borja.general = applyUpdate(data.borja.general, full, START)
  assert.ok(plan(data).options.every((f) => f.id !== 'borja'))
})
test('Every clinic and service has an entrance and checklist in three languages', () => {
  for (const f of facilities)
    for (const s of Object.keys(f.seed))
      for (const lang of [0, 1, 2]) {
        const guide = visitGuide(f, s, lang)
        assert.ok(guide.entrance && !/undefined|\.\./.test(guide.entrance))
        assert.ok(guide.bring.length > 1 && guide.bring.every(Boolean))
      }
})
test('Saved clinics survive damaged storage and ignore unknown clinics', () => {
  const box = new Map()
  const storage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) }
  const known = facilities.map((f) => f.id)
  assert.deepEqual(readSaved(storage, known), [])
  writeSaved(storage, toggleId(['gone'], 'borja'))
  assert.deepEqual(readSaved(storage, known), ['borja'])
  for (const bad of ['{oops', '{}', 'null']) {
    box.set('favorites', bad)
    assert.deepEqual(readSaved(storage, known), [])
  }
})
test('Care Circle shares directory details only', () => {
  const row = rowsFor('prenatal', seed(), { minutes: '45' })[0]
  const text = careMessage(row, 'http://127.0.0.1:4322', (english) => english)
  assert.match(text, /Carmen Health Center/)
  assert.match(text, /\?clinic=carmen$/)
  assert.doesNotMatch(text, /45 min|doctor|available/i)
  for (const name of Object.values(services)) assert.ok(!text.includes(name))
  assert.equal(linkedClinic('?clinic=borja', facilities), 'borja')
  assert.equal(linkedClinic('?clinic=<script>', facilities), null)
  assert.equal(linkedClinic('', facilities), null)
})
test('Booking links use the clinic’s own https page or none', () => {
  assert.equal(new URL(bookingPage('reyna', 'general').url).host, 'mrxuh.com.ph')
  assert.equal(new URL(bookingPage('borja', 'dental').url).protocol, 'https:')
  assert.equal(bookingPage('borja', 'lab'), null)
  assert.equal(bookingPage('carmen', 'general'), null)
})
