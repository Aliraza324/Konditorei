import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cafe } from '../content'
import { status } from '../hours'
import { useT } from '../lang'
import Button from './Button'

export default function Hero() {
  const t = useT()
  const still = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '18%'])
  const title = t({ de: ['Kaffee, Kuchen', 'und Kölner Tradition'], en: ['Coffee, cake and', 'Cologne tradition'] })

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <motion.div style={{ y }} className="hero-photo absolute inset-0 -z-10">
        <picture>
          <source media="(orientation: portrait)" srcSet="/hero-tall-640.webp 640w, /hero-tall-1080.webp 1080w" sizes="100vw" />
          <img
            src="/hero-1920.webp"
            srcSet="/hero-1280.webp 1280w, /hero-1920.webp 1920w, /hero-2560.webp 2560w"
            sizes="100vw"
            alt={t({ de: 'Der Gastraum des Café Wahlen mit weiß gedeckten Tischen und warmem Licht', en: 'The Café Wahlen dining room with white tablecloths and warm light' })}
            fetchPriority="high"
            className="h-full w-full object-cover portrait:object-[50%_30%]"
          />
        </picture>
      </motion.div>
      <div className="hero-shade absolute inset-0 -z-10" />

      <div className="shell-x pt-28 pb-10 lg:pb-16">
        <h1 className="text-[clamp(2.7rem,11.5vw,4.5rem)] leading-[0.95] tracking-[-0.025em] md:text-[clamp(4rem,min(8.4vw,15svh),9rem)]">
          {title.map((line, i) => (
            <span key={i} className="line -mb-[0.12em] block overflow-hidden pb-[0.16em]" style={{ '--d': `${150 + i * 130}ms` }}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <div className="mt-6 grid items-end gap-x-12 gap-y-7 lg:mt-9 lg:grid-cols-[1fr_auto]">
          <div className="rise" style={{ '--d': '450ms' }}>
            <p className="max-w-[44ch] text-lg leading-relaxed text-paper/90">
              {t({
                de: 'Familiengeführt seit 1911. Torten, Pralinen und Mittagstisch am Hohenstaufenring, alles aus eigener Herstellung.',
                en: 'Family-run since 1911. Cakes, pralines and lunch on Hohenstaufenring, all made in-house.',
              })}
            </p>
            <Status />
          </div>
          <div className="rise flex flex-col gap-3 sm:flex-row" style={{ '--d': '550ms' }}>
            <Button href={cafe.tel}>{t({ de: 'Tisch reservieren', en: 'Call to book a table' })}</Button>
            <Button href="#lunch" look="outline">
              {t({ de: 'Mittagstisch ansehen', en: 'See the lunch menu' })}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Status() {
  const t = useT()
  const [now, setNow] = useState(status)

  useEffect(() => {
    const id = setInterval(() => setNow(status()), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <p className="mt-4 flex items-center gap-3 font-semibold">
      <span className={`size-2.5 shrink-0 rounded-full border border-brand ${now.open ? 'bg-brand' : ''}`} aria-hidden="true" />
      {t(now.text)}
    </p>
  )
}
