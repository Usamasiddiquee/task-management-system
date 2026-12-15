import { Link, useParams } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import ErrorState from "../../components/common/ErrorState";
import Loader from "../../components/common/Loader";
import TaskDetails from "../../components/tasks/TaskDetails";
import useTask from "../../hooks/useTask";

function TaskDetailsPage() {
  const { id } = useParams();
  const { task, loading, error, reload } = useTask(id);

  let content;
  if (loading) content = <Loader text="Loading task..." />;
  else if (error) content = <ErrorState message={error} onRetry={reload} />;
  else if (task) {
    content = (
      <>
        <div className="card-header py-3">
          <h5 className="mb-0">{task.title}</h5>
        </div>
        <div className="card-body">
          <TaskDetails task={task} />
        </div>
        <div className="card-footer d-flex justify-content-end gap-2">
          <Link to="/tasks" className="btn btn-outline-secondary">
            Back
          </Link>
          <Link to={`/tasks/edit/${task.id}`} className="btn btn-primary">
            <i className="fa-solid fa-pen me-2"></i>Edit Task
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Breadcrumb title="Task Details" items={[{ label: "Tasks", to: "/tasks" }, { label: "View" }]} />
      <div className="card">{content}</div>
    </>
  );
}

export default TaskDetailsPage;
