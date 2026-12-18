
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container" role="alert">
      <span>⚠️</span>
      <h3>Something went wrong</h3>
      <p>{message}</p>

      {onRetry && (
        <button
          type="button"
          className="primary-btn"
          onClick={onRetry}
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export { ErrorMessage };
