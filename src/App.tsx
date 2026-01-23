import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CategorySelectionPage from './pages/CategorySelectionPage'
import StudyPage from './pages/StudyPage'
import StatsPage from './pages/StatsPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/study" element={<CategorySelectionPage mode="study" />} />
        <Route path="/study/:category" element={<StudyPage />} />
        <Route path="/quiz" element={<CategorySelectionPage mode="quiz" />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </Router>
  )
}

export default App
