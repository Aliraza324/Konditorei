import { cafe } from '../content'
import { cologneNow } from '../hours'
import { useT } from '../lang'
import Button from './Button'
import Photo from './Photo'
import Reveal, { Frame } from './Reveal'

const hours = [
  [{ de: 'Montag', en: 'Monday' }, { de: 'geschlossen', en: 'closed' }],
  [{ de: 'Dienstag bis Freitag', en: 'Tuesday to Friday' }, '11:00 – 18:00'],
  [{ de: 'Samstag und Sonntag', en: 'Saturday and Sunday' }, '10:00 – 18:00'],
]
// Shown only until the holidays are over.
if (cologneNow().iso <= '2027-01-01') {
  hours.push([{ de: '31.12. und 01.01.', en: '31 Dec and 1 Jan' }, { de: 'geschlossen', en: 'closed' }])
}

export default function Visit() {
  const t = useT()
  return (
    <section id="visit" className="bg-brand text-ink">
      <div className="shell-x grid items-center gap-x-16 gap-y-12 section-y lg:grid-cols-2 xl:gap-x-24">
        <Frame className="aspect-[4/3] lg:aspect-[4/5]">
          <Photo
            name="terrace"
            sizes="(min-width: 1024px) 60vw, 100vw"
            position="40% 50%"
            alt={t({ de: 'Die Konditorei Wahlen von außen mit rot-weißer Markise und Terrasse unter Bäumen', en: 'Konditorei Wahlen from the street, with its striped awning and terrace under the trees' })}
          />
        </Frame>

        <Reveal>
          <h2 className="h-section">{t({ de: 'Kommen Sie auf einen Kaffee', en: 'Come in for a coffee' })}</h2>
          <address className="mt-6 text-xl leading-relaxed not-italic">
            {cafe.street}, <span className="whitespace-nowrap">{cafe.city}</span>
          </address>

          <dl className="mt-6">
            {hours.map(([day, time]) => (
              <div key={t(day)} className="flex flex-wrap justify-between gap-x-6 border-t border-ink/30 py-3 text-lg">
                <dt>{t(day)}</dt>
                <dd className="font-semibold whitespace-nowrap tabular-nums">{t(time)}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 max-w-[52ch] leading-relaxed">
            {t({
              de: 'Reservieren können Sie telefonisch, für 4 bis 20 Personen. Nach 15:30 Uhr nehmen wir keine Reservierungen mehr an. Wir halten Ihren Tisch 30 Minuten frei.',
              en: 'Book by phone for groups of 4 to 20. We take no reservations after 3:30 pm. We hold your table for 30 minutes.',
            })}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={cafe.tel} look="ink" className="hover:bg-paper">{t({ de: `Anrufen: ${cafe.phone}`, en: `Call ${cafe.phone}` })}</Button>
            <Button href={cafe.map} target="_blank" rel="noreferrer" look="outline" className="hover:border-ink hover:bg-ink hover:text-paper">
              {t({ de: 'Route planen', en: 'Get directions' })}
            </Button>
          </div>
          <p className="mt-6">
            {t({ de: 'Lieber zu Hause? ', en: 'Rather stay in? ' })}
            <a href={cafe.wolt} target="_blank" rel="noreferrer" className="link inline-block py-2 decoration-ink font-semibold">
              {t({ de: 'Kuchen über Wolt liefern lassen', en: 'Get cake delivered with Wolt' })}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
