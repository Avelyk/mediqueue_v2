// Example guidance for the demo. Each clinic must confirm its own entrance and
// requirements before real use, so the screen always says to call first.
// Every entry is [English, Filipino, Bisaya].
const streets = {
  carmen: 'Mabolo St.',
  borja: 'J.V. Seriña St.',
  lapasan: 'San Juan 1',
  nmmc: 'Capitol Compound',
  kauswagan: 'NHA, Kauswagan',
  reyna: 'Hayes St.',
}
const validId = ['Valid ID', 'Valid ID', 'Valid ID']
const philhealth = [
  'PhilHealth ID, if you have one',
  'PhilHealth ID, kung mayroon',
  'PhilHealth ID, kung naa',
]
const guardianId = [
  'Parent or guardian’s ID',
  'ID ng magulang o tagapag-alaga',
  'ID sa ginikanan o tig-atiman',
]
const bring = {
  general: [
    validId,
    philhealth,
    ['List of current medicines', 'Listahan ng iniinom na gamot', 'Listahan sa gitumar nga tambal'],
  ],
  vaccine: [['Child’s vaccination card', 'Vaccination card ng bata', 'Vaccination card sa bata'], guardianId],
  prenatal: [
    [
      'Mother and Baby Book, if you have one',
      'Mother and Baby Book, kung mayroon',
      'Mother and Baby Book, kung naa',
    ],
    [
      'Past lab or ultrasound results',
      'Dating resulta ng lab o ultrasound',
      'Daan nga resulta sa lab o ultrasound',
    ],
    validId,
    philhealth,
  ],
  peds: [
    [
      'Child’s health record or vaccination card',
      'Health record o vaccination card ng bata',
      'Health record o vaccination card sa bata',
    ],
    guardianId,
    philhealth,
  ],
  dental: [
    validId,
    ['Past dental records, if any', 'Dating dental record, kung mayroon', 'Daan nga dental record, kung naa'],
  ],
  refill: [
    ['Current prescription', 'Kasalukuyang reseta', 'Bag-ong reseta'],
    validId,
    ['Medicine packet or box', 'Pakete o kahon ng gamot', 'Pakete o kahon sa tambal'],
  ],
  lab: [
    ['Doctor’s lab request', 'Lab request ng doktor', 'Lab request sa doktor'],
    validId,
    [
      'Ask if you need to fast',
      'Itanong kung kailangang mag-fasting',
      'Pangutana kung kinahanglan mag-fasting',
    ],
  ],
  certificate: [
    validId,
    [
      'Form from your school or employer, if any',
      'Form ng paaralan o trabaho, kung mayroon',
      'Form sa eskwelahan o trabaho, kung naa',
    ],
  ],
}
const fees = [
  'Payment. Ask about fees first',
  'Pambayad. Itanong muna ang halaga',
  'Bayad. Pangutana una sa presyo',
]

/** Entrance and checklist for one clinic and service, in the chosen language. */
export function visitGuide(f, service, lang) {
  const street = streets[f.id].replace(/\.$/, '') + '.'
  const entrance = f.hospital
    ? [
        'Outpatient (OPD) entrance, ' + street + ' Do not use the Emergency Room entrance.',
        'Pasukan ng Outpatient (OPD), ' + street + ' Huwag dumaan sa Emergency Room.',
        'Agianan sa Outpatient (OPD), ' + street + ' Ayaw agi sa Emergency Room.',
      ]
    : [
        'Main entrance, ' + street + ' Ask for the registration desk.',
        'Pangunahing pasukan, ' + street + ' Hanapin ang registration desk.',
        'Pangunang agianan, ' + street + ' Pangitaa ang registration desk.',
      ]
  return {
    entrance: entrance[lang],
    bring: [...bring[service], ...(f.private ? [fees] : [])].map((item) => item[lang]),
  }
}
