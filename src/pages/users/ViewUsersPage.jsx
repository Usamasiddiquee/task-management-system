import { Link } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import ErrorState from "../../components/common/ErrorState";
import { RoleBadge } from "../../components/common/StatusBadge";
import { TableSkeleton } from "../../components/common/Loader";
import StatCard from "../../components/dashboard/StatCard";
import useTasks from "../../hooks/useTasks";
import useUsers from "../../hooks/useUsers";
import { formatDate, isOverdue } from "../../utils/dateFormatter";

// Admin only: registered users + task statistics per user
function ViewUsersPage() {
  const { users, loading, error } = useUsers();
  const { tasks } = useTasks();

  const rows = users.map((user) => {
    const userTasks = tasks.filter((task) => task.user_id === user.id);
    return {
      ...user,
      total: userTasks.length,
      todo: userTasks.filter((t) => t.status === "todo").length,
      inProgress: userTasks.filter((t) => t.status === "in-progress").length,
      done: userTasks.filter((t) => t.status === "done").length,
      overdue: userTasks.filter((t) => isOverdue(t.due_date, t.status)).length,
    };
  });

  const adminCount = users.filter((u) => u.role === "admin").length;

  let content;
  if (loading) {
    content = <TableSkeleton rows={4} columns={7} />;
  } else if (error) {
    content = <ErrorState message={error} />;
  } else {
    content = (
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Joined</th>
              <th className="text-center">Total</th>
              <th className="text-center">To Do</th>
              <th className="text-center">In Progress</th>
              <th className="text-center">Done</th>
              <th className="text-center">Overdue</th>
              <th className="text-end">Tasks</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <span className="avatar">{row.name.charAt(0)}</span>
                    <div>
                      <div className="fw-semibold">{row.name}</div>
                      <small className="text-muted">{row.email}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <RoleBadge role={row.role} />
                </td>
                <td className="text-nowrap">{formatDate(row.created_at)}</td>
                <td className="text-center fw-semibold">{row.total}</td>
                <td className="text-center">{row.todo}</td>
                <td className="text-center">{row.inProgress}</td>
                <td className="text-center">{row.done}</td>
                <td className={`text-center ${row.overdue > 0 ? "text-danger fw-semibold" : ""}`}>{row.overdue}</td>
                <td className="text-end">
                  <Link to={`/tasks?user=${row.id}`} className="btn btn-sm btn-light">
                    View tasks
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb title="Users" items={[{ label: "Users" }]} />

      <div className="row g-3 mb-4">
        <div className="col-sm-4">
          <StatCard title="Registered Users" value={users.length} icon="fa-users" color="primary" />
        </div>
        <div className="col-sm-4">
          <StatCard title="Admins" value={adminCount} icon="fa-user-shield" color="danger" />
        </div>
        <div className="col-sm-4">
          <StatCard title="Regular Users" value={users.length - adminCount} icon="fa-user" color="info" />
        </div>
      </div>

      <div className="card">
        <div className="card-header py-3">
          <h5 className="mb-0">Registered Users</h5>
        </div>
        {content}
      </div>
    </>
  );
}

export default ViewUsersPage;
