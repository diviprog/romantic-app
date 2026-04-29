import { useEffect, useState } from 'react'

import type { InteractiveSlide } from '../../types'

interface InteractiveProps {
  slide: InteractiveSlide
  onUnlock: () => void
}

type ButtonState = 'idle' | 'correct' | 'wrong'

export function Interactive({ slide, onUnlock }: InteractiveProps) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [wrongCount, setWrongCount] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [buttonState, setButtonState] = useState<ButtonState>('idle')
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    if (!completed) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      onUnlock()
    }, 600)

    return () => window.clearTimeout(timeout)
  }, [completed, onUnlock])

  const currentQuestion = slide.questions[questionIndex]

  const handleSelect = (optionIndex: number) => {
    if (completed) {
      return
    }

    setSelectedOption(optionIndex)

    if (optionIndex === currentQuestion.correctIndex) {
      setButtonState('correct')
      setFeedback(null)

      window.setTimeout(() => {
        if (questionIndex === slide.questions.length - 1) {
          setCompleted(true)
          return
        }

        setQuestionIndex((value) => value + 1)
        setSelectedOption(null)
        setButtonState('idle')
        setWrongCount(0)
      }, 380)

      return
    }

    setButtonState('wrong')
    setWrongCount((value) => value + 1)
    setFeedback(currentQuestion.wrongResponses[wrongCount % currentQuestion.wrongResponses.length] ?? 'Try again.')

    window.setTimeout(() => {
      setSelectedOption(null)
      setButtonState('idle')
    }, 320)
  }

  return (
    <section className="slide slide--interactive">
      <div className="interactive__content">
        <p className="eyebrow slide-child">{slide.label}</p>
        <h2 className="title title--section slide-child">{slide.title}</h2>

        {completed ? (
          <div className="interactive__success slide-enter">
            <p>{slide.successMessage}</p>
          </div>
        ) : (
          <>
            <p className="interactive__question slide-child">{currentQuestion.question}</p>

            <div className="interactive__options">
              {currentQuestion.options.map((option, optionIndex) => {
                const isSelected = selectedOption === optionIndex
                const stateClass =
                  isSelected && buttonState !== 'idle' ? ` option-button--${buttonState}` : ''

                return (
                  <button
                    key={option}
                    type="button"
                    className={`option-button slide-child${stateClass}`}
                    onClick={() => handleSelect(optionIndex)}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            <p className="interactive__progress slide-child">
              Question {questionIndex + 1} of {slide.questions.length}
            </p>

            <div className="interactive__feedback-row">
              {feedback ? <p className="interactive__feedback">{feedback}</p> : null}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
