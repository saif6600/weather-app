/**
 * ErrorMessage.jsx
 * ────────────────
 * Displays a friendly error state.
 * Props:
 *   message: string
 *   onRetry?: () => void
 */

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-wrapper" role="alert">
      <div className="error-icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <p className="error-title">Oops, something went wrong</p>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
