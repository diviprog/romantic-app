import { useEffect, useRef, useState } from 'react'

import type { LandmarkSlide } from '../../types'

declare global {
  interface Window {
    google?: {
      maps: {
        Map: new (element: HTMLElement, options: Record<string, unknown>) => {
          panTo: (coords: { lat: number; lng: number }) => void
        }
        Marker: new (options: Record<string, unknown>) => {
          addListener: (eventName: string, callback: () => void) => void
          setMap: (map: unknown) => void
        }
        Size: new (width: number, height: number) => unknown
        Point: new (x: number, y: number) => unknown
      }
    }
  }
}

const mapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#1a1008' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#a89070' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1008' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2c1f0e' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#1a1008' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d0804' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1f1509' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#161005' }] },
]

let googleMapsPromise: Promise<NonNullable<Window['google']>> | null = null

function loadGoogleMaps(apiKey: string): Promise<NonNullable<Window['google']>> {
  const globalWindow = window

  if (globalWindow.google?.maps) {
    return Promise.resolve(globalWindow.google)
  }

  if (googleMapsPromise) {
    return googleMapsPromise
  }

  googleMapsPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>('script[data-google-maps="true"]')

    if (existingScript) {
      existingScript.addEventListener('load', () => {
        if (globalWindow.google?.maps) {
          resolve(globalWindow.google)
          return
        }

        reject(new Error('Google Maps script loaded but window.google.maps is unavailable.'))
      })

      existingScript.addEventListener('error', () => {
        reject(new Error('Failed to load the Google Maps script.'))
      })

      return
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`
    script.async = true
    script.defer = true
    script.dataset.googleMaps = 'true'

    script.addEventListener('load', () => {
      if (globalWindow.google?.maps) {
        resolve(globalWindow.google)
        return
      }

      reject(new Error('Google Maps script loaded but window.google.maps is unavailable.'))
    })

    script.addEventListener('error', () => {
      reject(new Error('Failed to load the Google Maps script.'))
    })

    document.head.appendChild(script)
  })

  return googleMapsPromise
}

const markerSvg = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42">
    <circle cx="16" cy="14" r="13" fill="#cc2200" stroke="#ff4422" stroke-width="1.5"/>
    <circle cx="11" cy="9" r="4" fill="rgba(255,255,255,0.25)"/>
    <line x1="16" y1="27" x2="16" y2="42" stroke="#aaaaaa" stroke-width="2"/>
  </svg>
`)}`

interface LandmarksProps {
  slide: LandmarkSlide
}

export function Landmarks({ slide }: LandmarksProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY
  const mapRef = useRef<HTMLDivElement | null>(null)
  const mapInstanceRef = useRef<{ panTo: (coords: { lat: number; lng: number }) => void } | null>(null)
  const markersRef = useRef<Array<{ setMap: (map: unknown) => void }>>([])
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(slide.landmarks[0]?.id ?? null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
    apiKey && slide.landmarks.length > 0 ? 'loading' : 'error',
  )
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const selectedLandmark =
    slide.landmarks.find((landmark) => landmark.id === selectedLandmarkId) ?? slide.landmarks[0] ?? null

  useEffect(() => {
    if (!apiKey) {
      return
    }

    if (!mapRef.current) {
      return
    }

    let isCancelled = false

    loadGoogleMaps(apiKey)
      .then((googleMaps) => {
        if (isCancelled || !mapRef.current) {
          return
        }

        const map = new googleMaps.maps.Map(mapRef.current, {
          center: slide.center,
          zoom: slide.zoom,
          styles: mapStyles,
          disableDefaultUI: true,
          gestureHandling: 'greedy',
          clickableIcons: false,
        })

        mapInstanceRef.current = map

        markersRef.current.forEach((marker) => marker.setMap(null))
        markersRef.current = slide.landmarks.map((landmark) => {
          const marker = new googleMaps.maps.Marker({
            map,
            position: { lat: landmark.lat, lng: landmark.lng },
            title: landmark.name,
            icon: {
              url: markerSvg,
              scaledSize: new googleMaps.maps.Size(32, 42),
              anchor: new googleMaps.maps.Point(16, 42),
            },
          })

          marker.addListener('click', () => {
            map.panTo({ lat: landmark.lat, lng: landmark.lng })
            setSelectedLandmarkId(landmark.id)
          })

          return marker
        })

        const firstLandmark = slide.landmarks[0]

        if (firstLandmark) {
          map.panTo({ lat: firstLandmark.lat, lng: firstLandmark.lng })
          setSelectedLandmarkId(firstLandmark.id)
        }

        setStatus('ready')
        setErrorMessage(null)
      })
      .catch((error: Error) => {
        if (isCancelled) {
          return
        }

        setStatus('error')
        setErrorMessage(error.message)
      })

    return () => {
      isCancelled = true
      markersRef.current.forEach((marker) => marker.setMap(null))
      markersRef.current = []
    }
  }, [apiKey, slide.center, slide.id, slide.landmarks, slide.zoom])

  useEffect(() => {
    const selected = slide.landmarks.find((landmark) => landmark.id === selectedLandmarkId)

    if (!selected || !mapInstanceRef.current) {
      return
    }

    mapInstanceRef.current.panTo({ lat: selected.lat, lng: selected.lng })
  }, [selectedLandmarkId, slide.landmarks])

  return (
    <section className="slide slide--landmarks-map">
      <div className="landmarks-shell">
        <div className="landmarks-map-top">
          <div className="landmarks-heading">
            <p className="eyebrow slide-child">{slide.label}</p>
            <h2 className="title title--section slide-child">{slide.title}</h2>
            <p className="subtitle subtitle--section slide-child">{slide.subtitle}</p>
          </div>

          <div className="landmarks-map-frame slide-child">
            <div ref={mapRef} className="landmarks-map-canvas" />
            {status !== 'ready' ? (
              <div className="landmarks-map-overlay">
                <p>
                  {status === 'loading'
                    ? 'loading map...'
                    : errorMessage ?? 'Add VITE_GOOGLE_MAPS_KEY to .env to enable the landmarks map.'}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="landmarks-panel slide-child">
          {selectedLandmark ? (
            <div key={selectedLandmark.id} className="landmarks-panel__content slide-enter">
              <img
                className="landmarks-panel__image"
                src={selectedLandmark.image}
                alt={selectedLandmark.name}
              />
              <div className="landmarks-panel__copy">
                <h3 className="landmarks-panel__name">{selectedLandmark.name}</h3>
                <p className="landmarks-panel__description">{selectedLandmark.description}</p>
              </div>
            </div>
          ) : (
            <div className="landmarks-panel__empty">
              <p>tap a pin to see a memory</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
