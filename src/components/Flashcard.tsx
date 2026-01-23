import { useState } from 'react'
import { Flashcard as FlashcardType } from '../data/flashcards'
import './Flashcard.css'

interface FlashcardProps {
  card: FlashcardType;
  onAnswer: (isCorrect: boolean) => void;
}

function Flashcard({ card, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [showButtons, setShowButtons] = useState(false)

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true)
      setShowButtons(true)
    }
  }

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect)
    // Reset for next card
    setIsFlipped(false)
    setShowButtons(false)
  }

  return (
    <div className="flashcard-wrapper">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-front">
          <div className="card-content">
            <p className="card-label">Spanish</p>
            <h2 className="card-word">{card.spanish}</h2>
            <p className="card-hint">Click to flip</p>
          </div>
        </div>
        <div className="flashcard-back">
          <div className="card-content">
            <p className="card-label">English</p>
            <h2 className="card-word">{card.english}</h2>
          </div>
        </div>
      </div>

      {showButtons && (
        <div className="answer-buttons">
          <button
            className="answer-button correct-button"
            onClick={(e) => {
              e.stopPropagation()
              handleAnswer(true)
            }}
          >
            ✅ I got it right
          </button>
          <button
            className="answer-button wrong-button"
            onClick={(e) => {
              e.stopPropagation()
              handleAnswer(false)
            }}
          >
            ❌ I got it wrong
          </button>
        </div>
      )}
    </div>
  )
}

export default Flashcard
