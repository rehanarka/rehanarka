import { m } from 'framer-motion'
import ContactForm from '../components/ContactForm'
import CvButton from '../components/CvButton'
import RevealText from '../components/RevealText'
import SocialLinks from '../components/SocialLinks'

export default function ContactSection() {
  return (
    <m.section id="contact" className="relative z-10 mx-auto grid min-h-[70svh] w-[min(1100px,calc(100%-32px))] gap-8 py-24 text-center md:grid-cols-[0.9fr_1.1fr] md:items-center md:text-left" initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }} whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
      <div>
        <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Contact</p>
        <h2 className="mx-auto max-w-4xl [font-family:var(--font-display)] text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.8] text-white"><RevealText text="GOT A PROJECT? LET’S TALK" /></h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 md:mx-0">I’m open to freelance work, internships, and team projects. Tell me what you’re building and I’ll tell you honestly whether I can help.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <SocialLinks />
          <CvButton />
        </div>
      </div>
      <ContactForm />
    </m.section>
  )
}
