// Each function returns an object of errors. Empty object = form is valid.
const emailPattern = /^\S+@\S+\.\S+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = "Email is required";
  else if (!emailPattern.test(email)) errors.email = "Enter a valid email address";

  if (!password) errors.password = "Password is required";
  return errors;
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required";
  else if (name.trim().length < 3) errors.name = "Name must be at least 3 characters";

  if (!email.trim()) errors.email = "Email is required";
  else if (!emailPattern.test(email)) errors.email = "Enter a valid email address";

  if (!password) errors.password = "Password is required";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters";

  if (!confirmPassword) errors.confirmPassword = "Please confirm your password";
  else if (confirmPassword !== password) errors.confirmPassword = "Passwords do not match";
  return errors;
}

export function validateProfile({ name, email }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required";
  else if (name.trim().length < 3) errors.name = "Name must be at least 3 characters";

  if (!email.trim()) errors.email = "Email is required";
  else if (!emailPattern.test(email)) errors.email = "Enter a valid email address";
  return errors;
}

export function validateTask(values) {
  const errors = {};
  const title = values.title.trim();

  if (!title) errors.title = "Title is required";
  else if (title.length < 3) errors.title = "Title must be at least 3 characters";
  else if (title.length > 100) errors.title = "Title cannot exceed 100 characters";

  if (values.description.length > 500) errors.description = "Description cannot exceed 500 characters";
  if (!values.due_date) errors.due_date = "Due date is required";
  if (!values.user_id) errors.user_id = "Task owner is required";
  return errors;
}
