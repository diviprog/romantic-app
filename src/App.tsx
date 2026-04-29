import { useEffect, useEffectEvent, useState } from 'react'

import { SlideShell } from './components/SlideShell'
import { Closer } from './components/slides/Closer'
import { Funny } from './components/slides/Funny'
import { Interactive } from './components/slides/Interactive'
import { Landmarks } from './components/slides/Landmarks'
import { Opener } from './components/slides/Opener'
import { Photo } from './components/slides/Photo'
import { Stat } from './components/slides/Stat'
import { Visual } from './components/slides/Visual'
import { slides } from './slides.config'

function renderSlide(
  currentSlide: (typeof slides)[number],
  onUnlock: () => void,
) {
  switch (currentSlide.type) {
    case 'opener':
      return <Opener slide={currentSlide} />
    case 'stat':
      return <Stat slide={currentSlide} />
    case 'landmarks':
      return <Landmarks slide={currentSlide} />
    case 'visual':
      return <Visual slide={currentSlide} />
    case 'funny':
      return <Funny slide={currentSlide} />
    case 'interactive':
      return <Interactive slide={currentSlide} onUnlock={onUnlock} />
    case 'photo':
      return <Photo slide={currentSlide} />
    case 'closer':
      return <Closer slide={currentSlide} />
    default:
      return null
  }
}

function App() {
  const [index, setIndex] = useState(0)
  const [unlockedSlides, setUnlockedSlides] = useState<Record<string, boolean>>({})

  const currentSlide = slides[index]
  const isFirst = index === 0
  const isLast = index === slides.length - 1
  const locked =
    currentSlide.type === 'interactive' && unlockedSlides[currentSlide.id] !== true

  const handleBack = () => {
    if (isFirst) {
      return
    }

    setIndex((value) => value - 1)
  }

  const handleNext = () => {
    if (locked || isLast) {
      return
    }

    setIndex((value) => value + 1)
  }

  const handleUnlock = () => {
    setUnlockedSlides((value) => ({
      ...value,
      [currentSlide.id]: true,
    }))
  }

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      handleBack()
    }

    if (event.key === 'ArrowRight') {
      handleNext()
    }
  })

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <SlideShell
      currentIndex={index}
      total={slides.length}
      onNext={handleNext}
      onBack={handleBack}
      locked={locked}
      isFirst={isFirst}
      isLast={isLast}
    >
      {renderSlide(currentSlide, handleUnlock)}
    </SlideShell>
  )
}

export default App
