import type { PhotoSlide } from '../../types'

interface PhotoProps {
  slide: PhotoSlide
}

export function Photo({ slide }: PhotoProps) {
  return (
    <section className="slide slide--photo">
      <img className="photo__image" src={slide.image} alt={slide.caption} />
      <div className="photo__vignette" aria-hidden="true" />
      <div className="photo__scrim" aria-hidden="true" />

      <div className="photo__caption-block">
        <p className="photo__caption slide-child">{slide.caption}</p>
        {slide.subcaption ? <p className="photo__subcaption slide-child">{slide.subcaption}</p> : null}
      </div>
    </section>
  )
}
