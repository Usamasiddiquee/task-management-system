import { useEffect, useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import ErrorState from "../../components/common/ErrorState";
import { CardSkeleton } from "../../components/common/Loader";
import StatCard from "../../components/dashboard/StatCard";
import RecentTasks from "../../components/dashboard/RecentTasks";
import useAuth from "../../hooks/useAuth";
import dashboardService from "../../services/dashboardService";

function DashboardPage() {

    const { user, isAdmin } = useAuth();

    const [stats, setStats] = useState({});
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch Dashboard Data

    const loadDashboard = async () => {

        setLoading(true);
        setError("");

        try {

            const data = await dashboardService.getStats();

            setStats(data.stats);
            setTasks(data.recent_tasks);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        loadDashboard();

    }, []);

    if (error) {
        return (
            <ErrorState
                message={error}
                onRetry={loadDashboard}
            />
        );
    }

    // Dashboard Statistics

    const total = Number(stats.total_tasks || 0);
    const todo = Number(stats.todo || 0);
    const inProgress = Number(stats.in_progress || 0);
    const done = Number(stats.completed || 0);
    const overdue = Number(stats.overdue || 0);

    const percentOf = (count) => (
        total ? Math.round((count / total) * 100) : 0
    );

    const cards = [
        {
            title: "Total Tasks",
            value: total,
            icon: "fa-list-check",
            color: "primary"
        },
        {
            title: "To Do",
            value: todo,
            icon: "fa-clipboard-list",
            color: "secondary"
        },
        {
            title: "In Progress",
            value: inProgress,
            icon: "fa-spinner",
            color: "info"
        },
        {
            title: "Completed",
            value: done,
            icon: "fa-circle-check",
            color: "success"
        },
        {
            title: "Overdue",
            value: overdue,
            icon: "fa-triangle-exclamation",
            color: "danger"
        }
    ];

    const progressRows = [
        { label: "To Do", count: todo, color: "secondary" },
        { label: "In Progress", count: inProgress, color: "info" },
        { label: "Done", count: done, color: "success" }
    ];

    return (
        <>
            <Breadcrumb title="Dashboard" />

            <div className="welcome-banner p-4 mb-4">

                <h4 className="mb-1">
                    Welcome back, {user.name}
                </h4>

                <p className="mb-0">
                    {isAdmin
                        ? "You are viewing tasks from all users."
                        : "Here is an overview of your tasks."
                    }
                </p>

            </div>

            {/* Summary Cards */}

            <div className="row g-3 mb-4">

                {cards.map((card) => (

                    <div
                        className="col-sm-6 col-lg-4 col-xl"
                        key={card.title}
                    >

                        {loading
                            ? <CardSkeleton />
                            : <StatCard {...card} />
                        }

                    </div>

                ))}

            </div>

            <div className="row g-3">

                {/* Progress Overview */}

                <div className="col-lg-5">

                    <div className="card h-100">

                        <div className="card-header py-3">

                            <h5 className="mb-0">
                                Task Progress Overview
                            </h5>

                        </div>

                        <div className="card-body">

                            {loading ? (

                                <CardSkeleton />

                            ) : (

                                <>
                                    <div className="d-flex justify-content-between mb-1">

                                        <span className="fw-semibold">
                                            Overall completion
                                        </span>

                                        <span className="fw-semibold">
                                            {percentOf(done)}%
                                        </span>

                                    </div>

                                    <progress
                                        className="task-progress task-progress-primary mb-4"
                                        value={percentOf(done)}
                                        max="100"
                                    />

                                    {progressRows.map((row) => (

                                        <div className="mb-3" key={row.label}>

                                            <div className="d-flex justify-content-between small mb-1">

                                                <span>{row.label}</span>

                                                <span className="text-muted">
                                                    {row.count} tasks
                                                    ({percentOf(row.count)}%)
                                                </span>

                                            </div>

                                            <progress
                                                className={`task-progress task-progress-${row.color}`}
                                                value={percentOf(row.count)}
                                                max="100"
                                            />

                                        </div>

                                    ))}

                                </>

                            )}

                        </div>

                    </div>

                </div>

                {/* Recent Tasks */}

                <div className="col-lg-7">

                    <RecentTasks
                        tasks={tasks}
                        loading={loading}
                    />

                </div>

            </div>

        </>
    );
}

export default DashboardPage;