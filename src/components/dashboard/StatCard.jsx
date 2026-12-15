// color = Bootstrap colour name: primary, secondary, info, success, danger, warning
function StatCard({ title, value, icon, color = "primary" }) {
  return (
    <div className="card stat-card h-100">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <p className="mb-1 text-muted">{title}</p>
          <h3 className="mb-0">{value}</h3>
        </div>
        <span className={`stat-icon bg-${color}-subtle text-${color}`}>
          <i className={`fa-solid ${icon}`}></i>
        </span>
      </div>
    </div>
  );
}

export default StatCard;
