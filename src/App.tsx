import { motion, useScroll, useTransform } from 'framer-motion'
import PixelSnow from './components/PixelSnow'
import LogoLoop from './components/LogoLoop'
import ProfileCard from './components/ProfileCard'
import { SiLaravel, SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si'

const projects = [
  { title: 'SnackFlow', type: 'Commerce App', desc: 'Website penjualan snack dengan katalog, keranjang, checkout, dan dashboard admin.', stack: 'Laravel / React / MySQL' },
  { title: 'Portfolio Lab', type: 'Personal Site', desc: 'Landing page dark pixel dengan motion, layout responsif, dan visual yang tajam.', stack: 'React / Tailwind / Framer' },
  { title: 'Admin Console', type: 'Dashboard UI', desc: 'Interface dashboard untuk melihat data, status transaksi, dan aktivitas user secara cepat.', stack: 'TypeScript / API / Charts' },
]
const techLogos = [
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiLaravel />, title: 'Laravel', href: 'https://laravel.com' },
]

function App() {
  const { scrollYProgress } = useScroll()
  const heroTextY = useTransform(scrollYProgress, [0, 0.28], [0, -90])
  const heroPhotoY = useTransform(scrollYProgress, [0, 0.28], [0, -110])
  const heroPhotoOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.18])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.28])

  return (
    <main className="relative min-h-svh overflow-x-hidden bg-black text-slate-50">
      <PixelSnow className="fixed inset-0 z-0 pointer-events-none opacity-60" color="#ffffff" flakeSize={0.006} minFlakeSize={1} pixelResolution={120} speed={0.45} depthFade={7} farPlane={18} brightness={0.75} gamma={0.4545} density={0.12} variant="square" direction={125} />
      <motion.div className="fixed left-0 top-0 z-30 h-1 w-full origin-left bg-teal-300 shadow-[0_0_24px_rgba(94,234,212,0.75)]" style={{ scaleX: scrollYProgress }} />

      <motion.nav className="fixed left-1/2 top-5 z-20 flex min-h-14 w-[min(920px,calc(100%-32px))] -translate-x-1/2 items-center justify-between rounded-lg border border-white/15 bg-zinc-950/45 px-4 shadow-2xl shadow-black/35 backdrop-blur-xl" initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <a className="[font-family:var(--font-display)] text-3xl text-teal-300 no-underline drop-shadow-[0_0_18px_rgba(94,234,212,0.52)]" href="/">
          PORTO
        </a>
        <div className="flex gap-5">
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#work">Work</a>
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#about">About</a>
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#contact">Contact</a>
        </div>
      </motion.nav>

      <section className="relative z-10 mx-auto grid min-h-svh w-[min(1120px,calc(100%-32px))] items-center gap-10 px-0 pb-12 pt-32 text-center md:grid-cols-[1.15fr_0.85fr] md:text-left">
        <motion.div style={{ y: heroTextY, opacity: heroOpacity }} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }}>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300 md:text-5xl">Fullstack Developer</p>
          <h1 className="mx-auto max-w-5xl [font-family:var(--font-display)] text-[clamp(5rem,14vw,11.5rem)] font-normal leading-[0.78] text-white drop-shadow-[0_0_42px_rgba(94,234,212,0.22)] md:mx-0">CODING WITH LOVE</h1>
        </motion.div>

        <motion.div className="relative mx-auto aspect-4/5 w-[min(360px,82vw)] rounded-lg border border-white/15 bg-zinc-950/45 p-3 shadow-2xl shadow-teal-300/10 backdrop-blur-xl" style={{ y: heroPhotoY, opacity: heroPhotoOpacity }} initial={{ opacity: 0, scale: 0.92, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, delay: 0.25 }}>
            <ProfileCard name="Reihan Arka Permana" title='' handle="javicodes" status="Online" contactText="Contact Me" avatarUrl="/Foto.jpeg" miniAvatarUrl="/Foto.jpeg" showUserInfo={false} enableTilt={true} enableMobileTilt={false} onContactClick={() => console.log('Contact clicked')} behindGlowColor="rgba(94, 234, 212, 0.67)" behindGlowSize="55%" iconUrl="/assets/demo/iconpattern.png" behindGlowEnabled innerGradient="linear-gradient(145deg,rgba(94,234,212,0.32) 0%,rgba(20,184,166,0.18) 48%,rgba(255,255,255,0.06) 100%)"/>
        </motion.div>
      </section>

      <motion.section id="about" className="relative z-10 mx-auto grid w-[min(1100px,calc(100%-32px))] gap-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">About Me</p>
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">I BUILD WEB THAT FEELS ALIVE</h2>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
          <p className="text-base leading-8 text-slate-300 md:text-lg">Saya fokus bikin website yang tampilannya kuat, flow-nya jelas, dan tetap nyaman dipakai. Bagian yang saya suka: ngerapihin detail UI, bikin interaksi kecil terasa halus, dan menyambungkan frontend ke backend sampai produknya beneran jalan.</p>
        </div>
      </motion.section>

      <section id="work" className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-24">
        <motion.div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
          <div>
            <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Selected Work</p>
            <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">PROJECTS</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400 md:text-base">Beberapa arah project yang cocok ditaruh di portfolio kamu. Nanti tinggal ganti title dan deskripsinya sesuai project asli.</p>
        </motion.div>

        <motion.div className="relative flex justify-center items-center mb-10 h-28 overflow-hidden rounded-lg border border-white/10 bg-zinc-950/40 backdrop-blur-md" initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.65 }}>
          <LogoLoop logos={techLogos} speed={80} direction="left" logoHeight={52} gap={58} hoverSpeed={0} scaleOnHover fadeOut fadeOutColor="#000000" ariaLabel="Technology stack" />
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article className="group rounded-lg border border-white/10 bg-zinc-950/50 p-5 backdrop-blur-md transition duration-200 hover:border-teal-300/40 hover:bg-white/[0.06]" key={project.title} initial={{ opacity: 0, y: 60, rotateX: -12 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} whileHover={{ y: -8 }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}>
              <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">{project.type}</p>
              <h3 className="mt-5 [font-family:var(--font-display)] text-4xl font-normal leading-none text-white">{project.title}</h3>
              <p className="mt-4 min-h-24 text-sm leading-7 text-slate-400">{project.desc}</p>
              <p className="mt-8 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.18em] text-slate-500">{project.stack}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <motion.section id="contact" className="relative z-10 mx-auto grid min-h-[70svh] w-[min(1100px,calc(100%-32px))] place-items-center py-24 text-center" initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }} whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Contact</p>
          <h2 className="mx-auto max-w-4xl [font-family:var(--font-display)] text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.8] text-white">LET'S MAKE SOMETHING COOL</h2>
          <motion.a className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg border border-teal-300/60 bg-teal-300 px-6 [font-family:var(--font-display)] text-2xl text-black no-underline shadow-2xl shadow-teal-300/20" href="mailto:hello@example.com" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Email Me</motion.a>
        </div>
      </motion.section>
    </main>
  )
}

export default App
