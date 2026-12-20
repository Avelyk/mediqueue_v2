import React, { useState } from 'react'
import { CirclePause, Minus, Play, Plus, UsersRound, Zap } from 'lucide-react'
import { activeHold, clock, MIN } from '../../main/model.mjs'
import { Modal } from '../../main/ui'
import { holdText } from './hold.mjs'
import './quick-updates.css'

const STEP = 15 * MIN

/** One-tap changes for today only. Nothing here edits the regular service hours. */
export default function QuickUpdates({ r, now, name, end, publish }) {
  const [closing, setClosing] = useState(false)
  const hold = activeHold(r, now)
  const minute = Math.ceil(now / MIN) * MIN
  const returns = [30, 60, 120].map((n) => [n, minute + n * MIN]).filter(([, until]) => until < end)
  function close(until) {
    publish({ hold: { kind: 'closed', until } })
    setClosing(false)
  }
  return (
    <div
      className={'quickUpdates ' + (hold ? 'held' : '')}
      role="group"
      aria-label={'Quick updates for ' + name}
    >
      <strong>
        <Zap size={16} />
        {hold ? holdText(hold) : 'Quick updates'}
      </strong>
      {hold ? (
        <button className="btn" onClick={() => publish({ hold: null })}>
          <Play />
          Accept walk-ins again
        </button>
      ) : (
        <>
          <button className="btn" onClick={() => publish({ hold: { kind: 'full', until: null } })}>
            <UsersRound />
            Mark full
          </button>
          <button className="btn" onClick={() => setClosing(true)}>
            <CirclePause />
            Close temporarily
          </button>
        </>
      )}
      {r.cutoff && !hold && (
        <div className="quickCutoff">
          <button
            className="btn"
            aria-label={'Move ' + name + ' cutoff 15 minutes earlier'}
            disabled={r.cutoff - STEP <= now}
            onClick={() => publish({ cutoff: r.cutoff - STEP })}
          >
            <Minus />
            15
          </button>
          <span>Cutoff {clock(r.cutoff)}</span>
          <button
            className="btn"
            aria-label={'Move ' + name + ' cutoff 15 minutes later'}
            disabled={r.cutoff + STEP > end || r.cutoff + STEP <= now}
            onClick={() => publish({ cutoff: r.cutoff + STEP })}
          >
            <Plus />
            15
          </button>
        </div>
      )}
      {closing && (
        <Modal title="Close temporarily" close={() => setClosing(false)}>
          <p>
            {name} will show as closed until the time you pick, then reopen by itself. Regular hours stay the
            same.
          </p>
          {returns.map(([n, until]) => (
            <button className="option" key={n} onClick={() => close(until)}>
              {n < 60 ? n + ' minutes' : n / 60 + (n === 60 ? ' hour' : ' hours')}
              <small>Back at {clock(until)}</small>
            </button>
          ))}
          <button className="option" onClick={() => close(null)}>
            Rest of today
          </button>
        </Modal>
      )}
    </div>
  )
}
