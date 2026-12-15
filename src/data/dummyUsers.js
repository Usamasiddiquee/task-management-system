// Dummy users. Passwords are plain text ONLY because this is dummy data.
// The real PHP backend will store hashed passwords (password_hash).
const dummyUsers = [
  { id: 1, name: "Admin User", email: "admin@example.com", password: "admin123", role_id: 1, role: "admin", created_at: "2026-01-05" },
  { id: 2, name: "John Carter", email: "user@example.com", password: "user123", role_id: 2, role: "user", created_at: "2026-02-12" },
  { id: 3, name: "Sara Khan", email: "sara@example.com", password: "sara123", role_id: 2, role: "user", created_at: "2026-03-20" },
  { id: 4, name: "Rahul Verma", email: "rahul@example.com", password: "rahul123", role_id: 2, role: "user", created_at: "2026-04-08" },
];

export default dummyUsers;
