export const contactEmail = 'rehanarka35@gmail.com'

export const cvUrl = '/cvArka.pdf'

export type SocialIcon = 'github' | 'linkedin' | 'whatsapp' | 'email'

export const socials: { label: string; icon: SocialIcon; href: string }[] = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/rehanarka' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/rehanarka' },
  { label: 'Email', icon: 'email', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}` },
]

export const strengths = [
  { value: '11', label: 'Projects shipped', desc: 'Boarding-house search, attendance tracking, a job portal, store tools, and an NFC review card. Most of them built solo, from scratch.' },
  { value: 'UI', label: 'Frontend', desc: "I care about spacing, hierarchy, and screens you don't have to think about. If an element isn't useful, it goes." },
  { value: 'API', label: 'Backend', desc: 'Auth, CRUD, databases, and how data moves between them. The part users never see but always feel.' },
]

export const services = [
  { title: 'Fullstack Web Apps', desc: 'Full applications end to end: a React or Next.js frontend, a backend that fits the job, plus the database and auth in between.' },
  { title: 'Frontend & UI', desc: 'Turning a design into a responsive interface. Animation where it helps, left out where it just gets in the way.' },
  { title: 'Debugging & Upgrades', desc: "Picking up a codebase I didn't write, adding features, and fixing the API calls that were never quite right." },
]

export type Project = {
  title: string
  period: string
  type: string
  team: string
  desc: string
  detail: string
  stack: string
  role: string
  image: string
  cover: string
  gallery: string[]
  url: string
}

export type Experience = {
  role: string
  org: string
  place: string
  period: string
  current?: boolean
  summary: string
  highlights: string[]
  stack: string
}

export const experiences: Experience[] = [
  {
    role: 'Fullstack Developer Intern',
    org: 'PT. Hanss Business Indonesia (SchoolTech Indonesia)',
    place: 'Magang Bersertifikat',
    period: 'Aug 2026 – Nov 2026',
    summary:
      'Built modules inside the school ERP product (School Information Management) with a Vue frontend and a Golang backend, then moved on to the DevOps side of the same project.',
    highlights: [
      'Shipped the extracurricular module end to end: membership, assessment CRUD with role-based access, reports across four tabs, and PDF/Excel export using gofpdf and excelize.',
      'Integrated extracurricular scores into the LMS report card, so grades sync without manual re-entry.',
      'Built alumni management including bulk update and Figma-matched UI, then added a scheduled Python scraper for alumni job listings after designing its ERD and column mapping.',
      'Wrote the CI/CD pipeline for development → staging → production with approval gates, and made merge to staging require a reviewer instead of a direct push.',
      'Audited the codebase and produced the audit document, plus fixed the bugs QA kept finding: null scores, wrong logo paths, and empty scraped job details.',
    ],
    stack: 'Vue / Golang / SQL Server / Python / CI-CD',
  },
  {
    role: 'Product Developer',
    org: 'Reviu',
    place: 'Client Project',
    period: 'Sep 2026 – Oct 2026',
    summary:
      'An NFC and QR review card for small businesses: tap or scan, and the customer lands straight on the shop Google review page.',
    highlights: [
      'Designed the product so the destination lives in a dashboard instead of being printed on the card, which means the physical card keeps working after the link changes.',
      'Shipped the web dashboard, built the card setup flow, and handled the printing and delivery handoff.',
      'The product is sold and in use by several UMKM.',
    ],
    stack: 'NFC / QR / Next.js',
  },
  {
    role: 'Fullstack Web Developer',
    org: 'Independent Projects',
    place: 'Self-directed',
    period: 'Feb 2026 – Nov 2026',
    summary:
      'Nine applications built from an empty folder, mostly solo, to solve problems I ran into myself or that small businesses around me had.',
    highlights: [
      'KosJemberan: boarding-house search platform now used by people looking for a kos in Jember.',
      'VISO: attendance platform with face recognition and GPS verification, with the recognition running in a separate Python service.',
      'PejuangLoker: job portal monorepo on Next.js, NestJS, PostgreSQL and Prisma, with a BullMQ worker and an admin moderation flow.',
    ],
    stack: 'Next.js / TypeScript / Supabase / Laravel / PostgreSQL',
  },
]

export const projects: Project[] = [
  {
    title: 'PejuangLoker',
    period: 'Nov 2026',
    type: 'Fullstack Job Portal',
    team: 'Personal Project',
    desc: 'A job portal for Indonesia that treats listing quality as the product, not just the number of jobs.',
    detail: 'PejuangLoker is a monorepo job portal: Next.js on the frontend, a NestJS REST API, PostgreSQL with Prisma, and a separate BullMQ worker. The product focus is information quality. Every listing keeps its original source, publication date, and last-checked time, duplicates are reviewed manually with a similarity score, and scraped jobs only go public after an admin approves them. Candidates get URL-synced search filters, saved jobs, and a private application tracker, while admins get moderation, CSV import with per-row validation, duplicate review, and an audit log.',
    stack: 'Next.js / NestJS / PostgreSQL',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(37,99,235,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#0b1f4d,#020617)',
    cover: '/projects/pejuang-loker-cover.jpg',
    gallery: ['/projects/pejuang-loker-jobs.jpg', '/projects/pejuang-loker-detail.jpg', '/projects/pejuang-loker-admin.jpg'],
    url: 'https://pejuangloker-web.vercel.app',
  },
  {
    title: 'Jadwalin',
    period: 'Nov 2026 – Des 2026',
    type: 'AI Schedule Planner',
    team: 'Personal Project',
    desc: 'A weekly schedule manager where fixed blocks stay put and flexible ones get rearranged around them, with or without AI.',
    detail: 'Jadwalin is a paper-planner style weekly grid, 24 hours across seven days, built around one rule: fixed blocks stay where you put them unless you allow a move. Flexible blocks carry a priority and a time window, so the planner can shift them into the gaps without touching your commitments. Two schedules that collide get resolved by moving whichever block disturbs the least, and when everything is locked the app says so instead of silently breaking something. The interesting part is that the AI is optional. A local planner does the same conflict resolution and has to work on its own, because a scheduler that stops when an API key runs out is not a scheduler. Natural-language instructions are parsed locally for the simple cases and only fall back to the model for the rest, with every suggestion shown as a preview before it is applied. Night shifts crossing midnight are split into two segments, including the Sunday-night case that lands on Monday. Data is stored in Postgres with Row Level Security per user, and the app drops to localStorage when no credentials are configured.',
    stack: 'Next.js / TypeScript / Supabase',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(124,58,237,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#2e1065,#020617)',
    cover: '/projects/jadwalin-schedule.png',
    gallery: ['/projects/jadwalin-schedule.png', '/projects/jadwalin-dashboard.png', '/projects/jadwalin-login.png'],
    url: 'https://jadwalin.rehanarka.my.id',
  },
  {
    title: 'VISO',
    period: 'Jun 2026 – Nov 2026',
    type: 'Smart Attendance Platform',
    team: 'Personal Project',
    desc: 'An attendance app with role-based dashboards, face recognition, and GPS verification.',
    detail: 'VISO handles attendance for companies from both the admin and employee side. Admins set up workspaces, departments, and shifts; employees clock in with a camera and a GPS check that confirms they are actually on site. Face registration runs a quality check before it saves, and the recognition itself lives in a separate Python service using InsightFace and OpenCV. The web app is Next.js and TypeScript on Supabase, with Auth, RLS policies, and RPC helpers doing the heavy lifting in the database.',
    stack: 'Next.js / Supabase / FastAPI',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(52,211,153,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#022c22,#020617)',
    cover: '/projects/viso-cover.png',
    gallery: ['/projects/viso-cover.png'],
    url: 'https://viso-chi.vercel.app/',
  },
  {
    title: 'Reviu',
    period: 'Sep 2026 – Oct 2026',
    type: 'NFC + QR Product',
    team: 'Client Project',
    desc: 'An NFC and QR card that sends customers straight to a business Google review page.',
    detail: 'Reviu is a physical card with a QR code and an NFC tag. A customer taps or scans it and lands directly on the shop Google review page, with no app and nothing to type. The destination lives in a dashboard, not on the card, so the printed code keeps working even when the link changes. The product is sold and already used by several UMKM.',
    stack: 'NFC / QR / Web App',
    role: 'Product Developer',
    image: 'linear-gradient(135deg,rgba(47,95,232,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#16255a,#020617)',
    cover: '/projects/reviu-site.png',
    gallery: ['/projects/reviu-site.png', '/projects/reviu-card.jpg'],
    url: 'https://reviu-pink.vercel.app',
  },
  {
    title: 'ERP SchoolTechIndonesia',
    period: 'Aug 2026 – Nov 2026',
    type: 'School Management System',
    team: 'Team Project',
    desc: 'A school management system. I built the extracurricular module with a team.',
    detail: 'SchoolTechIndonesia is a school management platform for academic and administrative work. I worked on the extracurricular side: categories, members, schedules, attendance, and scoring. The backend was Golang with a clean architecture split into handlers, services, repositories, and routes, and role-based access for admins, teachers, coaches, and students. I also handled frontend API integration and the unglamorous debugging that comes with it: response shapes, dropdown data, permissions, and menu visibility.',
    stack: 'Vue / Golang / REST API',
    role: 'Backend Developer',
    image: 'linear-gradient(135deg,rgba(96,165,250,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1e3a8a,#020617)',
    cover: '/projects/schooltech-cover.png',
    gallery: ['/projects/schooltech.png'],
    url: '',
  },
  {
    title: 'KosJemberan',
    period: 'Apr 2026 – Jun 2026',
    type: 'Fullstack Next.js App',
    team: 'Personal Project',
    desc: 'A boarding house (kos) search platform for Jember, with filters, photos, pricing, and facility details.',
    detail: 'KosJemberan started because finding a kos in Jember is genuinely annoying. You message ten landlords and still know nothing. So the site pulls listings, filters, photo galleries, pricing, facilities, and nearby campus info into one place, so you can decide if a place is worth a visit before you ask anyone.',
    stack: 'Next.js / TypeScript / Supabase',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(94,234,212,0.32),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)',
    cover: '/projects/kosjemberan-cover.jpg',
    gallery: ['/projects/kosjemberan-showcase.jpg'],
    url: 'https://kosjemberan.com',
  },
  {
    title: 'Knitby',
    period: 'May 2026 – Jun 2026',
    type: 'Frontend Catalog Website',
    team: 'Personal Project',
    desc: 'A brand and catalog site for a crochet business, with a straight line to WhatsApp.',
    detail: 'Knitby is a React frontend for a crochet brand, not a full store yet. It introduces the brand, shows the catalog, highlights custom orders, and gives visitors one obvious way to get in touch: WhatsApp.',
    stack: 'React / Vite / Tailwind CSS',
    role: 'Frontend Developer',
    image: 'linear-gradient(135deg,rgba(244,114,182,0.3),rgba(15,23,42,0.95)),linear-gradient(45deg,#831843,#3b0764)',
    cover: '/projects/knitby-cover.png',
    gallery: ['/projects/knitby-cover.png'],
    url: 'https://knitby.vercel.app',
  },
  {
    title: 'Hitungin',
    period: 'May 2026',
    type: 'Fullstack Next.js App',
    team: 'Personal Project',
    desc: 'A budgeting app that helps your money last until the next payday.',
    detail: 'Hitungin exists because money tends to vanish quietly. You set a budget, add fixed expenses, pick a saving target, and log daily spending. The app turns that into a daily limit, and an analysis page shows where the money actually went.',
    stack: 'Next.js / TypeScript / Supabase',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(59,130,246,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1d4ed8,#020617)',
    cover: '/projects/hitungin-cover.jpg',
    gallery: ['/projects/hitungin-cover.jpg'],
    url: 'https://hitungin-eight.vercel.app/',
  },
  {
    title: 'SnackFlow',
    period: 'Apr 2026 – Jun 2026',
    type: 'Fullstack Laravel App',
    team: 'Personal Project',
    desc: 'A snack store site with a product catalog, cart, checkout, and admin dashboard.',
    detail: 'SnackFlow came from helping a small store handle orders without drowning in chat messages. Customers browse products, add to cart, and check out; admins manage products and orders from a dashboard instead of digging through raw data.',
    stack: 'Laravel / Blade / MySQL',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(94,234,212,0.32),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)',
    cover: '/projects/snackflow-cover.jpg',
    gallery: ['/projects/snackflow-cover.jpg'],
    url: '',
  },
  {
    title: 'TALUNA',
    period: 'May 2026',
    type: 'Interactive Education Website',
    team: 'Personal Project',
    desc: 'An interactive site about gold mining and the Banyuwangi coast, made for learning.',
    detail: 'TALUNA is an educational site built with React and Vite. It links gold mining to the coastal environment in Banyuwangi through a video background, information markers, learning modules, and pop-ups, with a quiz at the end to check what stuck.',
    stack: 'React / Vite / Tailwind CSS',
    role: 'Frontend Developer',
    image: 'linear-gradient(135deg,rgba(251,191,36,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#0f766e,#082f49)',
    cover: '/projects/taluna-cover.jpg',
    gallery: ['/projects/taluna-cover.jpg'],
    url: 'https://taluna.vercel.app',
  },
  {
    title: 'TokoFlora',
    period: 'Apr 2026 – May 2026',
    type: 'Fullstack Laravel App',
    team: 'Personal Project',
    desc: 'A store management app for stock, transactions, and simple reports.',
    detail: 'TokoFlora is for shop owners still keeping stock on paper. It tracks stock and transactions, then turns them into reports the owner can actually read without decoding a spreadsheet.',
    stack: 'Laravel / Blade / MySQL',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(52,211,153,0.3),rgba(15,23,42,0.95)),linear-gradient(45deg,#064e3b,#111827)',
    cover: '/projects/tokoflora-cover.jpg',
    gallery: ['/projects/tokoflora-cover.jpg'],
    url: '',
  },
  {
    title: 'Monage',
    period: 'Feb 2026 – May 2026',
    type: 'Fullstack Laravel App',
    team: 'Personal Project',
    desc: 'A daily finance tracker for income, expenses, and balance.',
    detail: 'Monage tracks money in and out. The flow is deliberately short: add a transaction, check the summary, see where you stand. No screen you have to study before it makes sense.',
    stack: 'Laravel / Blade / MySQL',
    role: 'Fullstack Developer',
    image: 'linear-gradient(135deg,rgba(59,130,246,0.34),rgba(15,23,42,0.95)),linear-gradient(45deg,#1e3a8a,#020617)',
    cover: '/projects/monage-cover.jpg',
    gallery: ['/projects/monage-cover.jpg'],
    url: '',
  },
]

export function projectImages(project: Project): string[] {
  return Array.from(new Set([project.cover, ...project.gallery].filter(Boolean)))
}

const monthIndex: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
}

function toMonthValue(period: string): number {
  const end = period.split('–').pop()?.trim() ?? period
  const [month, year] = end.split(' ')
  return Number(year) * 12 + (monthIndex[month] ?? 0)
}

// Urutan kartu ditentukan oleh urutan array `projects` di atas — yaitu urutan
// kurasi (dampak & kedalaman teknis), bukan tanggal. Tanggal hanya dipakai
// sebagai tie-breaker supaya proyek tanpa urutan eksplisit tetap stabil.
export const sortedProjects: Project[] = [...projects].sort(
  (a, b) =>
    projects.indexOf(a) - projects.indexOf(b) ||
    toMonthValue(b.period) - toMonthValue(a.period),
)
