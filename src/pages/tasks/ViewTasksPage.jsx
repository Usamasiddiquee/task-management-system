import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Breadcrumb from "../../components/common/Breadcrumb";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";
import Pagination from "../../components/common/Pagination";
import { TableSkeleton } from "../../components/common/Loader";
import TaskFilters from "../../components/tasks/TaskFilters";
import TaskTable from "../../components/tasks/TaskTable";
import TaskModal from "../../components/tasks/TaskModal";
import useAuth from "../../hooks/useAuth";
import useTasks from "../../hooks/useTasks";
import useUsers from "../../hooks/useUsers";
import { PAGE_SIZE } from "../../config/constants";
import { confirmDelete, showError, showToast } from "../../utils/sweetAlert";

const emptyFilters = { search: "", status: "", priority: "", user_id: "" };

function ViewTasksPage() {
  const { isAdmin } = useAuth();
  const { tasks, loading, error, loadTasks, removeTask, changeStatus } = useTasks();
  const { users } = useUsers(isAdmin); // users are needed only for the admin filter
  const [searchParams] = useSearchParams(); // /tasks?user=3 (link from the Users page)

  const [filters, setFilters] = useState({ ...emptyFilters, user_id: searchParams.get("user") || "" });
  const [page, setPage] = useState(1);
  const [selectedTask, setSelectedTask] = useState(null); // task shown in the modal

  const handleFilterChange = (name, value) => {
    setFilters({ ...filters, [name]: value });
    setPage(1);
  };

  const handleReset = () => {
    setFilters(emptyFilters);
    setPage(1);
  };

  const handleDelete = async (task) => {
    const confirmed = await confirmDelete(task.title);
    if (!confirmed) return;
    try {
      await removeTask(task.id);
      showToast("success", "Task deleted");
    } catch (err) {
      showError("Delete failed", err.message);
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      await changeStatus(task.id, status);
      showToast("success", "Status updated");
    } catch (err) {
      showError("Update failed", err.message);
    }
  };

  // Search + filters
  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(filters.search.toLowerCase()) &&
      (!filters.status || task.status === filters.status) &&
      (!filters.priority || task.priority === filters.priority) &&
      (!filters.user_id || task.user_id === Number(filters.user_id))
  );

  // Pagination
  const totalPages = Math.ceil(filteredTasks.length / PAGE_SIZE);
  const currentPage = Math.min(page, totalPages || 1);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageTasks = filteredTasks.slice(startIndex, startIndex + PAGE_SIZE);

  let content;
  if (loading) {
    content = <TableSkeleton rows={PAGE_SIZE} columns={isAdmin ? 6 : 5} />;
  } else if (error) {
    content = <ErrorState message={error} onRetry={loadTasks} />;
  } else if (filteredTasks.length === 0) {
    content = (
      <EmptyState
        icon="fa-clipboard-list"
        title="No tasks found"
        message={tasks.length === 0 ? "You have no tasks yet." : "Try changing your search or filters."}
      >
        {tasks.length === 0 && (
          <Link to="/tasks/add" className="btn btn-primary">
            Add your first task
          </Link>
        )}
      </EmptyState>
    );
  } else {
    content = (
      <TaskTable
        tasks={pageTasks}
        showOwner={isAdmin}
        onView={setSelectedTask}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    );
  }

  return (
    <>
      <Breadcrumb title="Manage Tasks" items={[{ label: "Tasks" }]} />

      <div className="card">
        <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">
          <h5 className="mb-0">{isAdmin ? "All Tasks" : "My Tasks"}</h5>
          <Link to="/tasks/add" className="btn btn-primary">
            <i className="fa-solid fa-plus me-2"></i>Add Task
          </Link>
        </div>

        <div className="card-body border-bottom">
          <TaskFilters filters={filters} onChange={handleFilterChange} onReset={handleReset} users={users} />
        </div>

        {content}

        {!loading && !error && filteredTasks.length > 0 && (
          <div className="card-footer d-flex flex-wrap justify-content-between align-items-center gap-2">
            <small className="text-muted">
              Showing {startIndex + 1}-{startIndex + pageTasks.length} of {filteredTasks.length} tasks
            </small>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </div>

      <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
    </>
  );
}

export default ViewTasksPage;
