import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import './BackButton.css';

interface BackButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

/**
 * Reusable back button component
 * Provides consistent navigation behavior across the app
 */
function BackButton({ 
  to = ROUTES.HOME, 
  label = '← Back', 
  className = '' 
}: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <button
      className={`back-button ${className}`}
      onClick={() => navigate(to)}
      aria-label={`Navigate back to ${to === ROUTES.HOME ? 'home' : 'previous page'}`}
    >
      {label}
    </button>
  );
}

export default BackButton;
