import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import ErrorState from "../../components/common/ErrorState";
import Loader from "../../components/common/Loader";
import TaskForm from "../../components/tasks/TaskForm";
import useAuth from "../../hooks/useAuth";
import useTask from "../../hooks/useTask";
import useTasks from "../../hooks/useTasks";
import useUsers from "../../hooks/useUsers";
import { showError, showToast } from "../../utils/sweetAlert";

function EditTaskPage() {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const { task, loading, error, reload } = useTask(id);
  const { editTask } = useTasks();
  const { users } = useUsers(isAdmin);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await editTask(task.id, values);
      showToast("success", "Task updated successfully");
      navigate("/tasks");
    } catch (err) {
      showError("Could not update task", err.message);
      setSubmitting(false);
    }
  };

  let content;
  if (loading) content = <Loader text="Loading task..." />;
  else if (error) content = <ErrorState message={error} onRetry={reload} />;
  else if (task) {
    content = (
      <div className="card-body">
        <TaskForm initialValues={task} onSubmit={handleSubmit} submitting={submitting} submitLabel="Update Task" users={users} />
      </div>
    );
  }

  return (
    <>
      <Breadcrumb title="Edit Task" items={[{ label: "Tasks", to: "/tasks" }, { label: "Edit" }]} />
      <div className="card">{content}</div>
    </>
  );
}

export default EditTaskPage;
