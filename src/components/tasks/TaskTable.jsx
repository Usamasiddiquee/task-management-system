import { Link } from "react-router-dom";
import { PriorityBadge } from "../common/StatusBadge";
import { TASK_STATUS } from "../../config/constants";
import { formatDate, isOverdue } from "../../utils/dateFormatter";

// showOwner: true for admin (adds the owner column)
function TaskTable({ tasks, showOwner, onView, onDelete, onStatusChange }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Task</th>
            {showOwner && <th>Owner</th>}
            <th>Priority</th>
            <th>Status</th>
            <th>Due Date</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const overdue = isOverdue(task.due_date, task.status);

            return (
              <tr key={task.id}>
                <td>
                  <Link to={`/tasks/view/${task.id}`} className="task-title">
                    {task.title}
                  </Link>
                  <div className="task-desc small text-muted">{task.description}</div>
                </td>

                {showOwner && (
                  <td>
                    <div className="fw-semibold">{task.owner_name}</div>
                    <small className="text-muted">{task.owner_email}</small>
                  </td>
                )}

                <td>
                  <PriorityBadge priority={task.priority} />
                </td>

                {/* Change the status directly from the table */}
                <td>
                  <select
                    className={`form-select form-select-sm status-select status-${task.status}`}
                    value={task.status}
                    onChange={(e) => onStatusChange(task, e.target.value)}
                  >
                    {TASK_STATUS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </td>

                <td className={`text-nowrap ${overdue ? "text-danger fw-semibold" : ""}`}>
                  {formatDate(task.due_date)}
                  {overdue && <span className="badge bg-danger-subtle text-danger-emphasis ms-2">Overdue</span>}
                </td>

                <td className="text-end text-nowrap">
                  <button className="btn btn-sm btn-light me-1" title="Quick view" onClick={() => onView(task)}>
                    <i className="fa-solid fa-eye"></i>
                  </button>
                  <Link to={`/tasks/edit/${task.id}`} className="btn btn-sm btn-light me-1" title="Edit">
                    <i className="fa-solid fa-pen"></i>
                  </Link>
                  <button className="btn btn-sm btn-light text-danger" title="Delete" onClick={() => onDelete(task)}>
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
