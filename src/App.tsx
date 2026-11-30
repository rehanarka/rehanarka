import { LazyMotion, domAnimation } from 'framer-motion'
import { ReactLenis } from 'lenis/react'
import BackgroundEffects from './components/BackgroundEffects'
import CursorGlow from './components/CursorGlow'
import PixelPet from './components/PixelPet'
import NavBar from './components/NavBar'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import HeroSection from './sections/HeroSection'
import StrengthsSection from './sections/StrengthsSection'
import AboutSection from './sections/AboutSection'
import ExperienceSection from './sections/ExperienceSection'
import ServicesSection from './sections/ServicesSection'
import WorkSection from './sections/WorkSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <ReactLenis root options={{ autoRaf: true, anchors: { offset: -96 }, duration: 1.05, smoothWheel: true }}>
        <main className="relative min-h-svh overflow-x-hidden bg-black text-slate-50">
          <BackgroundEffects />
          <CursorGlow />
          <PixelPet variant="teal" startRatio={0.2} />
          <PixelPet variant="pink" startRatio={0.72} />
          <ScrollProgress />
          <Preloader />
          <NavBar />
          <HeroSection />
          <StrengthsSection />
          <AboutSection />
          <ExperienceSection />
          <ServicesSection />
          <WorkSection />
          <ContactSection />
          <Footer />
        </main>
      </ReactLenis>
    </LazyMotion>
  )
}
