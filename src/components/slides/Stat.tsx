import { useEffect, useState } from 'react'

import type { StatSlide } from '../../types'

function useCountUp(target: number, duration = 1400) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let frame = 0
    let startTime: number | undefined

    const step = (timestamp: number) => {
      if (startTime === undefined) {
        startTime = timestamp
      }

      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setCount(Math.floor(eased * target))

      if (progress < 1) {
        frame = requestAnimationFrame(step)
      }
    }

    frame = requestAnimationFrame(step)

    return () => cancelAnimationFrame(frame)
  }, [duration, target])

  return count
}

interface StatProps {
  slide: StatSlide
}

export function Stat({ slide }: StatProps) {
  const count = useCountUp(slide.number)
  const accentClass = slide.accentColor === 'rose' ? 'stat__number--rose' : 'stat__number--amber'

  return (
    <section className="slide slide--stat">
      <div className="stat-card">
        <p className="eyebrow slide-child">{slide.label}</p>
        <p className={`stat__number slide-child ${accentClass}`}>{count}</p>
        <p className="stat__unit slide-child">{slide.unit}</p>
        <div className="separator slide-child" aria-hidden="true" />
        <p className="stat__caption slide-child">{slide.caption}</p>
      </div>
    </section>
  )
}
