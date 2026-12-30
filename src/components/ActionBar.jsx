import { useEffect, useState } from 'react'
import { cafe } from '../content'
import { useT } from '../lang'
import Button from './Button'

/* Phones only: keeps calling in thumb reach between the hero and the visit section. */
export default function ActionBar() {
  const t = useT()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const visit = document.getElementById('visit')
    const update = () =>
      setVisible(hero.getBoundingClientRect().bottom < window.innerHeight * 0.4 && visit.getBoundingClientRect().top > window.innerHeight * 0.7)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-ink px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-paper transition-transform duration-500 ease-soft md:hidden ${visible ? '' : 'translate-y-full'}`}
    >
      <Button href={cafe.tel} className="flex-1">
        {t({ de: 'Tisch reservieren', en: 'Book a table' })}
      </Button>
      <a href={cafe.map} target="_blank" rel="noreferrer" className="inline-flex min-h-13 items-center border border-paper/40 px-5 font-semibold">
        {t({ de: 'Route', en: 'Map' })}
      </a>
    </div>
  )
}
