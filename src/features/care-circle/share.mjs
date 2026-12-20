export const clinicLink = (origin, id) => origin + '/?clinic=' + encodeURIComponent(id)

/** Clinic ID from a shared link, or null when it isn't one we list. */
export function linkedClinic(search, facilities) {
  const id = new URLSearchParams(search).get('clinic')
  return facilities.some((f) => f.id === id) ? id : null
}

export const directionsLink = (f) =>
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(f.name + ', ' + f.address + ', Cagayan de Oro, Philippines')

/**
 * Text for a caregiver. It takes only public directory fields on purpose: a
 * service such as prenatal care would reveal why someone is visiting.
 */
export function careMessage({ name, address, phone, id }, origin, t) {
  return [
    name,
    address + ', Cagayan de Oro',
    phone,
    '',
    t('Directions: ', 'Direksyon: ', 'Direksyon: ') + directionsLink({ name, address }),
    t('Clinic page: ', 'Pahina ng klinika: ', 'Panid sa klinika: ') + clinicLink(origin, id),
  ].join('\n')
}
