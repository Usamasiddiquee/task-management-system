import { createContext, useEffect, useState } from "react";
import authService from "../services/authService";
import userService from "../services/userService";
import { ROLES } from "../config/constants";
import { showWarning } from "../utils/sweetAlert";
import Loader from "../components/common/Loader";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [session, setSession] = useState(
        () => authService.getSession()
    );

    const [checking, setChecking] = useState(true);

    const user = session ? session.user : null;

    // Handle Invalid or Revoked Token

    useEffect(() => {

        const handleExpiry = () => {
            setSession(null);

            showWarning(
                "Session expired",
                "Please log in again."
            );
        };

        window.addEventListener(
            "session-expired",
            handleExpiry
        );

        return () => window.removeEventListener(
            "session-expired",
            handleExpiry
        );

    }, []);

    // Verify Session on Page Refresh

    useEffect(() => {

        let active = true;

        async function checkSession() {

            try {

                if (authService.getSession()) {

                    const user =
                        await authService.getCurrentUser();

                    if (active) {
                        setSession(
                            authService.updateSessionUser(user)
                        );
                    }

                } else if (active) {

                    setSession(null);
                }

            } catch (error) {

                if (active) {
                    authService.clearSession();
                    setSession(null);

                    if (error.status !== 401) {
                        showWarning(
                            "Session verification failed",
                            error.message
                        );
                    }
                }

            } finally {

                if (active) setChecking(false);
            }
        }

        checkSession();

        return () => {
            active = false;
        };

    }, []);

    // Token Expiry

    useEffect(() => {

        if (!session) return;

        const timeLeft = Math.max(
            session.expiresAt - Date.now(),
            0
        );

        const timer = setTimeout(() => {

            authService.clearSession();

            setSession(null);

            showWarning(
                "Session expired",
                "Please log in again."
            );

        }, timeLeft);

        return () => clearTimeout(timer);

    }, [session]);

    // Login

    const login = async (credentials) => {

        const newSession =
            await authService.login(credentials);

        setSession(newSession);

        return newSession.user;
    };

    // Register

    const register = (data) => {

        return authService.register(data);
    };

    // Logout

    const logout = async () => {

        await authService.logout();

        setSession(null);
    };

    // Update Profile

    const updateProfile = async (data) => {

        const updatedUser =
            await userService.updateUser(user.id, data);

        setSession(
            authService.updateSessionUser(updatedUser)
        );
    };

    const value = {
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === ROLES.ADMIN,
        login,
        register,
        logout,
        updateProfile
    };

    if (checking) {
        return <Loader text="Checking session..." />;
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}