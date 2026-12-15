function ErrorState({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="text-center py-5 px-3">
      <i className="fa-solid fa-circle-exclamation state-icon text-danger mb-3"></i>
      <h5>Could not load data</h5>
      <p className="text-muted">{message}</p>
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          <i className="fa-solid fa-rotate-right me-2"></i>Try again
        </button>
      )}
    </div>
  );
}

export default ErrorState;
