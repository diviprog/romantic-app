import type { CloserSlide } from '../../types'

interface CloserProps {
  slide: CloserSlide
}

export function Closer({ slide }: CloserProps) {
  return (
    <section className="slide slide--closer">
      <div className="closer__content">
        <p className="eyebrow slide-child">{slide.label}</p>
        <div className="rule slide-child" aria-hidden="true" />
        {slide.letter.map((paragraph) => (
          <p key={paragraph} className="closer__paragraph slide-child">
            {paragraph}
          </p>
        ))}
        <p className="closer__sign slide-child">{slide.sign}</p>
      </div>
    </section>
  )
}
