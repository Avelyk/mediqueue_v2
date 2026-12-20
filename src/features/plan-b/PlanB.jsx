import React from 'react'
import { ChevronRight, Route } from 'lucide-react'
import { clock } from '../../main/model.mjs'
import { Badge } from '../../main/ui'
import './plan-b.css'

function reasonText(reason, t) {
  return {
    full: t(
      'This clinic is full today.',
      'Puno na ang klinikang ito ngayon.',
      'Puno na kini nga klinika karon.',
    ),
    paused: t(
      'This clinic is temporarily closed.',
      'Pansamantalang sarado ang klinikang ito.',
      'Temporaryong sirado kini nga klinika.',
    ),
    closed: t(
      'This clinic has closed for today.',
      'Sarado na ang klinikang ito.',
      'Sirado na kini nga klinika.',
    ),
    off: t(
      'This service is not available here today.',
      'Wala rito ang serbisyong ito ngayon.',
      'Wala dinhi kini nga serbisyo karon.',
    ),
    ended: t(
      'Registration has ended here.',
      'Tapos na ang rehistro rito.',
      'Humana ang pagparehistro dinhi.',
    ),
    late: t(
      'You won’t make the cutoff here.',
      'Hindi ka aabot sa cutoff dito.',
      'Dili ka makaabot sa cutoff dinhi.',
    ),
  }[reason]
}

function facts(o, km, t) {
  return [
    km(o.km),
    o.private && t('Private · Fees apply', 'Pribado · May bayad', 'Pribado · Naay bayad'),
    o.r.cutoff &&
      t('Register before ', 'Magparehistro bago ', 'Pagparehistro sa dili pa ') + clock(o.r.cutoff),
  ]
    .filter(Boolean)
    .join(' · ')
}

/** One-line suggestion under a clinic in the results list. */
export function PlanBLine({ plan, open, km, t }) {
  const option = plan?.options[0]
  if (!option) return null
  return (
    <button className="planBLine" onClick={() => open(option.id)}>
      <Route />
      <span>
        <b>Plan B:</b> {option.name}
        <small>{facts(option, km, t)}</small>
      </span>
      <ChevronRight />
    </button>
  )
}

/** Full suggestion inside the clinic details. */
export default function PlanB({ plan, open, km, t, lang }) {
  if (!plan) return null
  return (
    <section className="planB">
      <h3>
        <Route />
        Plan B
      </h3>
      <p>
        {reasonText(plan.reason, t)}{' '}
        {plan.options.length
          ? t('Same service nearby:', 'Parehong serbisyo sa malapit:', 'Parehas nga serbisyo sa duol:')
          : t(
              'No other clinic has a current report that fits. Call before you travel.',
              'Walang ibang klinikang may bagong ulat. Tumawag muna.',
              'Walay laing klinika nga naay bag-ong ulat. Tawag una.',
            )}
      </p>
      {plan.options.map((o) => (
        <button className="option" key={o.id} onClick={() => open(o.id)}>
          <div>
            {o.name}
            <small>{facts(o, km, t)}</small>
            {!o.minutes && (
              <small>
                {t(
                  'Add your travel time to check the cutoff.',
                  'Ilagay ang oras ng biyahe para sa cutoff.',
                  'Ibutang ang oras sa biyahe para sa cutoff.',
                )}
              </small>
            )}
          </div>
          <Badge level={o.level} lang={lang} trip={!!o.trip.arrival} />
          <ChevronRight />
        </button>
      ))}
    </section>
  )
}
