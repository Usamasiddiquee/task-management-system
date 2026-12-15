import { createContext, useCallback, useEffect, useState } from "react";
import taskService from "../services/taskService";
import useAuth from "../hooks/useAuth";

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load tasks for the logged-in user (admin gets all tasks)
  const loadTasks = useCallback(async () => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      setTasks(await taskService.getTasks(user));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // The actions below throw on error, so the page can show a SweetAlert
  const addTask = async (data) => {
    const newTask = await taskService.createTask(data, user);
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const editTask = async (id, data) => {
    const updated = await taskService.updateTask(id, data, user);
    setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)));
    return updated;
  };

  const removeTask = async (id) => {
    await taskService.deleteTask(id, user);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const changeStatus = (id, status) => editTask(id, { status });

  const value = { tasks, loading, error, loadTasks, addTask, editTask, removeTask, changeStatus };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
