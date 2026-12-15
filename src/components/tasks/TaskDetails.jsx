import StatusBadge, { PriorityBadge } from "../common/StatusBadge";
import { formatDate, isOverdue } from "../../utils/dateFormatter";

// Task information grid (used in the quick-view modal and the details page)
function TaskDetails({ task }) {
  const overdue = isOverdue(task.due_date, task.status);

  return (
    <>
      <p className="mb-4">{task.description || "No description added."}</p>

      <div className="row g-3">
        <div className="col-6">
          <div className="detail-label">Status</div>
          <StatusBadge status={task.status} />
        </div>
        <div className="col-6">
          <div className="detail-label">Priority</div>
          <PriorityBadge priority={task.priority} />
        </div>
        <div className="col-6">
          <div className="detail-label">Due Date</div>
          <span className={overdue ? "text-danger fw-semibold" : ""}>
            {formatDate(task.due_date)} {overdue && "(Overdue)"}
          </span>
        </div>
        <div className="col-6">
          <div className="detail-label">Created</div>
          {formatDate(task.created_at)}
        </div>
        <div className="col-12">
          <div className="detail-label">Task Owner</div>
          <span className="fw-semibold">{task.owner_name}</span>
          <span className="text-muted"> ({task.owner_email})</span>
        </div>
      </div>
    </>
  );
}

export default TaskDetails;
