import { useEffect, useState } from "react";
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

import taskService from "../../services/taskService";

import { PAGE_SIZE } from "../../config/constants";

import {
    confirmDelete,
    showError,
    showToast
} from "../../utils/sweetAlert";

const emptyFilters = {
    search: "",
    status: "",
    priority: "",
    user_id: ""
};

function ViewTasksPage() {

    const { isAdmin } = useAuth();

    const { removeTask, changeStatus } = useTasks();

    const { users } = useUsers(isAdmin);

    const [searchParams] = useSearchParams();

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [filters, setFilters] = useState({
        ...emptyFilters,
        user_id: isAdmin
            ? searchParams.get("user") || ""
            : ""
    });

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        page: 1,
        total: 0,
        total_pages: 0,
        limit: PAGE_SIZE
    });

    const [selectedTask, setSelectedTask] = useState(null);

    const [refresh, setRefresh] = useState(0);

    // Fetch Tasks From PHP API

    useEffect(() => {

        let active = true;

        const fetchTasks = async () => {

            setLoading(true);
            setError("");

            try {

                const result = await taskService.getTasks({
                    ...filters,
                    page,
                    limit: PAGE_SIZE
                });

                if (active) {

                    setTasks(result.tasks);
                    setPagination(result.pagination);

                    if (result.pagination.page !== page) {
                        setPage(result.pagination.page);
                    }
                }

            } catch (err) {

                if (active) setError(err.message);

            } finally {

                if (active) setLoading(false);
            }
        };

        fetchTasks();

        return () => {
            active = false;
        };

    }, [page, filters, refresh]);

    // Reload Tasks

    const loadTasks = () => {

        setRefresh((previous) => previous + 1);
    };

    // Filters

    const handleFilterChange = (name, value) => {

        setFilters((previous) => ({
            ...previous,
            [name]: value
        }));

        setPage(1);
    };

    const handleReset = () => {

        setFilters(emptyFilters);
        setPage(1);
    };

    // Delete Task

    const handleDelete = async (task) => {

        const confirmed = await confirmDelete(task.title);

        if (!confirmed) return;

        try {

            await removeTask(task.id);

            loadTasks();

            showToast("success", "Task deleted");

        } catch (err) {

            showError("Delete failed", err.message);
        }
    };

    // Update Status

    const handleStatusChange = async (task, status) => {

        try {

            await changeStatus(task.id, status);

            loadTasks();

            showToast("success", "Status updated");

        } catch (err) {

            showError("Update failed", err.message);
        }
    };

    // Server-side Pagination

    const totalPages = pagination.total_pages;

    const currentPage = pagination.page;

    const startIndex = (currentPage - 1) * pagination.limit;

    const hasFilters = Object.values(filters).some(Boolean);

    let content;

    if (loading) {

        content = (
            <TableSkeleton
                rows={PAGE_SIZE}
                columns={isAdmin ? 6 : 5}
            />
        );

    } else if (error) {

        content = (
            <ErrorState
                message={error}
                onRetry={loadTasks}
            />
        );

    } else if (tasks.length === 0) {

        content = (

            <EmptyState
                icon="fa-clipboard-list"
                title="No tasks found"
                message={hasFilters
                    ? "Try changing your search or filters."
                    : "You have no tasks yet."
                }
            >

                {!hasFilters && (
                    <Link
                        to="/tasks/add"
                        className="btn btn-primary"
                    >
                        Add your first task
                    </Link>
                )}

            </EmptyState>
        );

    } else {

        content = (

            <TaskTable
                tasks={tasks}
                showOwner={isAdmin}
                onView={setSelectedTask}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
            />
        );
    }

    return (
        <>
            <Breadcrumb
                title="Manage Tasks"
                items={[{ label: "Tasks" }]}
            />

            <div className="card">

                <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">

                    <h5 className="mb-0">
                        {isAdmin ? "All Tasks" : "My Tasks"}
                    </h5>

                    <Link
                        to="/tasks/add"
                        className="btn btn-primary"
                    >
                        <i className="fa-solid fa-plus me-2"></i>
                        Add Task
                    </Link>

                </div>

                <div className="card-body border-bottom">

                    <TaskFilters
                        filters={filters}
                        onChange={handleFilterChange}
                        onReset={handleReset}
                        users={users}
                    />

                </div>

                {content}

                {!loading && !error && tasks.length > 0 && (

                    <div className="card-footer d-flex flex-wrap justify-content-between align-items-center gap-2">

                        <small className="text-muted">

                            Showing {startIndex + 1}-
                            {startIndex + tasks.length}
                            {" "}of {pagination.total} tasks

                        </small>

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={(nextPage) => {
                                if (
                                    nextPage >= 1 &&
                                    nextPage <= totalPages
                                ) {
                                    setPage(nextPage);
                                }
                            }}
                        />

                    </div>

                )}

            </div>

            <TaskModal
                task={selectedTask}
                onClose={() => setSelectedTask(null)}
            />

        </>
    );
}

export default ViewTasksPage;