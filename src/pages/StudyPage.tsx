import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { flashcards, Flashcard, Category } from '../data/flashcards'
import FlashcardComponent from '../components/Flashcard'
import './StudyPage.css'

function StudyPage() {
  const { category } = useParams<{ category: Category }>()
  const navigate = useNavigate()
  
  const [categoryCards, setCategoryCards] = useState<Flashcard[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wrongCards, setWrongCards] = useState<Flashcard[]>([])
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (category) {
      const filtered = flashcards.filter(card => card.category === category)
      setCategoryCards(filtered)
      setCurrentIndex(0)
      setWrongCards([])
      setIsComplete(false)
    }
  }, [category])

  const handleAnswer = (isCorrect: boolean) => {
    const currentCard = categoryCards[currentIndex]
    
    if (!isCorrect) {
      setWrongCards(prev => [...prev, currentCard])
    }

    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setIsComplete(true)
    }
  }

  const handleBackToHome = () => {
    navigate('/')
  }

  if (!category || categoryCards.length === 0) {
    return (
      <div className="study-page">
        <p>Category not found</p>
        <button onClick={handleBackToHome}>Back to Home</button>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="study-page">
        <div className="completion-message">
          <h2>Study Session Complete! 🎉</h2>
          <p>You've reviewed all {categoryCards.length} cards in the {category} category.</p>
          {wrongCards.length > 0 && (
            <p className="wrong-count">
              You got {wrongCards.length} card{wrongCards.length !== 1 ? 's' : ''} wrong.
            </p>
          )}
          <div className="completion-actions">
            <button className="action-button" onClick={handleBackToHome}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentCard = categoryCards[currentIndex]
  const progress = ((currentIndex + 1) / categoryCards.length) * 100

  return (
    <div className="study-page">
      <div className="study-header">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back
        </button>
        <div className="progress-info">
          Card {currentIndex + 1} of {categoryCards.length}
        </div>
      </div>
      
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="flashcard-container">
        <FlashcardComponent
          card={currentCard}
          onAnswer={handleAnswer}
        />
      </div>
    </div>
  )
}

export default StudyPage
