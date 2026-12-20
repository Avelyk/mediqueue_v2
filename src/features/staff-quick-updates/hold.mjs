import { clock } from '../../main/model.mjs'

/** Public wording for a paused service. The default translator keeps staff screens in English. */
export function holdText(hold, t = (english) => english) {
  if (hold.kind === 'full') return t('Full for today', 'Puno na ngayon', 'Puno na karon')
  return hold.until == null
    ? t('Temporarily closed today', 'Pansamantalang sarado ngayon', 'Temporaryong sirado karon')
    : t(
        'Temporarily closed, back at ',
        'Pansamantalang sarado, babalik ng ',
        'Temporaryong sirado, mobalik sa ',
      ) + clock(hold.until)
}
