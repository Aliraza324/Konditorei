import { cafe, shop } from '../content'
import { useT } from '../lang'
import Photo from './Photo'
import Reveal, { Frame } from './Reveal'

export default function Shop() {
  const t = useT()
  return (
    <section id="shop" className="bg-ink">
      <div className="shell-x section-y">
        <Reveal className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="h-section text-brand">{t({ de: 'Wahlen für zu Hause', en: 'Wahlen at home' })}</h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-paper/85">
            {t({ de: 'Kuchen und Torten bringt Ihnen Wolt bis an die Tür. ', en: 'Wolt brings our cakes right to your door. ' })}
            <a href={cafe.wolt} target="_blank" rel="noreferrer" className="link inline-block py-2 font-semibold whitespace-nowrap text-paper">
              {t({ de: 'Bei Wolt bestellen', en: 'Order on Wolt' })}
            </a>
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-3 lg:mt-16">
          {shop.map((s, i) => (
            <li key={s.photo}>
              <a href={s.href} target="_blank" rel="noreferrer" className="group block">
                <Frame className="aspect-[4/5]" delay={i * 0.1}>
                  <Photo name={s.photo} alt={t(s.alt)} position={s.position} sizes="(min-width: 640px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-105" />
                </Frame>
                <h3 className="mt-5 text-3xl">{t(s.title)}</h3>
                <p className="mt-2 leading-relaxed text-paper/80">{t(s.text)}</p>
                <span className="link mt-4 inline-block font-semibold">{t(s.link)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
