import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import logo from '../assets/logo.webp'
import { cafe } from '../content'
import { useT } from '../lang'

const links = [
  [{ de: 'Café', en: 'Café' }, '#cafe'],
  [{ de: 'Mittagstisch', en: 'Lunch' }, '#lunch'],
  [{ de: 'Torten', en: 'Cakes' }, '#cakes'],
  [{ de: 'Pralinen', en: 'Pralines' }, '#pralines'],
  [{ de: 'Historie', en: 'History' }, '#history'],
  [{ de: 'Shop', en: 'Shop' }, '#shop'],
  [{ de: 'Kontakt', en: 'Contact' }, '#visit'],
]

export default function Header({ lang, onLang }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-paper transition-colors duration-500 ${scrolled || open ? 'bg-ink' : 'bg-transparent'}`}>
      <div className="shell-x flex h-16 items-center justify-between gap-3 lg:h-18">
        <a href="#top" onClick={() => setOpen(false)} className="min-w-0 shrink py-3">
          <img src={logo} alt="Café Konditorei Wahlen" width="760" height="113" className="h-auto w-44 min-[380px]:w-52 lg:w-60" />
        </a>

        <nav aria-label={t({ de: 'Hauptmenü', en: 'Main' })} className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="py-3 font-medium transition-colors hover:text-brand">
              {t(label)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:gap-4">
          <button
            type="button"
            onClick={() => onLang(lang === 'de' ? 'en' : 'de')}
            aria-label={lang === 'de' ? 'Switch to English' : 'Auf Deutsch umschalten'}
            className="grid size-11 place-items-center font-semibold transition-colors hover:text-brand"
          >
            {lang === 'de' ? 'EN' : 'DE'}
          </button>
          <a
            href={cafe.tel}
            className="hidden min-h-11 items-center border border-brand px-5 font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-brand hover:text-ink lg:inline-flex"
          >
            {cafe.phone}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t({ de: 'Menü schließen', en: 'Close menu' }) : t({ de: 'Menü öffnen', en: 'Open menu' })}
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 place-items-center lg:hidden"
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute inset-x-0 h-0.5 bg-current transition-all duration-300 ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <span className={`absolute inset-x-0 h-0.5 bg-current transition-all duration-300 ${open ? 'top-1 -rotate-45' : 'top-2.5'}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t({ de: 'Mobiles Menü', en: 'Mobile' })}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-ink lg:hidden"
          >
            <ul className="shell-x pt-4 pb-10">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={() => setOpen(false)} className="block py-2.5 border-b border-paper/15 font-display text-[clamp(1.9rem,9vw,2.75rem)] leading-tight font-medium hover:text-brand">
                    {t(label)}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <a href={cafe.tel} className="inline-flex min-h-13 items-center bg-brand px-6 font-semibold text-ink">
                  {cafe.phone}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
