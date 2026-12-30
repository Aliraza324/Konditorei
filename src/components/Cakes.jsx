import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { cafe, cakes, pages } from '../content'
import { useT } from '../lang'
import Button from './Button'
import Photo from './Photo'
import Reveal from './Reveal'

const kinds = [
  ['wedding', { de: 'Hochzeitstorten', en: 'Wedding cakes' }, pages.wedding],
  ['custom', { de: 'Individuelle Torten', en: 'Custom cakes' }, pages.custom],
]

export default function Cakes() {
  const t = useT()
  const [kind, setKind] = useState('wedding')
  const page = kinds.find(([k]) => k === kind)[2]

  return (
    <section id="cakes" className="bg-paper text-ink">
      <div className="shell-x section-y">
        <Reveal className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="h-section">{t({ de: 'Torten für Ihren großen Tag', en: 'Cakes for your big day' })}</h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/80">
            {t({
              de: 'Farbe, Form und Thema besprechen wir gemeinsam. Bringen Sie gern eigene Bilder und Skizzen mit.',
              en: 'We plan colour, shape and theme together. Feel free to bring your own pictures and sketches.',
            })}
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 border-b border-ink/15 lg:mt-16">
          <div role="group" aria-label={t({ de: 'Tortenart wählen', en: 'Choose a kind of cake' })} className="flex gap-6 sm:gap-9">
            {kinds.map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={k === kind}
                onClick={() => setKind(k)}
                className={`relative min-h-13 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors duration-300 sm:text-base ${k === kind ? '' : 'text-ink/65 hover:text-ink'}`}
              >
                {t(label)}
                {k === kind && <motion.span layoutId="kind" className="absolute inset-x-0 -bottom-px h-0.5 bg-brand" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />}
              </button>
            ))}
          </div>
          <a href={page} target="_blank" rel="noreferrer" className="link hidden min-h-13 items-center font-semibold sm:inline-flex">
            {t({ de: 'Alle Details', en: 'All details' })}
          </a>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={kind} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {cakes[kind].map(([photo, alt], i) => (
              <motion.li
                key={photo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group aspect-[3/4] overflow-hidden bg-ink/5"
              >
                <Photo name={photo} alt={t(alt)} position="50% 42%" sizes="(min-width: 1024px) 25vw, 50vw" className="h-full w-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-105" />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <div className="mt-20 grid items-center gap-x-20 gap-y-10 lg:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <Reveal className="mx-auto w-full max-w-xs lg:max-w-md">
            <Photo
              name="tasting"
              sizes="28rem"
              className="aspect-[2151/2478] h-auto w-full"
              alt={t({ de: 'Probierpaket: geöffnete Schachtel mit acht nummerierten kleinen Törtchen', en: 'Tasting box: open carton with eight numbered miniature cakes' })}
            />
          </Reveal>
          <Reveal>
            <h3 className="text-[clamp(2.1rem,4.2vw,3.5rem)] leading-none tracking-[-0.015em]">{t({ de: 'Acht Sorten zum Probieren', en: 'Eight flavours to try first' })}</h3>
            <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-ink/80">
              {t({
                de: 'Das Probierpaket gibt es auf Vorbestellung. Für Hochzeitstorten melden Sie sich am besten zwei bis sechs Monate vorher. Wir liefern gegen einen kleinen Aufpreis.',
                en: 'The tasting box is made to order. For wedding cakes, get in touch two to six months ahead. We deliver for a small extra charge.',
              })}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button look="ink" href={`mailto:${cafe.email}?subject=${encodeURIComponent(t({ de: 'Anfrage: individuelle Torte', en: 'Custom cake enquiry' }))}`}>
                {t({ de: 'Torte anfragen', en: 'Ask about a cake' })}
              </Button>
              <Button href={cafe.cakeTel} look="outline">
                {cafe.cakePhone}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
