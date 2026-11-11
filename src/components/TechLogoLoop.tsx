import { SiLaravel, SiMysql, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si'
import LogoLoop from './ui/LogoLoop'

const techLogos = [
  { node: <SiReact style={{ color: '#61DAFB' }} />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs style={{ color: '#FFFFFF' }} />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiTypescript style={{ color: '#3178C6' }} />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiTailwindcss style={{ color: '#38BDF8' }} />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiLaravel style={{ color: '#FF2D20' }} />, title: 'Laravel', href: 'https://laravel.com' },
  { node: <SiMysql style={{ color: '#4479A1' }} />, title: 'MySQL', href: 'https://www.mysql.com' },
]

export default function TechLogoLoop() {
  return <LogoLoop logos={techLogos} speed={80} direction="left" logoHeight={52} gap={58} hoverSpeed={0} scaleOnHover fadeOut fadeOutColor="#000000" ariaLabel="Technology stack" />
}
