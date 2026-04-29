import type { ReactNode } from 'react'

interface SlideShellProps {
  children: ReactNode
  currentIndex: number
  total: number
  onNext: () => void
  onBack: () => void
  locked: boolean
  isFirst: boolean
  isLast: boolean
}

export function SlideShell({
  children,
  currentIndex,
  total,
  onNext,
  onBack,
  locked,
  isFirst,
  isLast,
}: SlideShellProps) {
  return (
    <div className="shell">
      <div className="ambient-glow" aria-hidden="true" />

      <header className="shell__header" aria-label="Slide progress">
        <div className="progress-dots">
          {Array.from({ length: total }, (_, index) => {
            const state =
              index < currentIndex ? 'is-complete' : index === currentIndex ? 'is-active' : ''

            return (
              <span
                key={`dot-${index + 1}`}
                className={`progress-dot ${state}`.trim()}
                aria-hidden="true"
              />
            )
          })}
        </div>
      </header>

      <main className="shell__content">
        <div key={currentIndex} className="slide-enter slide-frame">
          {children}
        </div>
      </main>

      <footer className="shell__footer" aria-label="Slide navigation">
        <div className="nav-scrim" aria-hidden="true" />
        <div className="nav-row">
          <button
            type="button"
            className="nav-button"
            onClick={onBack}
            disabled={isFirst}
            aria-hidden={isFirst}
          >
            ← Last Crazy Thing
          </button>

          {!isLast ? (
            <button
              type="button"
              className={`nav-button nav-button--primary${locked ? ' is-locked' : ''}`}
              onClick={onNext}
              disabled={locked}
            >
              <span className={`nav-button__label${locked ? ' is-hidden' : ''}`}>Next Crazy Thing →</span>
              <span className={`nav-button__label${locked ? '' : ' is-hidden'}`}>
                Finish This Crazy Thing ↑
              </span>
            </button>
          ) : (
            <div className="nav-button nav-button--ghost" aria-hidden="true" />
          )}
        </div>
      </footer>
    </div>
  )
}
