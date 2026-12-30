// Opening hours in Cologne time. Index 0 is Monday. null means closed.
export const regular = [null, [11, 18], [11, 18], [11, 18], [11, 18], [10, 18], [10, 18]]
const special = { '2026-12-28': [11, 18], '2026-12-31': null, '2027-01-01': null }

export const dayNames = {
  de: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
}

export function cologneNow(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Berlin',
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(date)
      .map((x) => [x.type, x.value]),
  )
  return { iso: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) + Number(p.minute) / 60 }
}

export const addDays = (iso, n) => new Date(Date.parse(`${iso}T00:00Z`) + n * 864e5).toISOString().slice(0, 10)
export const weekday = (iso) => (new Date(`${iso}T00:00Z`).getUTCDay() + 6) % 7
export const hoursOn = (iso) => (iso in special ? special[iso] : regular[weekday(iso)])

export function status({ iso, hour } = cologneNow()) {
  const today = hoursOn(iso)
  if (today && hour >= today[0] && hour < today[1]) {
    return { open: true, text: { de: `Jetzt geöffnet, bis ${today[1]}:00 Uhr`, en: `Open now, until ${today[1]}:00` } }
  }
  if (today && hour < today[0]) {
    return { open: false, text: { de: `Heute ab ${today[0]}:00 Uhr geöffnet`, en: `Opens today at ${today[0]}:00` } }
  }
  for (let n = 1; n < 14; n++) {
    const day = addDays(iso, n)
    const h = hoursOn(day)
    if (h) {
      const d = weekday(day)
      return {
        open: false,
        text: {
          de: `Geschlossen. Wieder da: ${dayNames.de[d]}, ${h[0]}:00 Uhr`,
          en: `Closed. Back on ${dayNames.en[d]} at ${h[0]}:00`,
        },
      }
    }
  }
}
