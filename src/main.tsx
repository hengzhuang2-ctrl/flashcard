import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { WrongCardsProvider } from './context/WrongCardsContext';
import { StatsProvider } from './context/StatsContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StatsProvider>
      <WrongCardsProvider>
        <App />
      </WrongCardsProvider>
    </StatsProvider>
  </React.StrictMode>,
);
