import BackButton from './BackButton';
import './ErrorScreen.css';

interface ErrorScreenProps {
  message: string;
  onBack?: () => void;
}

/**
 * Displays error messages with navigation option
 */
function ErrorScreen({ message, onBack }: ErrorScreenProps) {
  return (
    <div className="error-screen">
      <div className="error-message">
        <h2>Oops!</h2>
        <p>{message}</p>
        {onBack ? (
          <button className="error-button" onClick={onBack}>
            Go Back
          </button>
        ) : (
          <BackButton label="Back to Home" />
        )}
      </div>
    </div>
  );
}

export default ErrorScreen;
