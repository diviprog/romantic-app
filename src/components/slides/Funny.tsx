import { useState } from 'react'

import type { ChartDatum, FunnySlide } from '../../types'

interface FunnyProps {
  slide: FunnySlide
}

interface Segment extends ChartDatum {
  start: number
  end: number
}

function buildSegments(data: ChartDatum[]): Segment[] {
  let angle = 0

  return data.map((item) => {
    const sweep = (item.value / 100) * 360
    const start = angle
    const end = angle + sweep
    angle += sweep

    return {
      ...item,
      start,
      end,
    }
  })
}

function PieChart({ data }: { data: ChartDatum[] }) {
  const segments = buildSegments(data)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeSegment = segments[activeIndex] ?? segments[0]
  const background = `conic-gradient(${segments
    .map((segment) => `${segment.color} ${segment.start}deg ${segment.end}deg`)
    .join(', ')})`

  return (
    <div className="chart chart--interactive">
      <div className="chart__dial-wrap slide-child">
        <div className="chart__dial" style={{ background }}>
          <div className="chart__center">
            <span className="chart__center-label">{activeSegment.label}</span>
            <strong>{activeSegment.value}%</strong>
          </div>
        </div>
      </div>

      <div className="chart__legend">
        {segments.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`chart__legend-item slide-child${index === activeIndex ? ' is-active' : ''}`}
            style={{ animationDelay: `${0.55 + index * 0.12}s` }}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
          >
            <span className="chart__swatch" style={{ backgroundColor: item.color }} aria-hidden="true" />
            <span className="chart__legend-copy">
              <strong>{item.label}</strong>
              <small>{index === activeIndex ? 'Currently highlighted' : 'Hover to inspect'}</small>
            </span>
            <span>{item.value}%</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Funny({ slide }: FunnyProps) {
  return (
    <section className="slide slide--funny">
      <div className="funny__content">
        <p className="eyebrow slide-child">{slide.label}</p>
        <h2 className="funny__headline slide-child">{slide.content}</h2>
        {slide.chartData ? <PieChart data={slide.chartData} /> : null}
        {slide.caption ? <p className="funny__caption slide-child">{slide.caption}</p> : null}
      </div>
    </section>
  )
}
