import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Flashcard } from '../data/flashcards';

interface WrongCardsContextType {
  wrongCards: Flashcard[];
  setWrongCards: (cards: Flashcard[]) => void;
  addWrongCards: (cards: Flashcard[]) => void;
  clearWrongCards: () => void;
}

const WrongCardsContext = createContext<WrongCardsContextType | null>(null);

export function WrongCardsProvider({ children }: { children: ReactNode }) {
  const [wrongCards, setWrongCardsState] = useState<Flashcard[]>([]);

  const setWrongCards = useCallback((cards: Flashcard[]) => {
    setWrongCardsState(cards);
  }, []);

  const addWrongCards = useCallback((cards: Flashcard[]) => {
    setWrongCardsState(prev => [...prev, ...cards]);
  }, []);

  const clearWrongCards = useCallback(() => {
    setWrongCardsState([]);
  }, []);

  return (
    <WrongCardsContext.Provider value={{
      wrongCards,
      setWrongCards,
      addWrongCards,
      clearWrongCards,
    }}>
      {children}
    </WrongCardsContext.Provider>
  );
}

export function useWrongCards() {
  const context = useContext(WrongCardsContext);
  if (!context) {
    throw new Error('useWrongCards must be used within WrongCardsProvider');
  }
  return context;
}
