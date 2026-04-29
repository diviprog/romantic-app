import { useState } from 'react'

import type { VisualPlace, VisualSlide } from '../../types'

interface VisualProps {
  slide: VisualSlide
}

export function Visual({ slide }: VisualProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoom, setZoom] = useState(1)
  const activePlace = slide.places[activeIndex] ?? slide.places[0]

  const clampZoom = (nextZoom: number) => {
    setZoom(Math.max(1, Math.min(1.8, nextZoom)))
  }

  if (slide.variant === 'landmarks') {
    return (
      <section className="slide slide--visual slide--landmarks">
        <div className="visual__content visual__content--landmarks">
          <div className="visual__intro">
            <p className="eyebrow slide-child">Interactive Landmark Map</p>
            <h2 className="title title--section slide-child">{slide.title}</h2>
            <p className="subtitle subtitle--section slide-child">{slide.subtitle}</p>
          </div>

          <div className="landmark-layout">
            <div className="landmark-map-wrap slide-child">
              <div className="landmark-controls">
                <button type="button" className="mini-control" onClick={() => clampZoom(zoom - 0.2)}>
                  −
                </button>
                <button type="button" className="mini-control" onClick={() => clampZoom(1)}>
                  reset
                </button>
                <button type="button" className="mini-control" onClick={() => clampZoom(zoom + 0.2)}>
                  +
                </button>
              </div>

              <div className="landmark-map">
                <div className="landmark-map__surface" style={{ transform: `scale(${zoom})` }}>
                  {slide.mapImage ? (
                    <img className="landmark-map__image" src={slide.mapImage} alt="Landmark map background" />
                  ) : null}
                  <div className="landmark-map__veil" aria-hidden="true" />
                  {slide.places.map((place, index) => (
                    <button
                      key={place.name}
                      type="button"
                      className={`landmark-pin${index === activeIndex ? ' is-active' : ''}`}
                      style={{ left: `${place.x ?? 50}%`, top: `${place.y ?? 50}%` }}
                      onClick={() => setActiveIndex(index)}
                    >
                      <span>{place.tag ?? `${index + 1}`}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <SpotlightCard place={activePlace} activeIndex={activeIndex} />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="slide slide--visual slide--dates">
      <div className="visual__content visual__content--dates">
        <div className="visual__intro">
          <p className="eyebrow slide-child">Date Spot Reel</p>
          <h2 className="title title--section slide-child">{slide.title}</h2>
          <p className="subtitle subtitle--section slide-child">{slide.subtitle}</p>
        </div>

        <div className="date-layout">
          <div className="date-reel">
            {slide.places.map((place, index) => (
              <button
                key={place.name}
                type="button"
                className={`date-card slide-child${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className="date-card__index">{place.tag ?? `${index + 1}`}</span>
                <span className="date-card__title">{place.name}</span>
                <span className="date-card__meta">{place.meta ?? 'Placeholder meta'}</span>
              </button>
            ))}
          </div>

          <SpotlightCard place={activePlace} activeIndex={activeIndex} />
        </div>
      </div>
    </section>
  )
}

function SpotlightCard({ place, activeIndex }: { place: VisualPlace; activeIndex: number }) {
  return (
    <article className="spotlight-card slide-child">
      <div className="spotlight-card__tag">Selected {String(activeIndex + 1).padStart(2, '0')}</div>
      {place.image ? (
        <div className="spotlight-card__image">
          <img src={place.image} alt={place.name} />
        </div>
      ) : (
        <div className="spotlight-card__image spotlight-card__image--empty" aria-hidden="true" />
      )}
      <div className="spotlight-card__body">
        <p className="spotlight-card__kicker">{place.meta ?? 'Placeholder detail'}</p>
        <h3 className="spotlight-card__title">{place.name}</h3>
        <p className="spotlight-card__description">{place.description}</p>
      </div>
    </article>
  )
}
