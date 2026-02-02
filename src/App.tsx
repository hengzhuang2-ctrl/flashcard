import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyPage from './pages/StudyPage';
import RedoPage from './pages/RedoPage';
import QuizSelectionPage from './pages/QuizSelectionPage';
import QuizPage from './pages/QuizPage';
import StatsPage from './pages/StatsPage';
import { ROUTES } from './constants/routes';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.STUDY} element={<CategorySelectionPage />} />
        <Route path={`${ROUTES.STUDY}/:category`} element={<StudyPage />} />
        <Route path={ROUTES.REDO} element={<RedoPage />} />
        <Route path={ROUTES.QUIZ} element={<QuizSelectionPage />} />
        <Route path={`${ROUTES.QUIZ}/:category/:quizType`} element={<QuizPage />} />
        <Route path={ROUTES.STATS} element={<StatsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
