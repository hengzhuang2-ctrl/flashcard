import { useState } from 'react';
import { Flashcard as FlashcardType } from '../data/flashcards';
import './Flashcard.css';

interface FlashcardProps {
  card: FlashcardType;
  onAnswer: (isCorrect: boolean) => void;
}

function Flashcard({ card, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      setShowButtons(true);
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect);
    // Reset for next card (component will remount via key prop)
    setIsFlipped(false);
    setShowButtons(false);
  };

  const handleCorrectAnswer = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleAnswer(true);
  };

  const handleWrongAnswer = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleAnswer(false);
  };

  return (
    <div className="flashcard-wrapper">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? `English: ${card.english}` : `Spanish: ${card.spanish}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleFlip();
          }
        }}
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
        <div className="answer-buttons" role="group" aria-label="Answer options">
          <button
            className="answer-button correct-button"
            onClick={handleCorrectAnswer}
            aria-label="Mark as correct"
          >
            <span aria-hidden="true">✅</span> I got it right
          </button>
          <button
            className="answer-button wrong-button"
            onClick={handleWrongAnswer}
            aria-label="Mark as incorrect"
          >
            <span aria-hidden="true">❌</span> I got it wrong
          </button>
        </div>
      )}
    </div>
  );
}

export default Flashcard;
