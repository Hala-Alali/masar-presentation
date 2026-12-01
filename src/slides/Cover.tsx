import { motion, useReducedMotion } from 'motion/react'
import { Reveal, slideEase } from '../components/Slide'

export function Cover() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="cover absolute inset-0 grid">
      <div className="cover-copy">
        <Reveal>
          <h1 id="slide-title" className="cover-title">
            <span className="cover-arabic arabic" lang="ar" dir="rtl">مَسار</span>
            <span>MASAR</span>
          </h1>
        </Reveal>
        <Reveal delay={0.13}>
          <p className="cover-summary">Fuel, emissions and noise<br />from Jeddah departures</p>
          <p className="cover-question arabic" lang="ar" dir="rtl">
            كم يكلّف كل مسار إقلاع من جدة: وقود، وانبعاثات، وضجيج فوق الناس
          </p>
        </Reveal>
      </div>

      <div className="cover-visual">
        <motion.img
          src={import.meta.env.BASE_URL + 'images/masar-aircraft.webp'}
          alt="Illustration of a commercial jet climbing above clouds and a desert coastline"
          width="1536"
          height="1024"
          fetchPriority="high"
          initial={reducedMotion ? false : { opacity: 0, scale: 1.018 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: slideEase }}
        />
      </div>

      <footer className="cover-footer flex items-center">
        <p className="arabic" lang="ar" dir="rtl">قسم البحث والابتكار · نادي الذكاء الاصطناعي</p>
      </footer>
    </div>
  )
}
