import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { useWrongCards } from '../context/WrongCardsContext';
import './HomePage.css';

function HomePage() {
  const { wrongCards } = useWrongCards();
  const hasWrongCards = wrongCards.length > 0;

  return (
    <div className="home-page">
      <h1>Spanish Flashcards</h1>
      <p className="welcome-message">
        Welcome! Choose a mode to start learning Spanish vocabulary.
      </p>

      {hasWrongCards && (
        <div className="redo-banner">
          <Link to={ROUTES.REDO} className="nav-button redo-button" aria-label="Redo wrong cards">
            🔄 Redo Wrong Cards ({wrongCards.length})
          </Link>
        </div>
      )}

      <nav className="navigation-buttons" aria-label="Main navigation">
        <Link to={ROUTES.STUDY} className="nav-button" aria-label="Go to Study Mode">
          Study Mode
        </Link>
        <Link to={ROUTES.QUIZ} className="nav-button" aria-label="Go to Quiz Mode">
          Quiz Mode
        </Link>
        <Link to={ROUTES.STATS} className="nav-button" aria-label="Go to Statistics Page">
          Stats Page
        </Link>
      </nav>
    </div>
  );
}

export default HomePage;
