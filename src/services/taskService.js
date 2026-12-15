import dummyTasks from "../data/dummyTasks";
import { ROLES, STORAGE_KEYS } from "../config/constants";
import { getItem, setItem, delay } from "../utils/storage";
import { getToday } from "../utils/dateFormatter";
import { readUsers } from "./userService";

// ---- helpers ----
const createError = (message, status) => {
  const error = new Error(message);
  error.status = status; // 403 / 404, like a real API response
  return error;
};

const readTasks = () => {
  const tasks = getItem(STORAGE_KEYS.TASKS);
  if (tasks) return tasks;
  setItem(STORAGE_KEYS.TASKS, dummyTasks); // first run: save dummy tasks
  return dummyTasks;
};

const writeTasks = (tasks) => setItem(STORAGE_KEYS.TASKS, tasks);

// Same idea as a SQL JOIN with the users table
const withOwner = (task) => {
  const owner = readUsers().find((user) => user.id === task.user_id);
  return {
    ...task,
    owner_name: owner ? owner.name : "Unknown",
    owner_email: owner ? owner.email : "",
  };
};

// Admin can access everything, a user only their own tasks
const canAccess = (task, user) => user.role === ROLES.ADMIN || task.user_id === user.id;

// ---- "API" functions (the backend will do the role checks later) ----
const taskService = {
  // GET /api/tasks
  async getTasks(user) {
    await delay();
    return readTasks()
      .filter((task) => canAccess(task, user))
      .map(withOwner);
  },

  // GET /api/tasks/:id
  async getTaskById(id, user) {
    await delay();
    const task = readTasks().find((t) => t.id === Number(id));
    if (!task) throw createError("Task not found", 404);
    if (!canAccess(task, user)) throw createError("You do not have access to this task", 403);
    return withOwner(task);
  },

  // POST /api/tasks
  async createTask(data, user) {
    await delay();
    const tasks = readTasks();
    const newTask = {
      id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
      due_date: data.due_date,
      // Only admin can choose the owner
      user_id: user.role === ROLES.ADMIN ? Number(data.user_id) : user.id,
      created_at: getToday(),
    };
    writeTasks([newTask, ...tasks]);
    return withOwner(newTask);
  },

  // PUT /api/tasks/:id
  async updateTask(id, data, user) {
    await delay();
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === Number(id));
    if (index === -1) throw createError("Task not found", 404);
    if (!canAccess(tasks[index], user)) throw createError("You do not have access to this task", 403);

    const old = tasks[index];
    tasks[index] = {
      ...old,
      ...data,
      id: old.id,
      user_id: user.role === ROLES.ADMIN && data.user_id ? Number(data.user_id) : old.user_id,
    };
    writeTasks(tasks);
    return withOwner(tasks[index]);
  },

  // DELETE /api/tasks/:id
  async deleteTask(id, user) {
    await delay();
    const tasks = readTasks();
    const task = tasks.find((t) => t.id === Number(id));
    if (!task) throw createError("Task not found", 404);
    if (!canAccess(task, user)) throw createError("You do not have access to this task", 403);

    writeTasks(tasks.filter((t) => t.id !== Number(id)));
    return true;
  },
};

export default taskService;
