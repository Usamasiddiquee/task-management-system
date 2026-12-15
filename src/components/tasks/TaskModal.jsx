import { Link } from "react-router-dom";
import TaskDetails from "./TaskDetails";

// Quick-view Bootstrap modal. Shown when "task" is not null.
function TaskModal({ task, onClose }) {
  if (!task) return null;

  return (
    <>
      <div className="modal d-block" tabIndex="-1" onClick={onClose}>
        <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{task.title}</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <TaskDetails task={task} />
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
                Close
              </button>
              <Link to={`/tasks/view/${task.id}`} className="btn btn-primary">
                Full details
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
}

export default TaskModal;
