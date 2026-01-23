// Placeholder for Category Selection Page (will be implemented in Phase 2)
interface CategorySelectionPageProps {
  mode: 'study' | 'quiz';
}

function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  return (
    <div>
      <h1>Category Selection - {mode === 'study' ? 'Study Mode' : 'Quiz Mode'}</h1>
      <p>This page will be fully implemented in Phase 2</p>
    </div>
  )
}

export default CategorySelectionPage
