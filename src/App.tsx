import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m, useScroll, useTransform } from 'framer-motion'

const PixelSnow = lazy(() => import('./components/PixelSnow'))
const ProfileCard = lazy(() => import('./components/ProfileCard'))
const TechLogoLoop = lazy(() => import('./components/TechLogoLoop'))

const strengths = [
  { value: '6+', label: 'Project web', desc: 'Dari landing page, dashboard, edukasi interaktif, sampai auth.' },
  { value: 'UI', label: 'Detail interface', desc: 'Bukan cuma jalan, tapi enak dilihat dan dipakai.' },
  { value: 'API', label: 'Backend ready', desc: 'Auth, database, CRUD, dan flow data saya rapihin.' },
]

const services = [
  { title: 'Fullstack Web App', desc: 'Saya bisa bantu bikin aplikasi web dari tampilan awal, login, dashboard, sampai database.' },
  { title: 'Landing Page Premium', desc: 'Cocok buat produk, portfolio, brand, atau project yang butuh first impression kuat.' },
  { title: 'UI Polish & Animation', desc: 'Micro interaction, scroll animation, glass effect, dark theme, dan detail kecil biar web terasa hidup.' },
]

const projects = [
  { title: 'KosJemberan', type: 'Fullstack Nextjs App', desc: 'Platform pencarian kos area Jember dengan list kos, filter, detail kos, dan informasi fasilitas.', detail: 'KosJemberan adalah platform pencarian kos berbasis web yang dibangun menggunakan Next.js untuk membantu pengguna menemukan kos di area Jember berdasarkan lokasi, harga, dan fasilitas. Platform ini juga membantu pemilik kos mempromosikan properti secara digital serta berpotensi menghasilkan pendapatan melalui listing premium dan layanan promosi online.', stack: 'Nextjs / TypeScript / Supabase', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(94,234,212,0.32),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)', cover: '/projects/kosjemberan-cover.jpg', gallery: ['/projects/kosjemberan-showcase.jpg'] },
  { title: 'SnackFlow', type: 'Fullstack Nextjs App', desc: 'Website penjualan snack dengan katalog, keranjang, checkout, dan dashboard admin.', detail: 'SnackFlow dibuat sebagai aplikasi fullstack Nextjs untuk mengelola alur toko snack dari sisi customer sampai admin. Fokusnya ada di tampilan katalog yang jelas, proses order yang gampang, dan dashboard admin untuk update produk serta pesanan.', stack: 'Laravel / Blade / MySQL', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(94,234,212,0.32),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)', cover: '/projects/snackflow-cover.jpg', gallery: ['/projects/snackflow-cover.jpg'] },
  { title: 'TokoFlora', type: 'Fullstack Nextjs App', desc: 'Sistem manajemen toko sembako untuk stok barang, transaksi, dan laporan toko.', detail: 'TokoFlora adalah aplikasi fullstack Nextjs untuk membantu pemilik toko mencatat produk, mengelola stok, melihat transaksi, dan membaca laporan sederhana. Project ini cocok ditonjolkan sebagai sistem operasional yang praktis dan dekat dengan kebutuhan bisnis harian.', stack: 'Laravel / Blade / MySQL', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(52,211,153,0.3),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)', cover: '/projects/tokoflora-cover.jpg', gallery: ['/projects/tokoflora-cover.jpg'] },
  { title: 'Monage', type: 'Fullstack Laravel App', desc: 'Aplikasi manajemen keuangan untuk mencatat pemasukan, pengeluaran, dan ringkasan saldo.', detail: 'Monage adalah aplikasi fullstack Laravel untuk membantu pengguna mencatat pemasukan, memantau pengeluaran, dan mengelola saldo harian. Project ini berfokus pada alur pencatatan transaksi yang sederhana, halaman autentikasi, dashboard ringkasan, serta tampilan transaksi agar kondisi keuangan lebih mudah dibaca.', stack: 'Laravel / Blade / MySQL', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(59,130,246,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1e3a8a,#020617)', cover: '/projects/monage-cover.jpg', gallery: ['/projects/monage-cover.jpg'] },
  { title: 'Hitungin', type: 'Fullstack Fintech App', desc: 'Aplikasi fintech personal untuk mengatur budget sampai tanggal gajian berikutnya.', detail: 'Hitungin adalah aplikasi fintech personal untuk membantu pengguna mengatur uang sampai tanggal gajian berikutnya. Fitur utamanya meliputi login/register email, login Google, lupa password, setup budget bertahap, dashboard ringkasan keuangan, edit budget, target tabungan, pengeluaran tetap, tracker transaksi harian, kategori transaksi, analysis page untuk skor keuangan, alokasi pengeluaran, saran sederhana, edit profile, dan logout. Project ini dibangun dengan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Supabase Auth, Supabase Database/PostgreSQL, OAuth Google, dan password reset via SMTP.', stack: 'Next.js / TypeScript / Supabase', role: 'Fullstack Developer', image: 'linear-gradient(135deg,rgba(59,130,246,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1d4ed8,#020617)', cover: '/projects/hitungin-cover.jpg', gallery: ['/projects/hitungin-cover.jpg'] },
  { title: 'TALUNA', type: 'Interactive Education Website', desc: 'Website edukasi interaktif tentang tambang emas dan kelestarian lingkungan pesisir Banyuwangi.', detail: 'TALUNA adalah website edukasi interaktif berbasis React + Vite yang membahas hubungan antara aktivitas pertambangan emas dan kelestarian lingkungan pesisir Banyuwangi. Website ini dirancang sebagai media pembelajaran digital dengan visual modern, animasi interaktif, video background, marker informatif, modul materi, popup detail, serta akses menuju game quiz edukasi.', stack: 'React / Vite / Tailwind CSS', role: 'Frontend Developer', image: 'linear-gradient(135deg,rgba(251,191,36,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#0f766e,#082f49)', cover: '/projects/taluna-cover.jpg', gallery: ['/projects/taluna-cover.jpg'] },
]
function App() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
  const [projectScrollProgress, setProjectScrollProgress] = useState(0)
  const [loadEffects, setLoadEffects] = useState(false)
  const projectScrollerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll()
  const heroTextY = useTransform(scrollYProgress, [0, 0.28], [0, -90])
  const heroPhotoY = useTransform(scrollYProgress, [0, 0.28], [0, -110])
  const heroPhotoOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.18])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.28])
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
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#work">Work</a>
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#about">About</a>
          <a className="[font-family:var(--font-display)] text-2xl text-slate-100 no-underline transition-colors hover:text-teal-300" href="#contact">Contact</a>
        </div>
      </m.nav>

      <section className="relative z-10 mx-auto grid min-h-svh w-[min(1120px,calc(100%-32px))] items-center gap-10 px-0 pb-12 pt-32 text-center md:grid-cols-[1.15fr_0.85fr] md:text-left">
        <m.div style={{ y: heroTextY, opacity: heroOpacity }} initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }}>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300 md:text-5xl">Fullstack Developer</p>
          <h1 className="mx-auto max-w-5xl [font-family:var(--font-display)] text-[clamp(5rem,14vw,11.5rem)] font-normal leading-[0.78] text-white drop-shadow-[0_0_42px_rgba(94,234,212,0.22)] md:mx-0">CODING WITH LOVE</h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 md:mx-0 md:text-lg">Saya Reihan. Saya bikin web yang bukan cuma kelihatan keren di screenshot, tapi juga punya flow jelas, backend rapi, dan siap dipakai buat kebutuhan nyata.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <m.a className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal-300 px-5 [font-family:var(--font-display)] text-2xl leading-none text-black no-underline shadow-2xl shadow-teal-300/20" href="#work" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Lihat Project</m.a>
            <m.a className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-5 [font-family:var(--font-display)] text-2xl leading-none text-white no-underline backdrop-blur-md" href="#contact" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Ajak Kerja</m.a>
          </div>
        </m.div>

        <m.div className="relative mx-auto aspect-4/5 w-[min(360px,82vw)] rounded-lg  bg-zinc-950/45 p-3 shadow-2xl shadow-teal-300/10 backdrop-blur-xl" style={{ y: heroPhotoY, opacity: heroPhotoOpacity }} initial={{ opacity: 0, scale: 0.92, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, delay: 0.25 }}>
          {loadEffects ? (
            <Suspense fallback={<div className="grid h-full place-items-center overflow-hidden rounded-lg border border-teal-300/20 bg-zinc-950"><img className="h-full w-full object-cover" src="/Foto.jpeg" alt="Reihan Arka Permana" /></div>}>
            <ProfileCard name="Reihan Arka Permana" title='' handle="javicodes" status="Online" contactText="Contact Me" avatarUrl="/Foto.jpeg" miniAvatarUrl="/Foto.jpeg" showUserInfo={false} enableTilt={true} enableMobileTilt={false} onContactClick={() => console.log('Contact clicked')} behindGlowColor="rgba(94, 234, 212, 0.67)" behindGlowSize="55%" iconUrl="/assets/demo/iconpattern.png" behindGlowEnabled innerGradient="linear-gradient(145deg,rgba(94,234,212,0.32) 0%,rgba(20,184,166,0.18) 48%,rgba(255,255,255,0.06) 100%)"/>
            </Suspense>
          ) : (
            <div className="grid h-full place-items-center overflow-hidden rounded-lg border border-teal-300/20 bg-zinc-950"><img className="h-full w-full object-cover" src="/Foto.jpeg" alt="Reihan Arka Permana" /></div>
          )}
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
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">WEB YANG PUNYA RASA, BUKAN CUMA HALAMAN</h2>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
            <p className="text-base leading-8 text-slate-300 md:text-lg">Saya suka ngebangun web dari dua sisi: tampilan yang niat dan sistem yang beneran jalan. Mulai dari auth, database, dashboard, sampai animasi kecil yang bikin user merasa websitenya hidup.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-teal-300/20 bg-teal-300/10 p-4">
              <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Yang saya kejar</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Clean UI, flow gampang, loading ringan, dan detail yang nggak asal tempel.</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-zinc-950/70 p-4">
              <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Cara kerja</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Ngerti masalahnya dulu, bikin struktur, baru polish sampai enak dipakai.</p>
            </div>
          </div>
        </div>
      </m.section>

      <section className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-20">
        <m.div className="mb-8 max-w-2xl" initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">What I Do</p>
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white">I CAN HELP WITH</h2>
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
          <p className="max-w-md text-sm leading-7 text-slate-400 md:text-base">Ini bukan cuma daftar tugas kuliah. Tiap project saya pakai buat latihan bikin produk yang punya masalah jelas, tampilan niat, dan sistem yang bisa dipakai.</p>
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
                <div className="absolute right-0 top-0 rounded-bl-lg border-b border-l border-white/10 bg-teal-300 px-4 py-3 [font-family:var(--font-display)] text-2xl leading-none text-black">Personal Project</div>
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

      <m.section id="contact" className="relative z-10 mx-auto grid min-h-[70svh] w-[min(1100px,calc(100%-32px))] place-items-center py-24 text-center" initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }} whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} viewport={{ once: false, amount: 0.35 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Contact</p>
          <h2 className="mx-auto max-w-4xl [font-family:var(--font-display)] text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.8] text-white">PUNYA IDE? GAS KITA BIKIN JADI WEB</h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300">Kalau butuh website portfolio, landing page, dashboard, atau aplikasi fullstack kecil-menengah, saya bisa bantu dari bentuk ide sampai jadi tampilan yang siap dipamerin.</p>
          <m.a className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg border border-teal-300/60 bg-teal-300 px-6 [font-family:var(--font-display)] text-2xl text-black no-underline shadow-2xl shadow-teal-300/20" href="mailto:hello@example.com" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Email Me</m.a>
        </div>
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
