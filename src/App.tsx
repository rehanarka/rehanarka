import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m, useScroll, useSpring, useTransform } from 'framer-motion'

const PixelSnow = lazy(() => import('./components/PixelSnow'))
const ProfileCard = lazy(() => import('./components/ProfileCard'))
const TechLogoLoop = lazy(() => import('./components/TechLogoLoop'))

const contactEmail = 'rehanarka35@gmail.com'

const strengths = [
  { value: '10+', label: 'Web projects', desc: 'Built multiple web projects with focus on frontend interaction, backend systems, and clean user experience.' },
  { value: 'UI', label: 'Thoughtful interface', desc: 'I like clean layouts, clear spacing, and screens that feel easy to use.' },
  { value: 'API', label: 'System behind it', desc: 'I also handle auth, CRUD, databases, and the data flow behind the UI.' },
]

const services = [
  { title: 'Web Application Development', desc: 'Developing modern fullstack applications with responsive frontend, backend architecture, and database integration.' },
  { title: 'Frontend & Interaction', desc: 'Crafting clean interfaces, smooth animations, and user-focused experiences across devices.' },
  { title: 'Problem Solving Through Technology', desc: 'Building digital solutions that are not only visually appealing, but also functional and meaningful for users.' },
]

const projects = [
  { title: 'KosJemberan', type: 'Fullstack Nextjs App',team: 'Personal Project', desc: 'A boarding house search platform for Jember, with listings, filters, pricing, and facility details.', detail: 'KosJemberan was built to make finding a boarding house in Jember less tiring. It includes listings, filters, detail pages, photo galleries, pricing, facilities, and nearby campus info. The goal is simple: users should know whether a place fits them before asking too many questions.', stack: 'Nextjs / TypeScript / Supabase', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(94,234,212,0.32),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)', cover: '/projects/kosjemberan-cover.jpg', gallery: ['/projects/kosjemberan-showcase.jpg'], url: 'https://kosjemberan.com' },
  { title: 'VISO', type: 'Smart Attendance Platform', team: 'Personal Project', desc: 'A modern attendance system with role-based dashboards, face recognition, and GPS checks.', detail: 'VISO is a smart attendance management web app built with Next.js, TypeScript, Supabase, and a separate FastAPI AI service. The system supports company/admin and employee flows, workspace registration, employee activation, Supabase-driven dashboards, face registration with quality checks, attendance verification through a camera modal, GPS radius validation, employee and department management, shift schedules, manual attendance corrections, reports, and company settings. The AI service handles face detection and recognition with InsightFace, OpenCV, and ONNX Runtime, while employee data and embeddings are managed through Supabase with Auth, PostgreSQL, RLS policies, and RPC helpers.', stack: 'Next.js / Supabase / FastAPI', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(52,211,153,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#022c22,#020617)', cover: '/projects/viso-cover.png', gallery: ['/projects/viso-cover.png'], url: 'https://viso-chi.vercel.app/' },
  { title: 'SchoolTechIndonesia', type: 'School Management System', team: 'Team Project', desc: 'A web-based school management platform for academic administration and extracurricular activities.', detail: 'SchoolTechIndonesia is a web-based school management platform that helps schools manage academic and administrative activities more efficiently. I contributed to the extracurricular module, covering master data, categories, member management, schedules, attendance, and assessments. The backend was built with Golang using clean architecture, separating handlers, services, repositories, interfaces, models, and routes. The platform also applies role-based access so school administrators, teachers, coaches, and students can access features and data based on their responsibilities. I also supported frontend API integration and debugging for API responses, dropdown data, permissions, and menu visibility.', stack: 'Vue / Golang / REST API', role: 'Backend Developer', image: 'linear-gradient(135deg,rgba(96,165,250,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1e3a8a,#020617)', cover: '/projects/schooltech-cover.png', gallery: ['/projects/schooltech.png'], url: '',},
  { title: 'SnackFlow', type: 'Fullstack Laravel App', team: 'Personal Project', desc: 'A snack store website with product catalog, cart, checkout, and admin dashboard.', detail: 'SnackFlow started from a simple idea: helping a small store handle orders more neatly. Customers can browse products, add items to cart, and checkout. Admins can manage products and orders without digging through raw data.', stack: 'Laravel / Blade / MySQL', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(94,234,212,0.32),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)', cover: '/projects/snackflow-cover.jpg', gallery: ['/projects/snackflow-cover.jpg'], url: '' },
  { title: 'TokoFlora', type: 'Fullstack Laravel App', team: 'Personal Project', desc: 'A store management app for stock, transactions, and simple reports.', detail: 'TokoFlora helps small store owners move away from messy manual notes. The main focus is stock tracking, transactions, and reports that are easy for the owner to read.', stack: 'Laravel / Blade / MySQL', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(52,211,153,0.3),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)', cover: '/projects/tokoflora-cover.jpg', gallery: ['/projects/tokoflora-cover.jpg'], url: '' },
  { title: 'Monage', type: 'Fullstack Laravel App', team: 'Personal Project', desc: 'A daily finance tracker for income, expenses, and balance.', detail: 'Monage is a Laravel project for tracking money in and out. I kept the flow simple: add a transaction, check the summary, and understand the current balance without a complicated screen.', stack: 'Laravel / Blade / MySQL', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(59,130,246,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1e3a8a,#020617)', cover: '/projects/monage-cover.jpg', gallery: ['/projects/monage-cover.jpg'], url: '' },
  { title: 'Hitungin', type: 'Fullstack Nextjs App', team: 'Personal Project', desc: 'A personal budgeting app to manage money until the next payday.', detail: 'Hitungin came from a very real problem: monthly money can disappear without warning. Users can set a budget, add fixed expenses, create a saving target, track daily transactions, and see their daily spending limit. There is also an analysis page to help users understand their spending habits.', stack: 'Next.js / TypeScript / Supabase', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(59,130,246,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1d4ed8,#020617)', cover: '/projects/hitungin-cover.jpg', gallery: ['/projects/hitungin-cover.jpg'], url: 'https://hitungin-eight.vercel.app/' },
  { title: 'TALUNA', type: 'Interactive Education Website',team: 'Personal Project',  desc: 'An interactive learning site about gold mining and the Banyuwangi coast.', detail: 'TALUNA is an educational website built with React + Vite. It explores the connection between gold mining and the coastal environment in Banyuwangi. I designed it like an exploration page, with a video background, information markers, learning modules, detail popups, and access to an educational quiz.', stack: 'React / Vite / Tailwind CSS', role: 'Frontend Developer', image: 'linear-gradient(135deg,rgba(251,191,36,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#0f766e,#082f49)', cover: '/projects/taluna-cover.jpg', gallery: ['/projects/taluna-cover.jpg'], url: 'https://taluna.vercel.app' },
  { title: 'Knitby', type: 'Frontend Catalog Website', team: 'Personal Project', desc: 'A crochet brand profile and catalog website built to introduce handmade products.', detail: 'Knitby is a React frontend project for a crochet brand. The website is not built as a full buying and selling platform yet. It focuses on introducing the brand, showing the crochet catalog, highlighting custom orders, and giving visitors an easy way to contact through WhatsApp.', stack: 'React / Vite / Tailwind CSS', role: 'Frontend Developer', image: 'linear-gradient(135deg,rgba(244,114,182,0.3),rgba(15,23,42,0.95)),linear-gradient(45deg,#831843,#3b0764)', cover: '/projects/knitby-cover.png', gallery: ['/projects/knitby-cover.png'], url: 'https://knitby.vercel.app' },
]
function App() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
  const [projectScrollProgress, setProjectScrollProgress] = useState(0)
  const [loadEffects, setLoadEffects] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const projectScrollerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll()
  const heroTextYRaw = useTransform(scrollYProgress, [0, 0.28], [0, -70])
  const heroPhotoYRaw = useTransform(scrollYProgress, [0, 0.28], [0, -72])
  const heroPhotoOpacityRaw = useTransform(scrollYProgress, [0, 0.24], [1, 0.56])
  const heroOpacityRaw = useTransform(scrollYProgress, [0, 0.24], [1, 0.5])
  const heroTextY = useSpring(heroTextYRaw, { stiffness: 90, damping: 24, mass: 0.35 })
  const heroPhotoY = useSpring(heroPhotoYRaw, { stiffness: 90, damping: 24, mass: 0.35 })
  const heroPhotoOpacity = useSpring(heroPhotoOpacityRaw, { stiffness: 110, damping: 26, mass: 0.28 })
  const heroOpacity = useSpring(heroOpacityRaw, { stiffness: 110, damping: 26, mass: 0.28 })
  const handleProjectScroll = () => {
    const scroller = projectScrollerRef.current
    if (!scroller) return
    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    setProjectScrollProgress(maxScroll > 0 ? scroller.scrollLeft / maxScroll : 0)
  }
  useEffect(() => {
    const id = window.setTimeout(() => setLoadEffects(true), 1200)
    return () => window.clearTimeout(id)
  }, [])
  const handleContactChange = (field: keyof typeof contactForm, value: string) => {
    setContactForm((current) => ({ ...current, [field]: value }))
  }
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${contactForm.name || 'visitor'}`)
    const body = encodeURIComponent([
      `Name: ${contactForm.name || '-'}`,
      `Email: ${contactForm.email || '-'}`,
      '',
      contactForm.message || 'Hi Reihan, I want to talk about a project.',
    ].join('\n'))
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  return (
    <LazyMotion features={domAnimation}>
    <main className="relative min-h-svh overflow-x-hidden bg-black text-slate-50">
      {loadEffects && (
        <Suspense fallback={null}>
          <PixelSnow className="fixed inset-0 z-0 pointer-events-none opacity-60 " color="#ffffff" flakeSize={0.006} minFlakeSize={1} pixelResolution={120} speed={0.45} depthFade={7} farPlane={18} brightness={0.75} gamma={0.4545} density={0.12} variant="square" direction={125} />
        </Suspense>
      )}
      <m.div className="fixed left-0 top-0 z-30 h-1 w-full origin-left bg-teal-300 shadow-[0_0_24px_rgba(94,234,212,0.75)]" style={{ scaleX: scrollYProgress }} />

      <m.nav className="fixed left-1/2 top-5 z-20 flex min-h-14 w-[min(920px,calc(100%-32px))] -translate-x-1/2 items-center justify-between rounded-lg border border-white/15 bg-zinc-950/45 px-4 shadow-2xl shadow-black/35 backdrop-blur-xl" initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <a className="[font-family:var(--font-display)] text-3xl text-teal-300 no-underline drop-shadow-[0_0_18px_rgba(94,234,212,0.52)]" href="/">
          PORTO
        </a>
        <div className="flex gap-5">
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#about">About</a>
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#work">Work</a>
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#contact">Contact</a>
        </div>
      </m.nav>

      <section className="relative z-10 mx-auto grid min-h-svh w-[min(1120px,calc(100%-32px))] items-center gap-10 px-0 pb-12 pt-32 text-center md:grid-cols-[1.15fr_0.85fr] md:text-left">
        <m.div style={{ y: heroTextY, opacity: heroOpacity }} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }}>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300 md:text-5xl">Fullstack Developer</p>
          <h1 className="mx-auto max-w-5xl [font-family:var(--font-display)] text-[clamp(5rem,14vw,11.5rem)] font-normal leading-[0.78] text-white drop-shadow-[0_0_42px_rgba(94,234,212,0.22)] md:mx-0">CODING WITH LOVE</h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 md:mx-0 md:text-lg">I like building websites from start to finish — designing the interface, connecting the backend, and making sure everything works smoothly for users.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <m.a className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal-300 px-5 [font-family:var(--font-display)] text-2xl leading-none text-black no-underline shadow-2xl shadow-teal-300/20" href="#work" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>See Projects</m.a>
            <m.a className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-5 [font-family:var(--font-display)] text-2xl leading-none text-white no-underline backdrop-blur-md" href="#contact" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Let’s Talk</m.a>
          </div>
        </m.div>

        <m.div className="relative mx-auto aspect-4/5 w-[min(360px,82vw)] rounded-lg bg-zinc-950/45 p-3 shadow-2xl shadow-teal-300/10 backdrop-blur-xl" style={{ y: heroPhotoY, opacity: heroPhotoOpacity }} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}>
          <Suspense fallback={<div className="grid h-full place-items-center overflow-hidden rounded-lg border border-teal-300/20 bg-zinc-950"><img className="h-full w-full object-cover" src="/profile-new.jpeg" alt="Reihan Arka Permana" /></div>}>
            <ProfileCard name="Reihan Arka Permana" title='' handle="javicodes" status="Online" contactText="Contact Me" avatarUrl="/profile-new.jpeg" miniAvatarUrl="/profile-new.jpeg" showUserInfo={false} enableTilt={true} enableMobileTilt={false} onContactClick={() => console.log('Contact clicked')} behindGlowColor="rgba(94, 234, 212, 0.67)" behindGlowSize="55%" iconUrl="/assets/demo/iconpattern.png" behindGlowEnabled innerGradient="linear-gradient(145deg,rgba(94,234,212,0.32) 0%,rgba(20,184,166,0.18) 48%,rgba(255,255,255,0.06) 100%)"/>
          </Suspense>
        </m.div>
      </section>

      <m.section className="relative z-10 mx-auto grid w-[min(1100px,calc(100%-32px))] gap-4 pb-16 md:grid-cols-3" initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
        {strengths.map((item, index) => (
          <m.div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md" key={item.label} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.5, delay: index * 0.08 }}>
            <p className="[font-family:var(--font-display)] text-5xl leading-none text-teal-300">{item.value}</p>
            <h3 className="mt-3 text-lg font-semibold text-white">{item.label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.desc}</p>
          </m.div>
        ))}
      </m.section>

      <m.section id="about" className="relative z-10 mx-auto grid w-[min(1100px,calc(100%-32px))] gap-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">About Me</p>
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">  I BUILD WEBSITES THAT FEEL ALIVE</h2>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
            <p className="text-base leading-8 text-slate-300 md:text-lg">Hi, I’m Arka, an active Information Systems student at Universitas Jember who enjoys building websites and web applications by focusing on user needs and solving real problems. I like creating interfaces that feel clear and easy to use, while also making sure the system behind them works properly and helps users interact more comfortably and efficiently.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-teal-300/20 bg-teal-300/10 p-4">
              <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">What I aim for</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Websites that are easy to understand, comfortable to use, and able to solve user problems in a simple and clear way.</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-zinc-950/70 p-4">
              <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">How I work</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">I start by understanding what users actually need, then build the system and interface step by step to create a smoother and more useful experience.</p>
            </div>
          </div>
        </div>
      </m.section>
      <section className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-20">
        <m.div className="mb-8 max-w-2xl" initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">What I Can Help With</p>
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">FROM IDEA TO WORKING WEBSITE</h2>
        </m.div>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service, index) => (
            <m.div className="group rounded-lg border border-white/10 bg-zinc-950/75 p-5 shadow-2xl shadow-black/20 transition hover:border-teal-300/50 hover:bg-zinc-900/80" key={service.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -6 }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.5, delay: index * 0.08 }}>
              <span className="[font-family:var(--font-display)] text-4xl leading-none text-teal-300">0{index + 1}</span>
              <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{service.desc}</p>
            </m.div>
          ))}
        </div>
      </section>

      <section id="work" className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-24">
        <m.div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
          <div>
            <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Selected Work</p>
            <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">PROJECTS</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400 md:text-base">Turning ideas into functional and meaningful web experiences.</p>
        </m.div>

        <m.div className="relative mb-10 flex h-28 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-zinc-950/40 backdrop-blur-md" initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.65 }}>
          {loadEffects && (
            <Suspense fallback={<div className="[font-family:var(--font-display)] text-3xl text-teal-300">Loading Stack</div>}>
              <TechLogoLoop />
            </Suspense>
          )}
        </m.div>

        <div className="relative">
          <div ref={projectScrollerRef} className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 py-8 [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" onScroll={handleProjectScroll}>
          {projects.map((project, index) => (
            <m.button className="group relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-lg border border-white/10 bg-zinc-950/80 text-left text-slate-100 shadow-2xl shadow-black/30 transition duration-200 hover:border-teal-300/70 hover:bg-zinc-900/90 sm:w-[430px]" key={project.title} type="button" onClick={() => setSelectedProject(project)} initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}>
              <m.div className="absolute left-0 top-0 z-20 h-1 w-full origin-left bg-teal-300" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false, amount: 0.7 }} transition={{ duration: 0.7, delay: index * 0.12 }} />
              <div className="relative h-56 overflow-hidden bg-slate-100" style={{ background: project.image }}>
                {project.cover && <img className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-105" src={project.cover} alt={`${project.title} cover`} loading="lazy" />}
                <div className="absolute right-0 top-0 rounded-bl-lg border-b border-l border-white/10 bg-teal-300 px-4 py-3 [font-family:var(--font-display)] text-2xl leading-none text-black">{project.team}</div>
              </div>

              <div className="relative flex min-h-64 flex-col p-5">
                <div className="flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-md border border-teal-300/30 bg-teal-300/10 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">{project.title.charAt(0)}</div>
                  <h3 className="[font-family:var(--font-display)] text-4xl font-normal leading-none text-white">{project.title}</h3>
                </div>
                <p className="mt-4 min-h-24 text-base leading-7 text-slate-300"><strong className="text-slate-100">{project.role}</strong> - {project.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.split(' / ').map((item) => (
                    <span className="rounded-md border border-teal-300/20 bg-teal-300/10 px-2 py-1 [font-family:var(--font-display)] text-xl leading-none text-teal-300" key={item}>{item}</span>
                  ))}
                </div>
                <span className="absolute -bottom-3 -right-3 grid size-16 place-items-center rounded-full bg-teal-300 text-4xl text-black shadow-xl shadow-teal-300/30 transition group-hover:scale-110">›</span>
              </div>
            </m.button>
          ))}
          </div>
          <div className="mx-auto mt-3 h-2 w-[min(320px,70%)] overflow-hidden rounded-full bg-white/10">
            <m.div className="h-full origin-left rounded-full bg-teal-300 shadow-[0_0_18px_rgba(94,234,212,0.75)]" animate={{ scaleX: projectScrollProgress || 0.08 }} transition={{ duration: 0.18, ease: 'easeOut' }} />
          </div>
        </div>
      </section>

      <m.section id="contact" className="relative z-10 mx-auto grid min-h-[70svh] w-[min(1100px,calc(100%-32px))] gap-8 py-24 text-center md:grid-cols-[0.9fr_1.1fr] md:items-center md:text-left" initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }} whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Contact</p>
          <h2 className="mx-auto max-w-4xl [font-family:var(--font-display)] text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.8] text-white">GOT AN IDEA? TELL ME FIRST</h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 md:mx-0">Open to building modern websites and web applications with clean design, smooth interaction, and functional systems.</p>
        </div>
        <m.form className="rounded-lg border border-white/10 bg-zinc-950/75 p-5 text-left shadow-2xl shadow-black/25 backdrop-blur-md" onSubmit={handleContactSubmit} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Name</span>
              <input className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-black/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300/70" type="text" value={contactForm.name} onChange={(event) => handleContactChange('name', event.target.value)} placeholder="Your name" />
            </label>
            <label className="block">
              <span className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Email</span>
              <input className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-black/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300/70" type="email" value={contactForm.email} onChange={(event) => handleContactChange('email', event.target.value)} placeholder="you@email.com" />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Message</span>
            <textarea className="mt-2 min-h-36 w-full resize-none rounded-lg border border-white/10 bg-black/45 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300/70" value={contactForm.message} onChange={(event) => handleContactChange('message', event.target.value)} placeholder="Tell me about your project..." />
          </label>
          <m.button className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-teal-300/60 bg-teal-300 px-6 [font-family:var(--font-display)] text-2xl text-black shadow-2xl shadow-teal-300/20 sm:w-auto" type="submit" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Send Message</m.button>
          <p className="mt-4 text-xs leading-5 text-slate-500">This opens your email app with the message already filled in.</p>
        </m.form>
      </m.section>

      <AnimatePresence>
        {selectedProject && (
          <m.div className="fixed inset-0 z-40 grid place-items-center bg-black/75 px-4 backdrop-blur-md" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <m.div className="relative max-h-[88svh] w-[min(620px,100%)] overflow-y-auto rounded-lg border border-teal-300/25 bg-zinc-950/95 p-5 shadow-2xl shadow-teal-300/15 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" initial={{ opacity: 0, y: 36, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }} transition={{ duration: 0.25 }} onClick={(event) => event.stopPropagation()}>
              <button className="absolute right-4 top-4 rounded-lg border border-white/10 px-3 py-1 [font-family:var(--font-display)] text-xl text-slate-300 transition hover:border-teal-300/40 hover:text-teal-300" type="button" onClick={() => setSelectedProject(null)}>Close</button>
              <p className="mb-3 pr-20 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">{selectedProject.type}</p>
              <h3 className="[font-family:var(--font-display)] text-[clamp(3.5rem,9vw,6rem)] font-normal leading-[0.82] text-white">{selectedProject.title}</h3>
              {selectedProject.gallery.length > 0 ? (
                <div className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-white p-2 shadow-2xl shadow-teal-300/10">
                  <img className="max-h-[52svh] w-full rounded-md object-contain" src={selectedProject.gallery[0]} alt={`${selectedProject.title} project showcase`} />
                </div>
              ) : (
                <div className="mt-5 grid h-44 place-items-center overflow-hidden rounded-lg border border-white/10 bg-zinc-900 sm:h-52" style={{ background: selectedProject.image }}>
                  <p className="[font-family:var(--font-display)] text-4xl leading-none text-white/80 sm:text-5xl">{selectedProject.title}</p>
                </div>
              )}
              <p className="mt-6 text-base leading-8 text-slate-300">{selectedProject.detail}</p>
              <div className="mt-6">
                {selectedProject.url ? (
                  <m.a className="inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-300/60 bg-teal-300 px-5 [font-family:var(--font-display)] text-2xl leading-none text-black no-underline shadow-xl shadow-teal-300/15" href={selectedProject.url} target="_blank" rel="noreferrer" whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Visit Website</m.a>
                ) : (
                  <button className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] px-5 [font-family:var(--font-display)] text-2xl leading-none text-slate-500" type="button" disabled>Not Live Yet</button>
                )}
              </div>
              <div className="mt-8 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Role</p>
                  <p className="mt-2 text-sm text-slate-400">{selectedProject.role}</p>
                </div>
                <div>
                  <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Stack</p>
                  <p className="mt-2 text-sm text-slate-400">{selectedProject.stack}</p>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </main>
    </LazyMotion>
  )
}

export default App
