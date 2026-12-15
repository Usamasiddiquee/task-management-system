import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import TaskForm from "../../components/tasks/TaskForm";
import useAuth from "../../hooks/useAuth";
import useTasks from "../../hooks/useTasks";
import useUsers from "../../hooks/useUsers";
import { showError, showToast } from "../../utils/sweetAlert";

function AddTaskPage() {
  const { isAdmin } = useAuth();
  const { addTask } = useTasks();
  const { users } = useUsers(isAdmin);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await addTask(values);
      showToast("success", "Task created successfully");
      navigate("/tasks");
    } catch (err) {
      showError("Could not create task", err.message);
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb title="Add Task" items={[{ label: "Tasks", to: "/tasks" }, { label: "Add" }]} />
      <div className="card">
        <div className="card-body">
          <TaskForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Task" users={users} />
        </div>
      </div>
    </>
  );
}

export default AddTaskPage;
