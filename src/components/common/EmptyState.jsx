function EmptyState({ icon = "fa-folder-open", title = "No data found", message = "", children }) {
  return (
    <div className="text-center py-5 px-3">
      <i className={`fa-solid ${icon} state-icon text-muted mb-3`}></i>
      <h5>{title}</h5>
      {message && <p className="text-muted">{message}</p>}
      {children}
    </div>
  );
}   

export default EmptyState;
