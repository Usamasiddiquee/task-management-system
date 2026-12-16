import { apiRequest } from "./api";
import { STORAGE_KEYS } from "../config/constants";
import { getItem, setItem, removeItem } from "../utils/storage";

const authService = {

    // Login
    async login({ email, password }) {

        const result = await apiRequest(
            "/auth/login",
            "POST",
            { email: email.trim(), password },
            false
        );

        setItem(STORAGE_KEYS.SESSION, result.data);

        return result.data;
    },

    // Register
    async register({ name, email, password }) {

        const result = await apiRequest(
            "/auth/register",
            "POST",
            { name, email, password },
            false
        );

        return result.data;
    },

    // Logout
    async logout() {

        if (this.getSession()) {
            try {
                await apiRequest("/auth/logout", "POST");
            } catch (error) {
                if (error.status !== 401) throw error;
            }
        }

        this.clearSession();
    },

    // Get Logged-in User
    async getCurrentUser() {

        const result = await apiRequest("/auth/me");

        return result.data;
    },

    // Get Saved Session
    getSession() {

        const session = getItem(STORAGE_KEYS.SESSION);

        if (
            !session?.user ||
            typeof session.token !== "string" ||
            session.token.startsWith("dummy-") ||
            !Number.isFinite(session.expiresAt) ||
            Date.now() >= session.expiresAt
        ) {
            this.clearSession();
            return null;
        }

        return session;
    },

    // Update Session User
    updateSessionUser(user) {

        const currentSession = this.getSession();

        if (!currentSession) return null;

        const session = {
            ...currentSession,
            user
        };

        setItem(STORAGE_KEYS.SESSION, session);

        return session;
    },

    // Remove Session
    clearSession() {

        removeItem(STORAGE_KEYS.SESSION);
    }
};

export default authService;