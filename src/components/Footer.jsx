import { useRef } from 'react'
import logo from '../assets/logo.webp'
import script from '../assets/wahlen.webp'
import { cafe, pages } from '../content'
import { useT } from '../lang'
import Icon from './Icon'

const newTab = { target: '_blank', rel: 'noreferrer' }
const quiet = 'inline-flex min-h-10 items-center text-paper/75 transition-colors hover:text-brand'

function Column({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-2xl text-brand">{title}</h2>
      <ul className="mt-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} {...newTab} className={quiet}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Detail({ icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-10 shrink-0 place-items-center border border-paper/20 text-brand">
        <Icon name={icon} />
      </span>
      <span className="min-w-0 leading-snug">
        <span className="block text-sm text-paper/70">{label}</span>
        <span className="mt-0.5 block font-semibold break-words">{children}</span>
      </span>
    </li>
  )
}

export default function Footer() {
  const t = useT()
  const mark = useRef(null)

  const follow = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = mark.current.getBoundingClientRect()
    mark.current.style.setProperty('--x', `${((e.clientX - box.left) / box.width) * 100}%`)
  }

  const strip = [
    ['Instagram', 'instagram', cafe.instagram, true],
    ['Facebook', 'facebook', cafe.facebook, true],
    [t({ de: 'Anrufen', en: 'Call' }), 'phone', cafe.tel],
    [t({ de: 'Route', en: 'Directions' }), 'pin', cafe.map, true],
  ]

  return (
    <footer className="bg-ink pb-20 md:pb-0">
      <div className="shell-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:gap-x-12 lg:py-24">
        <div className="col-span-2 lg:col-span-1">
          <img src={logo} alt="Café Konditorei Wahlen" width="760" height="113" loading="lazy" className="h-auto w-64" />
          <p className="mt-7 max-w-[34ch] leading-relaxed text-paper/80">
            {t({ de: 'Ihre Konditorei in Köln, seit 1911. Torten, Pralinen und Mittagstisch aus eigener Herstellung.', en: 'Your patisserie in Cologne since 1911. Cakes, pralines and lunch, all made in-house.' })}
          </p>
          <p className="mt-5">
            <a href={pages.news} {...newTab} className="link inline-flex min-h-11 items-center font-semibold">
              {t({ de: 'Speisekarte per Newsletter', en: 'Menu by newsletter' })}
            </a>
          </p>
        </div>

        <Column
          title={t({ de: 'Konditorei', en: 'Patisserie' })}
          links={[
            [t({ de: 'Konditorei', en: 'Overview' }), pages.konditorei],
            [t({ de: 'Hochzeitstorten', en: 'Wedding cakes' }), pages.wedding],
            [t({ de: 'Individuelle Torten', en: 'Custom cakes' }), pages.custom],
            ['Shop', pages.shop],
          ]}
        />
        <Column
          title="Café"
          links={[
            [t({ de: 'Das Café', en: 'The café' }), pages.cafe],
            [t({ de: 'Wochenkarte', en: 'Weekly menu' }), pages.menu],
            [t({ de: 'Aktuelles', en: 'News' }), pages.news],
            [t({ de: 'Historie', en: 'History' }), pages.history],
          ]}
        />

        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-2xl text-brand">{t({ de: 'Kontakt', en: 'Contact' })}</h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Detail icon="pin" label={t({ de: 'Adresse', en: 'Address' })}>
              {cafe.street}
              <br />
              {cafe.city}
            </Detail>
            <Detail icon="phone" label={t({ de: 'Telefon', en: 'Phone' })}>
              <a href={cafe.tel} className="-my-2.5 inline-block py-2.5 hover:text-brand">{cafe.phone}</a>
            </Detail>
            <Detail icon="mail" label="E-Mail">
              <a href={`mailto:${cafe.email}`} className="-my-2.5 inline-block py-2.5 hover:text-brand">{cafe.email}</a>
            </Detail>
            <Detail icon="clock" label={t({ de: 'Öffnungszeiten', en: 'Hours' })}>
              {t({ de: 'Di – Fr 11:00 – 18:00', en: 'Tue – Fri 11:00 – 18:00' })}
              <br />
              {t({ de: 'Sa – So 10:00 – 18:00', en: 'Sat – Sun 10:00 – 18:00' })}
            </Detail>
          </ul>
        </div>
      </div>

      <div className="border-y border-paper/15">
        <ul className="mx-auto grid max-w-[88rem] grid-cols-2 gap-px bg-paper/15 lg:grid-cols-4">
          {strip.map(([label, icon, href, external]) => (
            <li key={label} className="bg-ink">
              <a href={href} {...(external && newTab)} className="group flex min-h-16 items-center gap-3 px-4 font-semibold transition-colors duration-300 hover:bg-brand hover:text-ink sm:px-6">
                <Icon name={icon} />
                {label}
                <Icon name="out" className="ml-auto size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div onPointerMove={follow} className="shell-x py-12 lg:py-16" aria-hidden="true">
        <div ref={mark} className="wordmark mx-auto w-full max-w-[70rem]" style={{ '--script': `url("${script}")` }} />
      </div>

      <div className="border-t border-paper/15">
        <div className="shell-x flex items-center justify-between gap-6 py-6">
          <div>
            <ul className="flex flex-wrap gap-x-6">
              {[
                [t({ de: 'Impressum', en: 'Legal notice' }), pages.imprint],
                [t({ de: 'Datenschutz', en: 'Privacy' }), pages.privacy],
                [t({ de: 'AGB', en: 'Terms' }), pages.terms],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} {...newTab} className={quiet}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 max-w-[80ch] text-sm leading-relaxed text-paper/70">
              {t({
                de: 'Designkonzept, nicht die offizielle Website. Logo und Fotos gehören dem Café Konditorei Wahlen.',
                en: 'Design concept, not the official website. The logo and photos belong to Café Konditorei Wahlen.',
              })}
            </p>
          </div>
          <a href="#top" aria-label={t({ de: 'Nach oben', en: 'Back to top' })} className="grid size-12 shrink-0 place-items-center bg-brand text-ink transition-colors duration-300 hover:bg-paper">
            <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
