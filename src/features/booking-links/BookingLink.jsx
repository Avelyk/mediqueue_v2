import React, { useState } from 'react'
import { ArrowUpRight, CalendarPlus, Copy } from 'lucide-react'
import { bookingPage } from './booking.mjs'
import './booking-links.css'

export default function BookingLink({ f, service, t, lang }) {
  const [copied, setCopied] = useState('')
  const page = bookingPage(f.id, service)
  async function copy() {
    try {
      await navigator.clipboard.writeText(page.url)
      setCopied(t('Booking link copied', 'Nakopya ang link', 'Nakopya ang link'))
    } catch {
      setCopied(page.url)
    }
  }
  return (
    <section className="booking">
      <h3>
        <CalendarPlus />
        {t('Book ahead', 'Magpa-appointment', 'Pagpa-appointment')}
      </h3>
      {page ? (
        <>
          <p>
            {page.label[lang]}.{' '}
            {t(
              'The clinic confirms your appointment. MediQueue does not hold a slot.',
              'Ang klinika ang magkukumpirma. Hindi nagrereserba ang MediQueue.',
              'Ang klinika ang mokumpirma. Dili moreserba ang MediQueue.',
            )}
          </p>
          <div className="line">
            <a className="btn" href={page.url} target="_blank" rel="noreferrer">
              {t('Open clinic page', 'Buksan ang pahina', 'Ablihi ang panid')}
              <ArrowUpRight />
            </a>
            <button className="btn" onClick={copy}>
              <Copy />
              {t('Copy link', 'Kopyahin ang link', 'Kopyaha ang link')}
            </button>
          </div>
          {copied && <small role="status">{copied}</small>}
        </>
      ) : (
        <p>
          {t(
            'We found no online booking page for this service here. Call the clinic to ask about appointments.',
            'Wala kaming nakitang online booking para rito. Tumawag sa klinika para sa appointment.',
            'Wala mi nakit-an nga online booking para ani. Tawag sa klinika para sa appointment.',
          )}
        </p>
      )}
    </section>
  )
}
