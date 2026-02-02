import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { flashcards, Flashcard } from '../data/flashcards';
import { isValidCategory } from '../utils/categoryUtils';
import { calculateProgress } from '../utils/studyUtils';
import { ROUTES } from '../constants/routes';
import { useWrongCards } from '../context/WrongCardsContext';
import { useStats } from '../context/StatsContext';
import FlashcardComponent from '../components/Flashcard';
import BackButton from '../components/BackButton';
import CompletionScreen from '../components/CompletionScreen';
import ErrorScreen from '../components/ErrorScreen';
import './StudyPage.css';

function StudyPage() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { setWrongCards: saveWrongCardsToContext } = useWrongCards();
  const { recordStudy } = useStats();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [wrongCards, setWrongCards] = useState<Flashcard[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  // Memoize filtered cards to avoid recalculation on every render
  const categoryCards = useMemo(() => {
    if (!category || !isValidCategory(category)) {
      return [];
    }
    return flashcards.filter(card => card.category === category);
  }, [category]);

  // Reset state when category changes
  useEffect(() => {
    setCurrentIndex(0);
    setWrongCards([]);
    setIsComplete(false);
  }, [category]);

  const handleAnswer = (isCorrect: boolean) => {
    const currentCard = categoryCards[currentIndex];

    if (!isCorrect && currentCard) {
      setWrongCards(prev => [...prev, currentCard]);
    }

    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Record stats when study session completes
      const correctCount = categoryCards.length - (isCorrect ? wrongCards.length : wrongCards.length + 1);
      const incorrectCount = isCorrect ? wrongCards.length : wrongCards.length + 1;
      if (category && isValidCategory(category)) {
        recordStudy(category, correctCount, incorrectCount);
      }
      setIsComplete(true);
    }
  };

  const handleBackToHome = () => {
    navigate(ROUTES.HOME);
  };

  const handleSaveWrongCards = (cards: Flashcard[]) => {
    saveWrongCardsToContext(cards);
  };

  // Error state: invalid or missing category
  if (!category || !isValidCategory(category) || categoryCards.length === 0) {
    return (
      <div className="study-page">
        <ErrorScreen 
          message="Category not found. Please select a valid category."
          onBack={handleBackToHome}
        />
      </div>
    );
  }

  // Completion state
  if (isComplete) {
    return (
      <div className="study-page">
        <CompletionScreen
          category={category}
          totalCards={categoryCards.length}
          wrongCards={wrongCards}
          onBackToHome={handleBackToHome}
          onSaveWrongCards={handleSaveWrongCards}
        />
      </div>
    );
  }

  // Active study state
  const currentCard = categoryCards[currentIndex];
  const progress = calculateProgress(currentIndex, categoryCards.length);

  return (
    <div className="study-page">
      <div className="study-header">
        <BackButton label="← Back" />
        <div className="progress-info" aria-live="polite">
          Card {currentIndex + 1} of {categoryCards.length}
        </div>
      </div>
      
      <div className="progress-bar-container" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="flashcard-container">
        <FlashcardComponent
          key={`${category}-${currentIndex}`} // Force reset when card changes
          card={currentCard}
          onAnswer={handleAnswer}
        />
      </div>
    </div>
  );
}

export default StudyPage;
