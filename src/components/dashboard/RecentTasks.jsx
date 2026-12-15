import { Link } from "react-router-dom";
import StatusBadge, { PriorityBadge } from "../common/StatusBadge";
import EmptyState from "../common/EmptyState";
import { TableSkeleton } from "../common/Loader";
import { formatDate } from "../../utils/dateFormatter";

// Shows the 5 newest tasks
function RecentTasks({ tasks, loading }) {
  const recent = [...tasks]
    .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id)
    .slice(0, 5);

  let content;
  if (loading) {
    content = <TableSkeleton rows={5} columns={3} />;
  } else if (recent.length === 0) {
    content = <EmptyState icon="fa-clipboard-list" title="No tasks yet" message="Create your first task to see it here." />;
  } else {
    content = (
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((task) => (
              <tr key={task.id}>
                <td>
                  <Link to={`/tasks/view/${task.id}`} className="task-title">
                    {task.title}
                  </Link>
                </td>
                <td>
                  <PriorityBadge priority={task.priority} />
                </td>
                <td>
                  <StatusBadge status={task.status} />
                </td>
                <td className="text-nowrap">{formatDate(task.due_date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="card h-100">
      <div className="card-header d-flex justify-content-between align-items-center py-3">
        <h5 className="mb-0">Recent Tasks</h5>
        <Link to="/tasks" className="small">
          View all
        </Link>
      </div>
      {content}
    </div>
  );
}

export default RecentTasks;
