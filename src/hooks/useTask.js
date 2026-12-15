import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import taskService from "../services/taskService";
import useAuth from "./useAuth";

// Loads ONE task by id (used by the Edit and View pages).
// 404 -> /404 page, 403 -> /403 page
export default function useTask(id) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTask = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTask(await taskService.getTaskById(id, user));
    } catch (err) {
      if (err.status === 404) navigate("/404", { replace: true });
      else if (err.status === 403) navigate("/403", { replace: true });
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id, user, navigate]);

  useEffect(() => {
    loadTask();
  }, [loadTask]);

  return { task, loading, error, reload: loadTask };
}
