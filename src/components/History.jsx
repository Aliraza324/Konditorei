import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { history, pages } from '../content'
import { useT } from '../lang'
import Photo from './Photo'
import Reveal from './Reveal'

export default function History() {
  const t = useT()
  const [active, setActive] = useState(0)
  const [year, photo] = history[active]
  const alt = (y) => t({ de: `Café Wahlen, Bild zum Jahr ${y}`, en: `Café Wahlen, picture for ${y}` })

  return (
    <section id="history" className="bg-paper text-ink">
      <div className="shell-x section-y">
        <Reveal>
          <h2 className="h-section max-w-[18ch]">{t({ de: 'Seit 1911 in Familienhand', en: 'In the family since 1911' })}</h2>
        </Reveal>

        <div className="mt-10 gap-x-20 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <div className="sticky top-28 pt-10">
              <div className="relative aspect-[3/2] overflow-hidden bg-ink">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={photo}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    <Photo name={photo} alt={alt(year)} sizes="50vw" position={photo === 'h2011' ? '50% 12%' : '50% 50%'} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <ol className="lg:py-[14vh]">
            {history.map(([y, p, text], i) => (
              <motion.li
                key={y}
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: '-45% 0px -45% 0px' }}
                className={`pb-12 transition-opacity duration-500 last:pb-0 lg:py-9 ${i === active ? '' : 'lg:opacity-60'}`}
              >
                <div className="mb-4 aspect-[2/1] overflow-hidden bg-ink lg:hidden">
                  <Photo name={p} alt={alt(y)} sizes="100vw" position={p === 'h2011' ? '50% 12%' : '50% 50%'} />
                </div>
                <h3 className="text-[clamp(3.25rem,7vw,6rem)] leading-none tracking-[-0.03em]">{y}</h3>
                <p className="mt-3 max-w-[36ch] text-lg leading-relaxed">{t(text)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
        <p className="mt-12 lg:mt-0">
          <a href={pages.history} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
            {t({ de: 'Die ganze Geschichte', en: 'The full history' })}
          </a>
        </p>
      </div>
    </section>
  )
}
