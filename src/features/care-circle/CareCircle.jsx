import React, { useState } from 'react'
import { ArrowLeft, Copy, MessageSquare, Share2, ShieldCheck } from 'lucide-react'
import { Modal } from '../../main/ui'
import { careMessage } from './share.mjs'
import './care-circle.css'

const local = ['127.0.0.1', 'localhost'].includes(location.hostname)

export default function CareCircle({ f, t, close, back }) {
  const [result, setResult] = useState('')
  const message = careMessage(f, location.origin, t)
  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setResult(
        t('Copied. Paste it in your chat.', 'Nakopya na. I-paste sa chat.', 'Nakopya na. I-paste sa chat.'),
      )
    } catch {
      setResult(
        t(
          'Select the text above to copy it.',
          'Piliin ang teksto para kopyahin.',
          'Pilia ang teksto aron kopyahon.',
        ),
      )
    }
  }
  return (
    <Modal title="Care Circle" close={close} wide>
      <div className="stack">
        <button className="link" onClick={back}>
          <ArrowLeft />
          {f.name}
        </button>
        <p>
          {t(
            'Send the clinic and directions to whoever is helping with the visit.',
            'Ipadala ang klinika at direksyon sa kasama mo sa pagbisita.',
            'Ipadala ang klinika ug direksyon sa imong kauban sa pagbisita.',
          )}
        </p>
        <pre className="careMessage">{message}</pre>
        <p className="carePrivacy">
          <ShieldCheck />
          {t(
            'This is everything that gets shared. Your chosen service, travel time and health details are left out.',
            'Ito lang ang ibabahagi. Hindi kasama ang serbisyo, oras ng biyahe at detalye ng kalusugan.',
            'Kini ra ang ipaambit. Dili apil ang serbisyo, oras sa biyahe ug detalye sa panglawas.',
          )}
        </p>
        {local && (
          <p className="notice">
            {t(
              'Demo: the clinic page link opens only on this computer. The directions link works anywhere.',
              'Demo: sa computer na ito lang bubukas ang pahina ng klinika. Gagana kahit saan ang direksyon.',
              'Demo: dinhi ra nga computer moabli ang panid sa klinika. Mogana bisan asa ang direksyon.',
            )}
          </p>
        )}
        <div className="actions">
          <button className="btn primary" onClick={copy}>
            <Copy />
            {t('Copy', 'Kopyahin', 'Kopyaha')}
          </button>
          <a className="btn" href={'sms:?&body=' + encodeURIComponent(message)}>
            <MessageSquare />
            {t('Text', 'I-text', 'I-text')}
          </a>
          {navigator.share && (
            <button
              className="btn"
              onClick={() =>
                navigator.share({ title: f.name, text: message }).catch((e) => {
                  if (e.name !== 'AbortError') copy()
                })
              }
            >
              <Share2 />
              {t('Share', 'Ibahagi', 'Ipaambit')}
            </button>
          )}
        </div>
        {result && <p role="status">{result}</p>}
      </div>
    </Modal>
  )
}
