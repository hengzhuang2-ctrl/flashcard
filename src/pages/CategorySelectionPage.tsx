import { useNavigate, useLocation } from 'react-router-dom'
import { categories } from '../data/flashcards'
import './CategorySelectionPage.css'

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz';
}

function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleCategorySelect = (category: string) => {
    if (mode === 'study') {
      navigate(`/study/${category}`)
    } else {
      // Will be implemented in Phase 4
      navigate(`/quiz/${category}`)
    }
  }

  const getCategoryDisplayName = (category: string): string => {
    return category.charAt(0).toUpperCase() + category.slice(1)
  }

  return (
    <div className="category-selection-page">
      <h1>{mode === 'study' ? 'Study Mode' : 'Quiz Mode'}</h1>
      <p className="subtitle">Select a category to begin:</p>
      
      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category}
            className="category-button"
            onClick={() => handleCategorySelect(category)}
          >
            {getCategoryDisplayName(category)}
          </button>
        ))}
      </div>

      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>
    </div>
  )
}

export default CategorySelectionPage
