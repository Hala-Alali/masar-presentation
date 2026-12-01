import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import '@fontsource-variable/inter'
import '@fontsource/noto-sans-arabic/arabic-500.css'
import '@fontsource/noto-sans-arabic/arabic-700.css'
import './styles.css'
import './brochure.css'
import './brochure-later.css'
import './infographics.css'
import { slides } from './deck'

function slideFromUrl() {
  const index = slides.findIndex(({ number }) => window.location.hash === `#slide-${number}`)
  return index < 0 ? 0 : index
}

function fitSlide() {
  return Math.min(window.innerWidth / 1920, window.innerHeight / 1080)
}

function Presentation() {
  const [index, setIndex] = useState(slideFromUrl)
  const [scale, setScale] = useState(fitSlide)
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  const [fullscreenError, setFullscreenError] = useState(false)
  const reducedMotion = useReducedMotion()
  const { number, name, Component } = slides[index]
  const fullscreenAvailable = document.fullscreenEnabled

  function navigate(nextIndex: number) {
    const nextSlide = slides[nextIndex]
    if (!nextSlide || nextIndex === index) return
    window.history.pushState(null, '', `#slide-${nextSlide.number}`)
    setIndex(nextIndex)
  }

  async function toggleFullscreen() {
    if (!fullscreenAvailable) return
    setFullscreenError(false)
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await document.documentElement.requestFullscreen()
      }
    } catch {
      setFullscreenError(true)
    }
  }

  useEffect(() => {
    const resize = () => setScale(fitSlide())
    const syncSlide = () => setIndex(slideFromUrl())
    const syncFullscreen = () => setFullscreen(Boolean(document.fullscreenElement))
    window.addEventListener('resize', resize)
    window.addEventListener('popstate', syncSlide)
    window.addEventListener('hashchange', syncSlide)
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('popstate', syncSlide)
      window.removeEventListener('hashchange', syncSlide)
      document.removeEventListener('fullscreenchange', syncFullscreen)
    }
  }, [])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
      if (event.target instanceof HTMLElement) {
        if (event.target.closest('input, textarea, select, [contenteditable]')) return
        if (event.key === ' ' && event.target.closest('button, a')) return
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          navigate(index + 1)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          navigate(index - 1)
          break
        case 'Home':
          navigate(0)
          break
        case 'End':
          navigate(slides.length - 1)
          break
        case 'f':
        case 'F':
          void toggleFullscreen()
          break
        default:
          return
      }
      event.preventDefault()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <main className="presentation-shell fixed inset-0 isolate grid place-items-center overflow-hidden">
      <p className="sr-only" aria-live="polite">Slide {number}. {name}. {index + 1} of {slides.length}.</p>
      <div className="slide-frame" style={{ width: 1920 * scale, height: 1080 * scale }}>
        <div className="design-canvas" style={{ transform: `scale(${scale})` }}>
          <AnimatePresence mode="wait">
            <motion.section
              key={number}
              aria-labelledby="slide-title"
              className="slide absolute inset-0 overflow-hidden"
              data-slide={number}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.19 }}
            >
              <Component />
            </motion.section>
          </AnimatePresence>
        </div>
      </div>

      <nav className="presentation-nav flex items-center" aria-label="Presentation controls">
        <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={() => navigate(index - 1)}>
          <ControlIcon name="previous" />
        </button>
        <span className="nav-count" aria-hidden="true">Slide {number}</span>
        <button type="button" aria-label="Next slide" disabled={index === slides.length - 1} onClick={() => navigate(index + 1)}>
          <ControlIcon name="next" />
        </button>
        {fullscreenAvailable && (
          <button type="button" aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} onClick={() => void toggleFullscreen()}>
            <ControlIcon name={fullscreen ? 'minimize' : 'fullscreen'} />
          </button>
        )}
      </nav>
      {fullscreenError && <p className="fullscreen-error" role="status">Fullscreen is unavailable in this browser context.</p>}
    </main>
  )
}

const controlPaths = {
  previous: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  fullscreen: 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  minimize: 'M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5',
}

function ControlIcon({ name }: { name: keyof typeof controlPaths }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={controlPaths[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Presentation />
  </StrictMode>,
)
