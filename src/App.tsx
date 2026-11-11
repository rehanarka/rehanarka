import { LazyMotion, domAnimation } from 'framer-motion'
import BackgroundEffects from './components/BackgroundEffects'
import NavBar from './components/NavBar'
import ScrollProgress from './components/ScrollProgress'
import Footer from './components/Footer'
import HeroSection from './sections/HeroSection'
import StrengthsSection from './sections/StrengthsSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import WorkSection from './sections/WorkSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <main className="relative min-h-svh overflow-x-hidden bg-black text-slate-50">
        <BackgroundEffects />
        <ScrollProgress />
        <NavBar />
        <HeroSection />
        <StrengthsSection />
        <AboutSection />
        <ServicesSection />
        <WorkSection />
        <ContactSection />
        <Footer />
      </main>
    </LazyMotion>
  )
}
