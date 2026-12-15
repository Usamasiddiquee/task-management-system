import appConfig from "../config/appConfig";
import { ROLES, STORAGE_KEYS } from "../config/constants";
import { getItem, setItem, removeItem, delay } from "../utils/storage";
import { getToday } from "../utils/dateFormatter";
import { readUsers, writeUsers, removePassword } from "./userService";

// Dummy auth. Later each function becomes a fetch() call to the PHP API.
const authService = {
  // POST /api/auth/login
  async login({ email, password }) {
    await delay();
    const user = readUsers().find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!user) throw new Error("Invalid email or password");

    const session = {
      token: `dummy-token-${user.id}`,
      user: removePassword(user),
      expiresAt: Date.now() + appConfig.sessionMinutes * 60 * 1000,
    };
    setItem(STORAGE_KEYS.SESSION, session);
    return session;
  },

  // POST /api/auth/register  (public registration always creates a normal user)
  async register({ name, email, password }) {
    await delay();
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error("This email is already registered");
    }

    const newUser = {
      id: Math.max(...users.map((u) => u.id)) + 1,
      name: name.trim(),
      email: email.trim(),
      password,
      role_id: 2,
      role: ROLES.USER,
      created_at: getToday(),
    };
    writeUsers([...users, newUser]);
    return removePassword(newUser);
  },

  // POST /api/auth/logout
  logout() {
    removeItem(STORAGE_KEYS.SESSION);
  },

  // GET /api/auth/me  (returns null when not logged in or session expired)
  getSession() {
    const session = getItem(STORAGE_KEYS.SESSION);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
      removeItem(STORAGE_KEYS.SESSION);
      return null;
    }
    return session;
  },

  // Keeps the saved session in sync after a profile update
  updateSessionUser(user) {
    const session = { ...getItem(STORAGE_KEYS.SESSION), user };
    setItem(STORAGE_KEYS.SESSION, session);
    return session;
  },
};

export default authService;
