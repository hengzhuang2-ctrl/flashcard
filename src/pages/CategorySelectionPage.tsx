import { useNavigate } from 'react-router-dom';
import { categories } from '../data/flashcards';
import { ROUTES } from '../constants/routes';
import { getCategoryDisplayName } from '../utils/categoryUtils';
import BackButton from '../components/BackButton';
import './CategorySelectionPage.css';

function CategorySelectionPage() {
  const navigate = useNavigate();

  const handleCategorySelect = (category: string) => {
    navigate(ROUTES.STUDY_CATEGORY(category));
  };

  return (
    <div className="category-selection-page">
      <h1>Study Mode</h1>
      <p className="subtitle">Select a category to begin:</p>
      
      <nav className="category-list" aria-label="Category selection">
        {categories.map((category) => (
          <button
            key={category}
            className="category-button"
            onClick={() => handleCategorySelect(category)}
            aria-label={`Select ${getCategoryDisplayName(category)} category`}
          >
            {getCategoryDisplayName(category)}
          </button>
        ))}
      </nav>

      <BackButton label="← Back to Home" />
    </div>
  );
}

export default CategorySelectionPage;
