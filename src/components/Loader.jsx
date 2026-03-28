/**
 * Loader.jsx
 * ──────────
 * Animated spinner with optional message.
 * Props:
 *   message?: string
 */

export default function Loader({ message = 'Fetching weather…' }) {
  return (
    <div className="loader-wrapper" role="status" aria-live="polite">
      <div className="loader-spinner" aria-hidden="true">
        <div className="spinner-ring" />
        <div className="spinner-ring spinner-ring--delay" />
      </div>
      <p className="loader-message">{message}</p>
    </div>
  );
}
