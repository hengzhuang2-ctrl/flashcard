import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { flashcards, Flashcard } from '../data/flashcards';
import { isValidCategory } from '../utils/categoryUtils';
import { ROUTES } from '../constants/routes';
import { useStats } from '../context/StatsContext';
import BackButton from '../components/BackButton';
import ErrorScreen from '../components/ErrorScreen';
import type { QuizType } from './QuizSelectionPage';
import './QuizPage.css';

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function MultipleChoiceQuestion({ card, onAnswer }: { card: Flashcard; onAnswer: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const options = useMemo(() => shuffleArray(card.quiz.options), [card]);

  const handleSelect = (option: string) => {
    if (showFeedback) return;
    setSelected(option);
    const isCorrect = option.toLowerCase().trim() === card.english.toLowerCase().trim();
    setShowFeedback(true);
    setTimeout(() => onAnswer(isCorrect), 1000);
  };

  return (
    <div className="quiz-question">
      <h2 className="quiz-spanish-word">{card.spanish}</h2>
      <p className="quiz-prompt">Select the correct English translation:</p>
      <div className="quiz-options">
        {options.map((option) => {
          const isCorrect = option.toLowerCase().trim() === card.english.toLowerCase().trim();
          const isSelected = selected === option;
          let optionClass = 'quiz-option';
          if (showFeedback && isSelected) {
            optionClass += isCorrect ? ' correct' : ' incorrect';
          } else if (showFeedback && isCorrect) {
            optionClass += ' correct';
          }

          return (
            <button
              key={option}
              className={optionClass}
              onClick={() => handleSelect(option)}
              disabled={showFeedback}
              aria-pressed={isSelected}
            >
              {option}
              {showFeedback && isSelected && (isCorrect ? ' ✓' : ' ✗')}
            </button>
          );
        })}
      </div>
      {showFeedback && selected && (
        <p className="quiz-feedback" role="status">
          {selected.toLowerCase().trim() === card.english.toLowerCase().trim()
            ? 'Correct! ✓'
            : `Wrong — the answer was: ${card.english}`}
        </p>
      )}
    </div>
  );
}

function FillInBlankQuestion({ card, onAnswer }: { card: Flashcard; onAnswer: (correct: boolean) => void }) {
  const [input, setInput] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (showFeedback || !input.trim()) return;
    const isCorrect = input.trim().toLowerCase() === card.english.toLowerCase().trim();
    setShowFeedback(true);
    setTimeout(() => onAnswer(isCorrect), 1500);
  };

  return (
    <div className="quiz-question">
      <h2 className="quiz-spanish-word">{card.spanish}</h2>
      <p className="quiz-prompt">Type the English translation:</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="quiz-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={showFeedback}
          placeholder="Enter your answer..."
          aria-label="English translation"
          autoFocus
        />
        <button type="submit" className="quiz-submit" disabled={showFeedback || !input.trim()}>
          Check Answer
        </button>
      </form>
      {showFeedback && (
        <p className={`quiz-feedback ${input.trim().toLowerCase() === card.english.toLowerCase().trim() ? 'correct' : 'incorrect'}`} role="status">
          {input.trim().toLowerCase() === card.english.toLowerCase().trim()
            ? 'Correct! ✓'
            : `Wrong — the answer was: ${card.english}`}
        </p>
      )}
    </div>
  );
}

function QuizPage() {
  const { category, quizType } = useParams<{ category: string; quizType: string }>();
  const navigate = useNavigate();
  const { recordQuiz } = useStats();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [finalResults, setFinalResults] = useState<{ correct: number; incorrect: number } | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const categoryCards = useMemo(() => {
    if (!category || !isValidCategory(category)) return [];
    return flashcards.filter(card => card.category === category);
  }, [category]);

  const isValidQuizType = (type: string): type is QuizType =>
    type === 'multiple-choice' || type === 'fill-in-blank';

  useEffect(() => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setFinalResults(null);
    setIsComplete(false);
  }, [category, quizType]);

  const handleAnswer = (correct: boolean) => {
    const newCorrect = correct ? correctCount + 1 : correctCount;
    const newIncorrect = correct ? incorrectCount : incorrectCount + 1;

    if (correct) {
      setCorrectCount(c => c + 1);
    } else {
      setIncorrectCount(c => c + 1);
    }

    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setFinalResults({ correct: newCorrect, incorrect: newIncorrect });
      if (category && isValidCategory(category)) {
        recordQuiz(category, newCorrect, newIncorrect);
      }
      setIsComplete(true);
    }
  };

  const handleBackToHome = () => {
    navigate(ROUTES.HOME);
  };

  if (!category || !isValidCategory(category) || !quizType || !isValidQuizType(quizType) || categoryCards.length === 0) {
    return (
      <div className="quiz-page">
        <ErrorScreen message="Quiz not found. Please select a valid category and quiz type." onBack={handleBackToHome} />
      </div>
    );
  }

  if (isComplete && finalResults) {
    const { correct } = finalResults;
    const total = categoryCards.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    return (
      <div className="quiz-page">
        <div className="quiz-completion">
          <h2>Quiz Complete! 🎉</h2>
          <p>You got {correct} out of {total} correct.</p>
          <p className="quiz-accuracy">Accuracy: {accuracy}%</p>
          <button className="action-button" onClick={handleBackToHome}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const currentCard = categoryCards[currentIndex];
  const progress = ((currentIndex + 1) / categoryCards.length) * 100;

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <BackButton label="← Back" />
        <div className="quiz-progress">
          Question {currentIndex + 1} of {categoryCards.length}
        </div>
      </div>
      <div className="progress-bar-container" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      {quizType === 'multiple-choice' ? (
        <MultipleChoiceQuestion card={currentCard} onAnswer={handleAnswer} />
      ) : (
        <FillInBlankQuestion card={currentCard} onAnswer={handleAnswer} />
      )}
    </div>
  );
}

export default QuizPage;
