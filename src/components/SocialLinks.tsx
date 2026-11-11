import type { IconType } from 'react-icons'
import { FaLinkedinIn } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import { SiGithub, SiWhatsapp } from 'react-icons/si'
import { socials, type SocialIcon } from '../data/portfolio'

const icons: Record<SocialIcon, IconType> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  whatsapp: SiWhatsapp,
  email: FiMail,
}

export default function SocialLinks({ className = '' }: { className?: string }) {
  const items = socials.filter((social) => social.href)

  if (items.length === 0) return null

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`.trim()}>
      {items.map((social) => {
        const Icon = icons[social.icon]
        const isExternal = !social.href.startsWith('mailto:')
        return (
          <a key={social.label} href={social.href} aria-label={social.label} {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})} className="grid size-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-300">
            <Icon className="size-5" />
          </a>
        )
      })}
    </div>
  )
}
