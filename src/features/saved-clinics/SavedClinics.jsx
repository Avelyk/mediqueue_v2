import React, { useState } from 'react'
import { Bookmark } from 'lucide-react'
import { facilities, status } from '../../main/model.mjs'
import { Badge, names } from '../../main/ui'
import { readSaved, toggleId, writeSaved } from './saved.mjs'
import './saved-clinics.css'

const known = facilities.map((f) => f.id)
const load = () => readSaved(localStorage, known)

export function useSavedClinics() {
  const [saved, setSaved] = useState(load)
  /** Returns true when the clinic is now saved. */
  function toggle(id) {
    // Read again so quick taps and other tabs don't overwrite each other.
    const next = toggleId(load(), id)
    setSaved(next)
    writeSaved(localStorage, next)
    return next.includes(id)
  }
  return [saved, toggle]
}

export function SaveButton({ f, on, toggle }) {
  return (
    <button
      className={'iconBtn save ' + (on ? 'on' : '')}
      aria-pressed={on}
      aria-label={(on ? 'Unsave ' : 'Save ') + f.name}
      onClick={() => toggle(f.id)}
    >
      <Bookmark fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}

/** Shortcuts to saved clinics, including those that don't list the chosen service. */
export function SavedStrip({ title, ids, service, data, now, open, t, lang }) {
  const clinics = facilities.filter((f) => ids.includes(f.id))
  if (!clinics.length) return null
  return (
    <section className="savedStrip" aria-label={title}>
      <h3>
        <Bookmark size={17} />
        {title}
      </h3>
      <div>
        {clinics.map((f) => (
          <button key={f.id} onClick={() => open(f.id)}>
            <span>{f.name}</span>
            {service in f.seed ? (
              <Badge level={status(f, service, data[f.id][service], now)} lang={lang} />
            ) : (
              <small>
                {t('Does not list ', 'Walang ', 'Walay ')}
                {names[lang][service]}
              </small>
            )}
          </button>
        ))}
      </div>
    </section>
  )
}
