import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { pages, weeks } from '../content'
import { addDays, cologneNow, dayNames, weekday } from '../hours'
import { useT } from '../lang'
import Photo from './Photo'
import Reveal, { Frame } from './Reveal'

const plates = [
  ['roast', { de: 'Fleischgericht mit Bratensauce, Kartoffeln und Erbsen', en: 'Braised meat in gravy with potatoes and peas' }, '50% 75%'],
  ['salmon', { de: 'Belegtes Brot mit Räucherlachs und Ei', en: 'Bread with smoked salmon and egg' }, '50% 60%'],
  ['pancakes', { de: 'Reibekuchen mit Schwarzbrot und Suppe', en: 'Potato pancakes with dark bread and soup' }, '50% 70%'],
  ['toast', { de: 'Toast auf Silbertablett mit einem Glas Sekt', en: 'Toast on a silver tray with a glass of sparkling wine' }, '50% 70%'],
]

export default function Lunch() {
  const t = useT()
  const [today] = useState(() => cologneNow().iso)
  const monday = addDays(today, -weekday(today))
  const current = weeks.findIndex((w) => w.monday === monday)
  const [picked, setPicked] = useState(current === -1 ? weeks.length - 1 : current)
  const week = weeks[picked]

  return (
    <section id="lunch" className="bg-ink">
      <div className="shell-x section-y">
        <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] xl:gap-x-28">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-section text-brand">{t({ de: 'Mittagstisch', en: 'Lunch menu' })}</h2>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-paper/85">
              {t({
                de: 'Von 12 bis 16 Uhr, solange der Vorrat reicht. Alle Gerichte gibt es auch zum Mitnehmen.',
                en: 'From 12 to 4 pm, while it lasts. Every dish is also available to take away.',
              })}
            </p>
            <p className="mt-6 flex flex-wrap gap-x-7">
              <a href={week.pdf} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
                {t({ de: 'Karte als PDF', en: 'Menu as PDF (German)' })}
              </a>
              <a href={pages.news} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
                {t({ de: 'Karte per Newsletter', en: 'Menu by newsletter' })}
              </a>
            </p>
          </Reveal>

          <Reveal>
            <div role="group" aria-label={t({ de: 'Woche wählen', en: 'Choose a week' })} className="flex border-b border-paper/20">
              {weeks.map((w, i) => (
                <button
                  key={w.monday}
                  type="button"
                  aria-pressed={i === picked}
                  onClick={() => setPicked(i)}
                  className={`relative min-h-13 flex-1 px-1 font-semibold whitespace-nowrap transition-colors duration-300 sm:flex-none sm:px-6 ${i === picked ? '' : 'text-paper/65 hover:text-paper'}`}
                >
                  {w.label}
                  {i === picked && <motion.span layoutId="week" className="absolute inset-x-0 -bottom-px h-0.5 bg-brand" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />}
                </button>
              ))}
            </div>

            {current === -1 && (
              <p className="mt-6 leading-relaxed">
                {t({ de: 'Diese Karten sind nicht von dieser Woche. ', en: 'These menus are not from this week. ' })}
                <a href={pages.menu} target="_blank" rel="noreferrer" className="link font-semibold">
                  {t({ de: 'Aktuelle Karte öffnen', en: 'Open the current menu' })}
                </a>
              </p>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.ul key={week.monday} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                {week.days.map((dish, i) => {
                  const isToday = addDays(week.monday, i) === today
                  return (
                    <li
                      key={i}
                      aria-current={isToday ? 'date' : undefined}
                      className={`grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1.5 border-b border-paper/15 py-5 sm:grid-cols-[9rem_1fr_auto] ${isToday ? 'bg-brand px-4 text-ink sm:-mx-5 sm:px-5' : ''}`}
                    >
                      <h3 className="text-2xl leading-none font-semibold">{dayNamesFor(t, i)}</h3>
                      <p className={`col-span-2 row-start-2 leading-relaxed sm:col-span-1 sm:col-start-2 sm:row-start-1 ${dish ? '' : 'text-paper/60'}`}>
                        {dish ? t(dish[0]) : t({ de: 'Geschlossen', en: 'Closed' })}
                      </p>
                      {dish && <p className="font-semibold whitespace-nowrap tabular-nums sm:col-start-3">{dish[1]}</p>}
                    </li>
                  )
                })}
              </motion.ul>
            </AnimatePresence>
            <p className="mt-5 text-paper/65">{t({ de: 'Änderungen vorbehalten', en: 'Subject to change' })}</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-24 lg:grid-cols-4">
          {plates.map(([photo, alt, position], i) => (
            <li key={photo}>
              <Frame className="aspect-[3/4]" delay={i * 0.08}>
                <Photo name={photo} alt={t(alt)} position={position} sizes="(min-width: 1024px) 25vw, 50vw" />
              </Frame>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const dayNamesFor = (t, i) => t({ de: dayNames.de[i], en: dayNames.en[i] })
