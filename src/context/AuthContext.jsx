import { createContext, useEffect, useState } from "react";
import authService from "../services/authService";
import userService from "../services/userService";
import { ROLES } from "../config/constants";
import { showWarning } from "../utils/sweetAlert";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Restore the saved session on page refresh
  const [session, setSession] = useState(() => authService.getSession());
  const user = session ? session.user : null;

  // Simulated session expiry: log the user out when the session time ends
  useEffect(() => {
    if (!session) return;
    const timeLeft = Math.max(session.expiresAt - Date.now(), 0);
    const timer = setTimeout(() => {
      authService.logout();
      setSession(null);
      showWarning("Session expired", "Please log in again.");
    }, timeLeft);
    return () => clearTimeout(timer);
  }, [session]);

  const login = async (credentials) => {
    const newSession = await authService.login(credentials);
    setSession(newSession);
    return newSession.user;
  };

  const register = (data) => authService.register(data);

  const logout = () => {
    authService.logout();
    setSession(null);
  };

  const updateProfile = async (data) => {
    const updatedUser = await userService.updateUser(user.id, data);
    setSession(authService.updateSessionUser(updatedUser));
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user ? user.role === ROLES.ADMIN : false,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
