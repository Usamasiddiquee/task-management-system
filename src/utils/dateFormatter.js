const pad = (n) => String(n).padStart(2, "0");

// Date -> "YYYY-MM-DD" (the format used by <input type="date"> and the database)
export const toInputDate = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const getToday = () => toInputDate(new Date());

// Used by dummy data so some tasks are always overdue / upcoming
export const daysFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toInputDate(date);
};

// "2026-12-15" -> "15 Dec 2026"
export const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString.slice(0, 10) + "T00:00:00").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// A task is overdue when the due date has passed and it is not done
export const isOverdue = (dueDate, status) => status !== "done" && dueDate < getToday();
