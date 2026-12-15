import { daysFromNow } from "../utils/dateFormatter";

// Dates are relative to today so the dashboard always shows overdue / upcoming tasks.
// Fields match the future MySQL "tasks" table.
const dummyTasks = [
  { id: 1, title: "Set up project repository", description: "Create the Git repo and add the base folder structure.", status: "done", priority: "high", due_date: daysFromNow(-10), user_id: 2, created_at: daysFromNow(-20) },
  { id: 2, title: "Design database schema", description: "Tables for users, roles and tasks with indexes.", status: "done", priority: "high", due_date: daysFromNow(-5), user_id: 2, created_at: daysFromNow(-18) },
  { id: 3, title: "Build REST API endpoints", description: "CRUD endpoints for tasks in PHP.", status: "in-progress", priority: "high", due_date: daysFromNow(3), user_id: 2, created_at: daysFromNow(-12) },
  { id: 4, title: "Write unit tests", description: "Cover the task service and validation helpers.", status: "todo", priority: "medium", due_date: daysFromNow(7), user_id: 2, created_at: daysFromNow(-8) },
  { id: 5, title: "Fix navbar bug on mobile", description: "Menu does not close after clicking a link.", status: "todo", priority: "low", due_date: daysFromNow(-2), user_id: 2, created_at: daysFromNow(-6) },
  { id: 6, title: "Prepare sprint report", description: "Summarise completed work for the weekly meeting.", status: "in-progress", priority: "medium", due_date: daysFromNow(2), user_id: 3, created_at: daysFromNow(-9) },
  { id: 7, title: "Update landing page content", description: "Replace old banner text and images.", status: "done", priority: "low", due_date: daysFromNow(-3), user_id: 3, created_at: daysFromNow(-15) },
  { id: 8, title: "Review pull requests", description: "Check open PRs and leave feedback.", status: "todo", priority: "high", due_date: daysFromNow(-1), user_id: 3, created_at: daysFromNow(-4) },
  { id: 9, title: "Client feedback meeting", description: "Collect feedback on the latest prototype.", status: "todo", priority: "medium", due_date: daysFromNow(5), user_id: 3, created_at: daysFromNow(-3) },
  { id: 10, title: "Configure Docker setup", description: "Dockerfile and docker-compose for local development.", status: "in-progress", priority: "medium", due_date: daysFromNow(10), user_id: 4, created_at: daysFromNow(-7) },
  { id: 11, title: "Deploy staging server", description: "Deploy the latest build to the staging environment.", status: "todo", priority: "high", due_date: daysFromNow(14), user_id: 4, created_at: daysFromNow(-2) },
  { id: 12, title: "Create user documentation", description: "Write a short guide for new users.", status: "done", priority: "medium", due_date: daysFromNow(-7), user_id: 4, created_at: daysFromNow(-14) },
  { id: 13, title: "Plan quarterly roadmap", description: "List features and priorities for next quarter.", status: "in-progress", priority: "high", due_date: daysFromNow(4), user_id: 1, created_at: daysFromNow(-5) },
  { id: 14, title: "Audit user permissions", description: "Check that roles and access rules are correct.", status: "todo", priority: "high", due_date: daysFromNow(-4), user_id: 1, created_at: daysFromNow(-10) },
];

export default dummyTasks;
