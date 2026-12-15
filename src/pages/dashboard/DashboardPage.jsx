import Breadcrumb from "../../components/common/Breadcrumb";
import ErrorState from "../../components/common/ErrorState";
import { CardSkeleton } from "../../components/common/Loader";
import StatCard from "../../components/dashboard/StatCard";
import RecentTasks from "../../components/dashboard/RecentTasks";
import useAuth from "../../hooks/useAuth";
import useTasks from "../../hooks/useTasks";
import { isOverdue } from "../../utils/dateFormatter";

function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const { tasks, loading, error, loadTasks } = useTasks();

  if (error) {
    return <ErrorState message={error} onRetry={loadTasks} />;
  }

  // Stats are calculated from the task list, so they update when tasks change
  const countByStatus = (status) => tasks.filter((task) => task.status === status).length;
  const total = tasks.length;
  const todo = countByStatus("todo");
  const inProgress = countByStatus("in-progress");
  const done = countByStatus("done");
  const overdue = tasks.filter((task) => isOverdue(task.due_date, task.status)).length;
  const percentOf = (count) => (total ? Math.round((count / total) * 100) : 0);

  const cards = [
    { title: "Total Tasks", value: total, icon: "fa-list-check", color: "primary" },
    { title: "To Do", value: todo, icon: "fa-clipboard-list", color: "secondary" },
    { title: "In Progress", value: inProgress, icon: "fa-spinner", color: "info" },
    { title: "Completed", value: done, icon: "fa-circle-check", color: "success" },
    { title: "Overdue", value: overdue, icon: "fa-triangle-exclamation", color: "danger" },
  ];

  const progressRows = [
    { label: "To Do", count: todo, color: "secondary" },
    { label: "In Progress", count: inProgress, color: "info" },
    { label: "Done", count: done, color: "success" },
  ];

  return (
    <>
      <Breadcrumb title="Dashboard" />

      <div className="welcome-banner p-4 mb-4">
        <h4 className="mb-1">Welcome back, {user.name}</h4>
        <p className="mb-0">
          {isAdmin ? "You are viewing tasks from all users." : "Here is an overview of your tasks."}
        </p>
      </div>

      {/* Summary cards */}
      <div className="row g-3 mb-4">
        {cards.map((card) => (
          <div className="col-sm-6 col-lg-4 col-xl" key={card.title}>
            {loading ? <CardSkeleton /> : <StatCard {...card} />}
          </div>
        ))}
      </div>

      <div className="row g-3">
        {/* Progress overview */}
        <div className="col-lg-5">
          <div className="card h-100">
            <div className="card-header py-3">
              <h5 className="mb-0">Task Progress Overview</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <CardSkeleton />
              ) : (
                <>
                  <div className="d-flex justify-content-between mb-1">
                    <span className="fw-semibold">Overall completion</span>
                    <span className="fw-semibold">{percentOf(done)}%</span>
                  </div>
                  <progress className="task-progress task-progress-primary mb-4" value={percentOf(done)} max="100"></progress>

                  {progressRows.map((row) => (
                    <div className="mb-3" key={row.label}>
                      <div className="d-flex justify-content-between small mb-1">
                        <span>{row.label}</span>
                        <span className="text-muted">
                          {row.count} task{row.count === 1 ? "" : "s"} ({percentOf(row.count)}%)
                        </span>
                      </div>
                      <progress className={`task-progress task-progress-${row.color}`} value={percentOf(row.count)} max="100"></progress>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Recent tasks */}
        <div className="col-lg-7">
          <RecentTasks tasks={tasks} loading={loading} />
        </div>
      </div>
    </>
  );
}

export default DashboardPage;
