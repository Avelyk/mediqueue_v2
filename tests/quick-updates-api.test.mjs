import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import { MIN } from '../src/main/model.mjs'

test(
  'Quick updates reach families, answer city checks and need the right sign-in',
  { timeout: 8000 },
  async (t) => {
    process.env.PORT = '0'
    process.env.CUTOFF_REHEARSAL = '1'
    const { app } = await import('../server.mjs')
    t.after(() => app.close())
    if (!app.listening) await once(app, 'listening')
    const origin = 'http://127.0.0.1:' + app.address().port
    async function api(path, cookie = '', body) {
      const res = await fetch(origin + '/api/' + path, {
        method: body ? 'POST' : 'GET',
        headers: { origin, cookie, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      return {
        data: await res.json(),
        status: res.status,
        cookie: res.headers.get('set-cookie')?.split(';')[0],
      }
    }
    const staff = (await api('login', '', { id: 'carmen', pin: '2468' })).cookie
    const city = (await api('city/login', '', { pin: '7310' })).cookie
    const { start } = (await api('status')).data
    const desk = { id: 'carmen', service: 'vaccine', start }
    const send = (revision, patch, cookie = staff) => api('update', cookie, { ...desk, revision, patch })
    const full = { hold: { kind: 'full', until: null } }

    assert.equal((await send(0, full, '')).status, 403)
    // Vaccination ends at 3 PM, earlier than the model's general limit.
    assert.equal((await send(0, { hold: { kind: 'closed', until: 16 * 60 * MIN } })).status, 409)
    assert.equal((await api('city/request', city, { ...desk, revision: 0 })).status, 200)
    assert.equal((await send(0, full)).status, 200)
    assert.deepEqual((await api('display')).data.data.carmen.vaccine.hold, full.hold)
    const { ops } = (await api('status', city)).data
    assert.ok(ops.requests[0].resolved)
    const shift = (await api('status', staff)).data.handoff.rows.find((r) => r.service === 'vaccine')
    assert.ok(shift.events.some((e) => e.label === 'Marked full'))
    assert.equal((await send(1, { hold: null })).data.data.carmen.vaccine.hold, null)
  },
)
