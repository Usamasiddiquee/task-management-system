import { useState } from "react";
import { Link } from "react-router-dom";
import FormInput from "../common/FormInput";
import useAuth from "../../hooks/useAuth";
import { TASK_PRIORITY, TASK_STATUS } from "../../config/constants";
import { validateTask } from "../../utils/validation";

const emptyTask = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  due_date: "",
};

// Used by both Add Task and Edit Task pages.
// initialValues: pass an existing task when editing.
// users: list of users for the "Task Owner" dropdown (admin only).
function TaskForm({ initialValues, onSubmit, submitting = false, submitLabel = "Save Task", users = [] }) {
  const { user, isAdmin } = useAuth();
  const [values, setValues] = useState({ ...emptyTask, user_id: user.id, ...initialValues });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear the error while typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateTask(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Send only the fields the API needs
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status,
      priority: values.priority,
      due_date: values.due_date,
      user_id: Number(values.user_id),
    });
  };

  const ownerOptions = users.length
    ? users.map((u) => ({ value: u.id, label: `${u.name} (${u.email})` }))
    : [{ value: user.id, label: user.name }];

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row">
        <div className="col-12">
          <FormInput label="Title" name="title" placeholder="Enter task title" value={values.title} onChange={handleChange} error={errors.title} />
        </div>
        <div className="col-12">
          <FormInput label="Description" name="description" as="textarea" placeholder="Describe the task (optional)" value={values.description} onChange={handleChange} error={errors.description} />
        </div>
        <div className="col-md-6">
          <FormInput label="Status" name="status" as="select" options={TASK_STATUS} value={values.status} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <FormInput label="Priority" name="priority" as="select" options={TASK_PRIORITY} value={values.priority} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <FormInput label="Due Date" name="due_date" type="date" value={values.due_date} onChange={handleChange} error={errors.due_date} />
        </div>

        {/* Only the admin can pick the task owner */}
        {isAdmin && (
          <div className="col-md-6">
            <FormInput label="Task Owner" name="user_id" as="select" options={ownerOptions} value={values.user_id} onChange={handleChange} error={errors.user_id} />
          </div>
        )}
      </div>

      <div className="d-flex justify-content-end gap-2 mt-2">
        <Link to="/tasks" className="btn btn-outline-secondary">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting && <span className="spinner-border spinner-border-sm me-2"></span>}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
