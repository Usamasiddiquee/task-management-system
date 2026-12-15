const appConfig = {
  appName: import.meta.env.VITE_APP_NAME || "Task Manager",
  apiUrl: import.meta.env.VITE_API_URL || "http://localhost/api", // used when PHP API is ready
  fakeDelay: 500, // milliseconds, simulates a slow network
  sessionMinutes: 30, // dummy session expiry (set to 1 to test expiry)
};

export default appConfig;
