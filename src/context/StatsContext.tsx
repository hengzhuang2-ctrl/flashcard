import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { Category } from '../data/flashcards';

const STATS_STORAGE_KEY = 'spanish-flashcards-stats';

export interface CategoryStats {
  studied: number;
  correct: number;
  incorrect: number;
}

export interface Stats {
  [key: string]: CategoryStats;
}

interface StatsContextType {
  stats: Stats;
  recordStudy: (category: Category, correct: number, incorrect: number) => void;
  recordQuiz: (category: Category, correct: number, incorrect: number) => void;
  resetStats: () => void;
}

const defaultStats: Stats = {
  animals: { studied: 0, correct: 0, incorrect: 0 },
  food: { studied: 0, correct: 0, incorrect: 0 },
  verbs: { studied: 0, correct: 0, incorrect: 0 },
};

function loadStats(): Stats {
  try {
    const stored = localStorage.getItem(STATS_STORAGE_KEY);
    if (stored) {
      return { ...defaultStats, ...JSON.parse(stored) };
    }
  } catch {
    // Ignore parse errors
  }
  return { ...defaultStats };
}

function saveStats(stats: Stats) {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage errors
  }
}

const StatsContext = createContext<StatsContextType | null>(null);

export function StatsProvider({ children }: { children: ReactNode }) {
  const [stats, setStats] = useState<Stats>(loadStats);

  useEffect(() => {
    saveStats(stats);
  }, [stats]);

  const recordStudy = useCallback((category: Category, correct: number, incorrect: number) => {
    setStats(prev => {
      const cat = prev[category] || { studied: 0, correct: 0, incorrect: 0 };
      return {
        ...prev,
        [category]: {
          studied: cat.studied + correct + incorrect,
          correct: cat.correct + correct,
          incorrect: cat.incorrect + incorrect,
        },
      };
    });
  }, []);

  const recordQuiz = useCallback((category: Category, correct: number, incorrect: number) => {
    setStats(prev => {
      const cat = prev[category] || { studied: 0, correct: 0, incorrect: 0 };
      return {
        ...prev,
        [category]: {
          studied: cat.studied + correct + incorrect,
          correct: cat.correct + correct,
          incorrect: cat.incorrect + incorrect,
        },
      };
    });
  }, []);

  const resetStats = useCallback(() => {
    setStats({ ...defaultStats });
  }, []);

  return (
    <StatsContext.Provider value={{ stats, recordStudy, recordQuiz, resetStats }}>
      {children}
    </StatsContext.Provider>
  );
}

export function useStats() {
  const context = useContext(StatsContext);
  if (!context) {
    throw new Error('useStats must be used within StatsProvider');
  }
  return context;
}
