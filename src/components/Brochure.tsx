import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { Reveal, SlideHeading, slideEase } from './Slide'

export const imagePath = (name: string) => import.meta.env.BASE_URL + 'images/' + name + '.webp'

const iconPaths = {
  plane: 'M25 20V7c0-4 6-4 6 0v13l17 10v5l-17-5v10l6 5v4l-9-3-9 3v-4l6-5V30L8 35v-5z',
  route: 'M8 44h9c8 0 11-6 13-13l2-8c2-8 7-12 16-12M42 5l6 6-6 6M11 38v12',
  fuel: 'M28 6c7 12 15 19 15 30a15 15 0 0 1-30 0c0-11 8-18 15-30ZM20 36a8 8 0 0 0 7 8',
  carbon: 'M17 23l11-7 11 7v13l-11 7-11-7Zm11-7V9m11 14 7-4m-29 4-7-4m18 24v6',
  noise: 'M8 42h40M12 37l16-12 16 12M21 42v-5h14v5m-14-19a10 10 0 0 1 14 0m-20-7a18 18 0 0 1 26 0m-32-6a26 26 0 0 1 38 0',
  grid: 'M8 8h27v32H8zM17 8v32m9-32v32M8 19h27M8 29h27m1 20h13v-7a6.5 6.5 0 0 0-13 0Zm11-21a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z',
  calendar: 'M8 13h40v36H8zm0 11h40M18 7v12M38 7v12M16 32h3m8 0h3m8 0h3m-25 8h3m8 0h3m8 0h3',
  report: 'M14 6h19l9 9v35H14Zm19 0v9h9M21 23h14m-14 7h14m-14 7h8',
  target: 'M47 27a19 19 0 1 1-19-19m11 20a11 11 0 1 1-11-11m0 12L48 9m-8 0h8v8',
  question: 'M9 12h38v26H29l-10 8v-8H9zm15 9c0-6 10-6 10 0 0 4-5 4-5 8m0 4h.1',
  sun: 'M28 17a11 11 0 1 0 0 22 11 11 0 0 0 0-22ZM28 5v6m0 34v6M5 28h6m34 0h6M12 12l4 4m24 24 4 4m0-32-4 4M16 40l-4 4',
  moon: 'M36 9a19 19 0 1 0 12 25A17 17 0 0 1 36 9Z',
  scale: 'M10 44V12m0 32h38M12 39l13-12 8 4 13-16m-7 0h7v7',
} as const

export type AviationIconName = keyof typeof iconPaths

export function AviationIcon({ name, className }: { name: AviationIconName; className?: string }) {
  return (
    <svg className={className ?? 'aviation-icon'} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d={iconPaths[name]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg className="editorial-arrow" viewBox="0 0 48 28" fill="none" aria-hidden="true">
      <path
        d={external ? 'M14 23 36 5M23 5h13v13' : 'M2 14h43m-10-9 10 9-10 9'}
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

export function SlideLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="slide-link" href={href} target="_blank" rel="noreferrer">{children}<Arrow external /></a>
}

export function StatStrip({ stats }: { stats: readonly { value: ReactNode; label: ReactNode }[] }) {
  return (
    <dl className="stat-strip">
      {stats.map(({ value, label }, index) => (
        <div key={index}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Chapter({
  title, description, image, alt, theme,
}: {
  title: string
  description: string
  image: string
  alt: string
  theme: 'city' | 'runway' | 'control'
}) {
  const reducedMotion = useReducedMotion()

  return (
    <div className={'brochure chapter chapter--' + theme}>
      <div className="chapter-copy">
        <SlideHeading>{title}</SlideHeading>
        <Reveal delay={0.17}><p>{description}</p></Reveal>
      </div>
      <div className="chapter-image">
        <motion.img
          src={imagePath(image)} alt={alt}
          initial={reducedMotion ? false : { scale: 1.035 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: slideEase }}
        />
      </div>
    </div>
  )
}

export function RouteIllustration({ variant }: { variant: 'city' | 'calc' }) {
  const reducedMotion = useReducedMotion()
  const geometry = variant === 'city'
    ? {
        start: [45, 235],
        segments: [
          [[81, 235], [114, 230], [143, 226]],
          [[200, 219], [249, 201], [289, 156]],
          [[329, 113], [379, 118], [415, 104]],
          [[452, 91], [473, 79], [503, 63]],
        ],
      }
    : {
        start: [65, 271],
        segments: [
          [[108, 270], [127, 258], [142, 249]],
          [[181, 229], [213, 186], [242, 161]],
          [[282, 129], [343, 159], [379, 130]],
          [[416, 98], [443, 60], [467, 33]],
        ],
      }
  const route = 'M' + geometry.start.join(' ') + geometry.segments.map((points) => 'C' + points.flat().join(' ')).join('')
  const nodes = geometry.segments.slice(0, -1).map((segment) => segment[2])
  return (
    <svg className="illustrated-route" viewBox="0 0 560 335" fill="none" role="img" aria-label="Schematic of an aircraft climbing over a built-up area">
      <path d="M22 292h512M50 291v-17h43v17m23 0v-13h29v13m26 0v-23h40v23m29 0v-40h52v40m15 0v-25h31v25m22 0v-54h30v54m28 0v-32h34v32m19 0v-21h31v21" className="route-ground" />
      <path d="M22 248h512M22 194h512M22 140h512M22 86h512" className="route-guide" />
      {variant === 'calc' && (
        <g className="route-contours">
          <path d="M163 249c42-74 172-112 260-74 58 25 9 62-59 72-76 10-151 69-201 2Z"/>
          <path d="M206 238c32-52 130-83 186-56 42 20 3 43-42 51-55 10-113 46-144 5Z"/>
          <path d="M249 226c21-30 77-46 111-34 29 10-2 25-32 30-34 6-60 22-79 4Z"/>
        </g>
      )}
      <motion.path
        d={route} className="route-primary"
        initial={reducedMotion ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.15, delay: 0.2, ease: slideEase }}
      />
      {nodes.map(([x,y]) => <circle cx={x} cy={y} r="5" className="route-waypoint" key={x} />)}
      <g transform={variant === 'city' ? 'translate(498 59) rotate(53)' : 'translate(463 41) rotate(41)'}>
        <path className="route-plane" d="M-3-3v-17c0-4 6-4 6 0v17l17 10v4L3 6v11l5 4v4l-8-3-8 3v-4l5-4V6l-17 5V7z" />
      </g>
    </svg>
  )
}
