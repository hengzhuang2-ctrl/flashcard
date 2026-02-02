import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/flashcards';
import { ROUTES } from '../constants/routes';
import { getCategoryDisplayName } from '../utils/categoryUtils';
import BackButton from '../components/BackButton';
import './QuizSelectionPage.css';

export type QuizType = 'multiple-choice' | 'fill-in-blank';

function QuizSelectionPage() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<QuizType | null>(null);

  const handleCategorySelect = (category: string) => {
    if (selectedType) {
      navigate(ROUTES.QUIZ_PLAY(category, selectedType));
    }
  };

  return (
    <div className="quiz-selection-page">
      <h1>Quiz Mode</h1>

      <section className="quiz-type-section" aria-label="Quiz type selection">
        <h2>Select quiz type:</h2>
        <div className="quiz-type-buttons">
          <button
            className={`quiz-type-button ${selectedType === 'multiple-choice' ? 'selected' : ''}`}
            onClick={() => setSelectedType('multiple-choice')}
            aria-pressed={selectedType === 'multiple-choice'}
            aria-label="Multiple choice quiz"
          >
            Multiple Choice
          </button>
          <button
            className={`quiz-type-button ${selectedType === 'fill-in-blank' ? 'selected' : ''}`}
            onClick={() => setSelectedType('fill-in-blank')}
            aria-pressed={selectedType === 'fill-in-blank'}
            aria-label="Fill in the blank quiz"
          >
            Fill in the Blank
          </button>
        </div>
      </section>

      {selectedType && (
        <section className="category-section" aria-label="Category selection">
          <h2>Select category:</h2>
          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className="category-button"
                onClick={() => handleCategorySelect(category)}
                aria-label={`Start ${selectedType} quiz for ${getCategoryDisplayName(category)}`}
              >
                {getCategoryDisplayName(category)}
              </button>
            ))}
          </div>
        </section>
      )}

      <BackButton label="← Back to Home" />
    </div>
  );
}

export default QuizSelectionPage;
