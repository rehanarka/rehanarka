import { SiLaravel, SiMysql, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si'
import LogoLoop from './LogoLoop'

const techLogos = [
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiLaravel />, title: 'Laravel', href: 'https://laravel.com' },
  { node: <SiMysql />, title: 'MySQL', href: 'https://www.mysql.com' },
]

export default function TechLogoLoop() {
  return <LogoLoop logos={techLogos} speed={80} direction="left" logoHeight={52} gap={58} hoverSpeed={0} scaleOnHover fadeOut fadeOutColor="#000000" ariaLabel="Technology stack" />
}
