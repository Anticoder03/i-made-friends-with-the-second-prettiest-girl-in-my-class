import { useEffect } from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Characters from '../components/Characters'
import Timeline from '../components/Timeline'
import Gallery from '../components/Gallery'
import ReadingInvitation from '../components/ReadingInvitation'
import Moments from '../components/Moments'
import Atmosphere from '../components/Atmosphere'

export default function Home() {
  useEffect(() => {
    document.title = 'Midnight with Umi — A Fan Reading Room'
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Characters />
      <Timeline />
      <Gallery />
      <ReadingInvitation />
      <Moments />
      <Atmosphere />
    </>
  )
}
