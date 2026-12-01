import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export const slideEase = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: slideEase }}
    >
      {children}
    </motion.div>
  )
}

export function SlideHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <h1 id="slide-title" className="slide-title">{children}</h1>
    </Reveal>
  )
}
