import { useStats } from '../context/StatsContext';
import { getCategoryDisplayName } from '../utils/categoryUtils';
import BackButton from '../components/BackButton';
import './StatsPage.css';

function StatsPage() {
  const { stats, resetStats } = useStats();

  const totalStudied = Object.values(stats).reduce((sum, cat) => sum + cat.studied, 0);
  const totalCorrect = Object.values(stats).reduce((sum, cat) => sum + cat.correct, 0);
  const totalIncorrect = Object.values(stats).reduce((sum, cat) => sum + cat.incorrect, 0);
  const overallAccuracy = totalStudied > 0 ? Math.round((totalCorrect / totalStudied) * 100) : 0;

  return (
    <div className="stats-page">
      <h1>Statistics</h1>

      <div className="stats-summary">
        <div className="stat-card">
          <h2>{totalStudied}</h2>
          <p>Total Cards Studied</p>
        </div>
        <div className="stat-card">
          <h2>{totalCorrect}</h2>
          <p>Correct Answers</p>
        </div>
        <div className="stat-card">
          <h2>{totalIncorrect}</h2>
          <p>Incorrect Answers</p>
        </div>
        <div className="stat-card highlight">
          <h2>{overallAccuracy}%</h2>
          <p>Overall Accuracy</p>
        </div>
      </div>

      <section className="stats-by-category">
        <h2>Breakdown by Category</h2>
        <div className="category-stats">
          {Object.entries(stats).map(([category, categoryStats]) => {
            const accuracy = categoryStats.studied > 0
              ? Math.round((categoryStats.correct / categoryStats.studied) * 100)
              : 0;

            return (
              <div key={category} className="category-stat-card">
                <h3>{getCategoryDisplayName(category)}</h3>
                <p>Studied: {categoryStats.studied}</p>
                <p>Correct: {categoryStats.correct}</p>
                <p>Incorrect: {categoryStats.incorrect}</p>
                <p className="category-accuracy">{accuracy}% correct</p>
              </div>
            );
          })}
        </div>
      </section>

      <button className="reset-stats-button" onClick={resetStats} aria-label="Reset all statistics">
        Reset Statistics
      </button>

      <BackButton label="← Back to Home" />
    </div>
  );
}

export default StatsPage;
