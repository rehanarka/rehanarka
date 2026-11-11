import { Fragment } from 'react'
import { m, useReducedMotion } from 'framer-motion'

type RevealTextProps = {
  text: string
  className?: string
  delay?: number
}

export default function RevealText({ text, className, delay = 0 }: RevealTextProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  if (reduce) {
    return <span className={className}>{text}</span>
  }

  return (
    <m.span className={className} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={{ hidden: {}, visible: { transition: { delayChildren: delay, staggerChildren: 0.05 } } }}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <m.span className="inline-block" variants={{ hidden: { y: '110%' }, visible: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}>
              {word}
            </m.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </m.span>
  )
}
