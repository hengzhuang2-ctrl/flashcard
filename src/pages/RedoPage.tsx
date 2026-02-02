import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flashcard } from '../data/flashcards';
import { calculateProgress } from '../utils/studyUtils';
import { ROUTES } from '../constants/routes';
import { useWrongCards } from '../context/WrongCardsContext';
import FlashcardComponent from '../components/Flashcard';
import BackButton from '../components/BackButton';
import './StudyPage.css';
import '../components/CompletionScreen.css';

function RedoPage() {
  const navigate = useNavigate();
  const { wrongCards: storedWrongCards, setWrongCards, clearWrongCards } = useWrongCards();

  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wrongInSession, setWrongInSession] = useState<Flashcard[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setCards([...storedWrongCards]);
    setCurrentIndex(0);
    setWrongInSession([]);
    setIsComplete(false);
  }, [storedWrongCards]);

  const handleAnswer = (isCorrect: boolean) => {
    const currentCard = cards[currentIndex];

    if (!isCorrect && currentCard) {
      setWrongInSession(prev => [...prev, currentCard]);
    }

    if (currentIndex < cards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleBackToHome = () => {
    navigate(ROUTES.HOME);
  };

  const handleResetWrongList = () => {
    clearWrongCards();
    navigate(ROUTES.HOME);
  };

  const handleCompleteAndUpdate = () => {
    setWrongCards(wrongInSession);
    navigate(ROUTES.HOME);
  };

  // Empty wrong cards state
  if (storedWrongCards.length === 0) {
    return (
      <div className="study-page">
        <div className="completion-screen" style={{ minHeight: '60vh' }}>
          <div className="completion-message">
            <h2>No Wrong Cards to Redo</h2>
            <p>Complete a study session and mark some cards as wrong to use Redo Mode.</p>
            <div className="completion-actions">
              <button className="action-button" onClick={handleBackToHome}>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Completion state - use ref to capture wrongInSession at completion
  if (isComplete && cards.length > 0) {
    const wrongCount = wrongInSession.length;

    return (
      <div className="study-page">
        <div className="completion-screen" style={{ minHeight: '60vh' }}>
          <div className="completion-message">
            <h2>Redo Session Complete! 🎉</h2>
            <p>You've reviewed all {cards.length} previously wrong cards.</p>
            {wrongCount > 0 ? (
              <p className="wrong-count">You got {wrongCount} wrong again.</p>
            ) : (
              <p className="success-message">You got them all right this time! 🎉</p>
            )}
            <div className="completion-actions">
              <button className="action-button" onClick={handleCompleteAndUpdate}>
                Back to Home
              </button>
              <button className="action-button redo-button" onClick={handleResetWrongList}>
                Reset Wrong List
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active study state
  const currentCard = cards[currentIndex];
  const progress = calculateProgress(currentIndex, cards.length);

  return (
    <div className="study-page">
      <div className="study-header">
        <BackButton label="← Back" />
        <div className="progress-info" aria-live="polite">
          Card {currentIndex + 1} of {cards.length} (Redo)
        </div>
        <button
          className="back-button reset-button"
          onClick={handleResetWrongList}
          aria-label="Reset wrong cards list"
        >
          Reset List
        </button>
      </div>

      <div className="progress-bar-container" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="flashcard-container">
        <FlashcardComponent
          key={`redo-${currentIndex}`}
          card={currentCard}
          onAnswer={handleAnswer}
        />
      </div>
    </div>
  );
}

export default RedoPage;
