import { TASK_PRIORITY, TASK_STATUS } from "../../config/constants";

// users is only passed for the admin (adds the "filter by user" dropdown)
function TaskFilters({ filters, onChange, onReset, users = [] }) {
  return (
    <div className="row g-2">
      <div className="col-md-4">
        <div className="input-group">
          <span className="input-group-text">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search by task title"
            value={filters.search}
            onChange={(e) => onChange("search", e.target.value)}
          />
        </div>
      </div>

      <div className="col-6 col-md">
        <select className="form-select" value={filters.status} onChange={(e) => onChange("status", e.target.value)}>
          <option value="">All Status</option>
          {TASK_STATUS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="col-6 col-md">
        <select className="form-select" value={filters.priority} onChange={(e) => onChange("priority", e.target.value)}>
          <option value="">All Priority</option>
          {TASK_PRIORITY.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {users.length > 0 && (
        <div className="col-6 col-md">
          <select className="form-select" value={filters.user_id} onChange={(e) => onChange("user_id", e.target.value)}>
            <option value="">All Users</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="col-6 col-md-auto">
        <button type="button" className="btn btn-outline-secondary w-100" onClick={onReset}>
          <i className="fa-solid fa-rotate-left me-1"></i>Reset
        </button>
      </div>
    </div>
  );
}

export default TaskFilters;
