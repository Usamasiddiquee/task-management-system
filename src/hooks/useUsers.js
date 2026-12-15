import { useEffect, useState } from "react";
import userService from "../services/userService";

// Loads the users list. Pass false to skip loading (e.g. for normal users).
export default function useUsers(enabled = true) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled) return;
    setLoading(true);
    userService
      .getUsers()
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [enabled]);

  return { users, loading, error };
}
