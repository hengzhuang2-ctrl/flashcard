import { Flashcard } from '../data/flashcards';
import { pluralize } from '../utils/studyUtils';
import { getCategoryDisplayName } from '../utils/categoryUtils';
import { ROUTES } from '../constants/routes';
import { useNavigate } from 'react-router-dom';
import './CompletionScreen.css';

interface CompletionScreenProps {
  category: string;
  totalCards: number;
  wrongCards: Flashcard[];
  onBackToHome: () => void;
  onSaveWrongCards?: (cards: Flashcard[]) => void;
}

/**
 * Displays study session completion message with statistics
 */
function CompletionScreen({
  category,
  totalCards,
  wrongCards,
  onBackToHome,
  onSaveWrongCards,
}: CompletionScreenProps) {
  const navigate = useNavigate();
  const categoryDisplayName = getCategoryDisplayName(category);
  const wrongCount = wrongCards.length;

  const handleRedoWrongCards = () => {
    onSaveWrongCards?.(wrongCards);
    navigate(ROUTES.REDO);
  };

  return (
    <div className="completion-screen">
      <div className="completion-message">
        <h2>Study Session Complete! 🎉</h2>
        <p>
          You've reviewed all {totalCards} {pluralize(totalCards, 'card')} in the {categoryDisplayName} category.
        </p>
        {wrongCount > 0 && (
          <p className="wrong-count" role="status" aria-live="polite">
            You got {wrongCount} {pluralize(wrongCount, 'card')} wrong.
          </p>
        )}
        <div className="completion-actions">
          {wrongCount > 0 && (
            <button
              className="action-button redo-button"
              onClick={handleRedoWrongCards}
              aria-label="Redo wrong cards"
            >
              🔄 Redo Wrong Cards
            </button>
          )}
          <button
            className="action-button"
            onClick={onBackToHome}
            aria-label="Return to home page"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompletionScreen;
