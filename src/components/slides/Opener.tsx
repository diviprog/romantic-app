import type { OpenerSlide } from '../../types'

interface OpenerProps {
  slide: OpenerSlide
}

export function Opener({ slide }: OpenerProps) {
  return (
    <section className="slide slide--opener">
      {slide.image ? (
        <div className="opener__background" aria-hidden="true">
          <img src={slide.image} alt="" />
        </div>
      ) : null}

      <div className="opener__content">
        <p className="eyebrow slide-child">{slide.label}</p>
        <h1 className="title slide-child">{slide.title}</h1>
        <div className="rule slide-child" aria-hidden="true" />
        <p className="subtitle slide-child">{slide.subtitle}</p>
      </div>
    </section>
  )
}
