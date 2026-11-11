import { Suspense, lazy } from 'react'
import { m, useScroll, useSpring, useTransform } from 'framer-motion'
import { useLenis } from 'lenis/react'
import CvButton from '../components/CvButton'
import Magnetic from '../components/Magnetic'
import RevealText from '../components/RevealText'
import SocialLinks from '../components/SocialLinks'

const ProfileCard = lazy(() => import('../components/ui/ProfileCard'))

export default function HeroSection() {
  const lenis = useLenis()
  const { scrollYProgress } = useScroll()
  const heroTextYRaw = useTransform(scrollYProgress, [0, 0.28], [0, -70])
  const heroPhotoYRaw = useTransform(scrollYProgress, [0, 0.28], [0, -72])
  const heroPhotoOpacityRaw = useTransform(scrollYProgress, [0, 0.24], [1, 0.56])
  const heroOpacityRaw = useTransform(scrollYProgress, [0, 0.24], [1, 0.5])
  const heroTextY = useSpring(heroTextYRaw, { stiffness: 90, damping: 24, mass: 0.35 })
  const heroPhotoY = useSpring(heroPhotoYRaw, { stiffness: 90, damping: 24, mass: 0.35 })
  const heroPhotoOpacity = useSpring(heroPhotoOpacityRaw, { stiffness: 110, damping: 26, mass: 0.28 })
  const heroOpacity = useSpring(heroOpacityRaw, { stiffness: 110, damping: 26, mass: 0.28 })

  const handleContactClick = () => {
    const target = document.getElementById('contact')
    if (!target) return
    if (lenis) lenis.scrollTo(target)
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative z-10 mx-auto grid min-h-svh w-[min(1120px,calc(100%-32px))] items-center gap-10 px-0 pb-12 pt-32 text-center md:grid-cols-[1.15fr_0.85fr] md:text-left">
      <m.div style={{ y: heroTextY, opacity: heroOpacity }} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }}>
        <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300 md:text-5xl">Fullstack Developer</p>
        <h1 className="mx-auto max-w-5xl [font-family:var(--font-display)] text-[clamp(5rem,14vw,11.5rem)] font-normal leading-[0.78] text-white drop-shadow-[0_0_42px_rgba(94,234,212,0.22)] md:mx-0"><RevealText text="CODING WITH LOVE" /></h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 md:mx-0 md:text-lg">Frontend, backend, and the boring parts in between. I take a project from an empty folder to something people can actually use.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <Magnetic>
            <m.a className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal-300 px-5 [font-family:var(--font-display)] text-2xl leading-none text-black no-underline shadow-2xl shadow-teal-300/20" href="#work" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>See Projects</m.a>
          </Magnetic>
          <Magnetic>
            <m.a className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-5 [font-family:var(--font-display)] text-2xl leading-none text-white no-underline backdrop-blur-md" href="#contact" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Let’s Talk</m.a>
          </Magnetic>
          <CvButton />
        </div>
        <SocialLinks className="mt-6 justify-center md:justify-start" />
      </m.div>

      <m.div className="relative mx-auto aspect-4/5 w-[min(360px,82vw)] rounded-lg bg-zinc-950/45 p-3 shadow-2xl shadow-teal-300/10 backdrop-blur-xl" style={{ y: heroPhotoY, opacity: heroPhotoOpacity }} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}>
        <Suspense fallback={<div className="grid h-full place-items-center overflow-hidden rounded-lg border border-teal-300/20 bg-zinc-950"><img className="h-full w-full object-cover" src="/profile-new.jpeg" alt="Reihan Arka Permana" /></div>}>
          <ProfileCard name="Reihan Arka Permana" title="Fullstack Developer" handle="rehanarka" status="Online" contactText="Contact Me" avatarUrl="/profile-new.jpeg" miniAvatarUrl="/profile-new.jpeg" onContactClick={handleContactClick} behindGlowColor="rgba(94, 234, 212, 0.67)" behindGlowSize="55%" iconUrl="/assets/demo/iconpattern.png" behindGlowEnabled innerGradient="linear-gradient(145deg,rgba(94,234,212,0.32) 0%,rgba(20,184,166,0.18) 48%,rgba(255,255,255,0.06) 100%)"/>
        </Suspense>
      </m.div>
    </section>
  )
}
