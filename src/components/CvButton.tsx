import { m } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'
import { cvUrl } from '../data/portfolio'

export default function CvButton() {
  if (!cvUrl) return null

  return (
    <m.a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-teal-300/40 bg-teal-300/10 px-5 [font-family:var(--font-display)] text-2xl leading-none text-teal-300 no-underline" href={cvUrl} download whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>
      <FiDownload className="size-5" />
      Download CV
    </m.a>
  )
}
