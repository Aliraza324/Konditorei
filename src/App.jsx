import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import ActionBar from './components/ActionBar'
import Cakes from './components/Cakes'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import History from './components/History'
import Lunch from './components/Lunch'
import Pralines from './components/Pralines'
import Offers from './components/Offers'
import Shop from './components/Shop'
import Visit from './components/Visit'
import { Lang } from './lang'

export default function App() {
  const [lang, setLang] = useState('de')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <Lang value={lang}>
      <MotionConfig reducedMotion="user">
        <Header lang={lang} onLang={setLang} />
        <main>
          <Hero />
          <Offers />
          <Lunch />
          <Cakes />
          <Pralines />
          <History />
          <Shop />
          <Visit />
        </main>
        <Footer />
        <ActionBar />
      </MotionConfig>
    </Lang>
  )
}
