import React from 'react'
import { DoorOpen, ListChecks, Phone } from 'lucide-react'
import { Call } from '../../main/ui'
import { visitGuide } from './guide.mjs'
import './before-you-go.css'

export default function BeforeYouGo({ f, service, t, lang }) {
  const guide = visitGuide(f, service, lang)
  return (
    <section className="beforeGo">
      <h3>{t('Before you go', 'Bago ka umalis', 'Sa dili pa ka molakaw')}</h3>
      <div>
        <DoorOpen />
        <div>
          <b>{t('Entrance', 'Pasukan', 'Agianan')}</b>
          <p>{guide.entrance}</p>
        </div>
      </div>
      <div>
        <ListChecks />
        <div>
          <b>{t('What to bring', 'Ano ang dadalhin', 'Unsay dad-on')}</b>
          {guide.bring.map((item) => (
            <label className="check" key={item}>
              <input type="checkbox" />
              {item}
            </label>
          ))}
        </div>
      </div>
      <div>
        <Phone />
        <div>
          <b>{t('Who to call', 'Sino ang tatawagan', 'Kinsay tawagan')}</b>
          <p>
            {t(
              'Clinic line. Ask: “Are you still taking walk-ins, and which entrance do I use?”',
              'Telepono ng klinika. Itanong: “Tumatanggap pa ba kayo ng walk-in, at saan ang pasukan?”',
              'Telepono sa klinika. Pangutana: “Modawat pa mo og walk-in, ug asa ang agianan?”',
            )}
          </p>
          <Call full f={f} t={t} />
        </div>
      </div>
      <small>
        {t(
          'Example entrance and checklist. Confirm both with the clinic.',
          'Halimbawa lang ang pasukan at listahan. Kumpirmahin sa klinika.',
          'Pananglitan ra ang agianan ug listahan. Kumpirmaha sa klinika.',
        )}
      </small>
    </section>
  )
}
