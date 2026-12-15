import dummyUsers from "../data/dummyUsers";
import dummyRoles from "../data/dummyRoles";
import { STORAGE_KEYS } from "../config/constants";
import { getItem, setItem, delay } from "../utils/storage";

// ---- internal helpers (also used by authService and taskService) ----
export const readUsers = () => {
  const users = getItem(STORAGE_KEYS.USERS);
  if (users) return users;
  setItem(STORAGE_KEYS.USERS, dummyUsers); // first run: save dummy users
  return dummyUsers;
};

export const writeUsers = (users) => setItem(STORAGE_KEYS.USERS, users);

// Never send the password to the UI
export const removePassword = ({ password, ...user }) => user;

export const getRoleInfo = (roleName) => dummyRoles.find((role) => role.name === roleName);

// ---- "API" functions ----
const userService = {
  // GET /api/users
  async getUsers() {
    await delay();
    return readUsers().map(removePassword);
  },

  // PUT /api/users/:id  (profile update)
  async updateUser(id, data) {
    await delay();
    const users = readUsers();
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) throw new Error("User not found");

    const emailTaken = users.some(
      (user) => user.id !== id && user.email.toLowerCase() === data.email.toLowerCase()
    );
    if (emailTaken) throw new Error("This email is already used by another account");

    users[index] = { ...users[index], name: data.name.trim(), email: data.email.trim() };
    writeUsers(users);
    return removePassword(users[index]);
  },
};

export default userService;
