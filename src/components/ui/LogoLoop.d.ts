import type { CSSProperties, ReactNode } from 'react'

type LogoLoopItem = {
  node?: ReactNode
  src?: string
  alt?: string
  title?: string
  href?: string
}

type LogoLoopProps = {
  logos: LogoLoopItem[]
  speed?: number
  direction?: 'left' | 'right' | 'up' | 'down'
  width?: number | string
  logoHeight?: number
  gap?: number
  pauseOnHover?: boolean
  hoverSpeed?: number
  fadeOut?: boolean
  fadeOutColor?: string
  scaleOnHover?: boolean
  renderItem?: (item: LogoLoopItem, key: string) => ReactNode
  ariaLabel?: string
  className?: string
  style?: CSSProperties
}

export default function LogoLoop(props: LogoLoopProps): JSX.Element
export function LogoLoop(props: LogoLoopProps): JSX.Element
