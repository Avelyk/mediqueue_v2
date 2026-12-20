// Official clinic pages only, opened and read on 2026-12-20. Leave a clinic out
// until its own site publishes a booking page. Never guess a link.
// Labels are [English, Filipino, Bisaya].
const pages = {
  borja: {
    url: 'https://jrbgh.cagayandeoro.gov.ph/index.php/faqs',
    services: ['general', 'peds', 'prenatal', 'dental'],
    label: [
      'How to register for e-Konsulta, the hospital’s online consultation',
      'Paano magparehistro sa e-Konsulta, ang online na konsultasyon ng ospital',
      'Unsaon pagparehistro sa e-Konsulta, ang online nga konsultasyon sa ospital',
    ],
  },
  reyna: {
    url: 'https://mrxuh.com.ph/doctors/',
    services: ['general', 'peds', 'prenatal'],
    label: [
      'Find a doctor and schedule a visit',
      'Maghanap ng doktor at magpa-iskedyul',
      'Pangita og doktor ug pagpa-iskedyul',
    ],
  },
}

/** The clinic's own booking page for this service, or null when none is published. */
export function bookingPage(id, service) {
  const page = pages[id]
  return page?.services.includes(service) ? page : null
}
