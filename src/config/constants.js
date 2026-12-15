export const ROLES = { ADMIN: "admin", USER: "user" };

export const TASK_STATUS = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export const TASK_PRIORITY = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

// localStorage keys
export const STORAGE_KEYS = {
  USERS: "tms_users",
  TASKS: "tms_tasks",
  SESSION: "tms_session",
};

// Rows per page in the task table
export const PAGE_SIZE = 5;

// Shown on the login page
export const DEMO_CREDENTIALS = [
  { role: "Admin", email: "admin@example.com", password: "admin123" },
  { role: "User", email: "user@example.com", password: "user123" },
];
