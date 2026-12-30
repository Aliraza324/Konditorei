import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { pages } from '../content'
import { useT } from '../lang'
import Photo from './Photo'
import Reveal from './Reveal'

const boxes = [
  ['150', 'w-[70%] aspect-[418/436]', { de: 'Kleine fliederfarbene Pralinenschachtel mit violetter Schleife', en: 'Small lilac praline box with a violet bow' }],
  ['250', 'w-[84%] aspect-[491/454]', { de: 'Fliederfarbene Pralinenschachtel mit Blüten und grüner Schleife', en: 'Lilac praline box with flowers and a green ribbon' }],
  ['500', 'w-full aspect-[600/571]', { de: 'Große fliederfarbene Pralinenschachtel mit weißer Schleife', en: 'Large lilac praline box with a white bow' }],
]

export default function Pralines() {
  const t = useT()
  const still = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], still ? ['-10%', '-10%'] : ['0%', '-20%'])

  return (
    <section id="pralines" className="overflow-hidden bg-ink">
      <div ref={ref} className="h-44 overflow-hidden sm:h-64 lg:h-96">
        <motion.div style={{ x }} className="h-full w-[max(125%,46rem)]">
          <Photo name="pralines" sizes="(min-width: 640px) 125vw, 46rem" alt={t({ de: 'Reihen handgemachter Pralinen in der Theke', en: 'Rows of handmade pralines on the counter' })} />
        </motion.div>
      </div>

      <div className="shell-x section-y">
        <Reveal className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
          <h2 className="h-section text-brand">{t({ de: 'Pralinen aus unserer Backstube', en: 'Pralines from our own kitchen' })}</h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-paper/85">
            {t({
              de: 'In eigener Herstellung, in vielen Sorten an der Theke im Laden. Als Geschenk packen wir sie in drei Größen und verschiedenen Farben ein.',
              en: 'Made in-house, in many flavours at the counter in our shop. As a gift, we wrap them in three sizes and a choice of colours.',
            })}
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-3 items-end gap-2 sm:gap-8 lg:mt-14">
          {boxes.map(([grams, width, alt], i) => (
            <li key={grams}>
              <Reveal delay={i * 0.12}>
                <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className={`mx-auto ${width}`}>
                  <Photo name={`box-${grams}`} alt={t(alt)} sizes="33vw" className="soft-edge h-full w-full object-contain" />
                </motion.div>
                <p className="mt-3 text-center font-display text-[clamp(1.5rem,4vw,2.75rem)] font-medium whitespace-nowrap lining-nums">{grams} g</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center">
          <a href={pages.konditorei} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
            {t({ de: 'Mehr aus der Konditorei', en: 'More from the patisserie' })}
          </a>
        </p>
      </div>
    </section>
  )
}
