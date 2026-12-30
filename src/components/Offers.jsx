import { useState } from 'react'
import { offers } from '../content'
import { useT } from '../lang'
import Photo from './Photo'
import Reveal, { Frame } from './Reveal'

const target = (href) => (href.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })

export default function Offers() {
  const t = useT()
  const [active, setActive] = useState(0)

  return (
    <section id="cafe" className="bg-paper text-ink">
      <div className="shell-x section-y">
        <Reveal className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="h-section">{t({ de: 'Vom Frühstück bis zur letzten Praline', en: 'From breakfast to the last praline' })}</h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/80">
            {t({
              de: 'Wir backen und kochen selbst, mit frischen Zutaten und ohne Fertigwaren. So hält es die Familie seit fünf Generationen.',
              en: 'We bake and cook everything ourselves, with fresh ingredients and nothing ready-made. The family has done it this way for five generations.',
            })}
          </p>
        </Reveal>

        {/* Phones and tablets: a photo for each. */}
        <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:hidden">
          {offers.map((o, i) => (
            <li key={o.photo} className={i === 0 ? 'sm:col-span-2' : ''}>
              <a href={o.href} {...target(o.href)} className="block">
                <Frame className={i === 0 ? 'aspect-[4/3] sm:aspect-[2/1]' : 'aspect-[4/3]'}>
                  <Photo name={o.photo} alt={t(o.alt)} position={o.position} sizes={i === 0 ? '100vw' : '(min-width: 640px) 50vw, 100vw'} />
                </Frame>
                <h3 className="mt-4 text-3xl">{t(o.name)}</h3>
                <p className="mt-1 leading-relaxed text-ink/75">{t(o.text)}</p>
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop: the list drives one large photo. */}
        <div className="mt-20 hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center gap-14 lg:grid xl:gap-24">
          <ul className="border-b border-ink/15">
            {offers.map((o, i) => (
              <li key={o.photo} className="border-t border-ink/15">
                <a
                  href={o.href}
                  {...target(o.href)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center gap-6 py-6"
                >
                  <span className={`font-display text-[clamp(1.9rem,3vw,3rem)] leading-none whitespace-nowrap font-medium tracking-[-0.015em] transition-[translate,color] duration-500 ease-soft ${i === active ? 'translate-x-3' : 'text-ink/50'}`}>
                    {t(o.name)}
                  </span>
                  <span className={`leading-snug transition-colors duration-500 ${i === active ? '' : 'text-ink/60'}`}>{t(o.text)}</span>
                </a>
              </li>
            ))}
          </ul>
          <Frame className="relative aspect-[4/5]">
            {offers.map((o, i) => (
              <div key={o.photo} aria-hidden={i !== active} className={`absolute inset-0 transition-[opacity,scale] duration-900 ease-soft ${i === active ? 'opacity-100' : 'scale-106 opacity-0'}`}>
                <Photo name={o.photo} alt={t(o.alt)} position={o.position} sizes="45vw" />
              </div>
            ))}
          </Frame>
        </div>
      </div>
    </section>
  )
}
