const appConfig = {
  appName: import.meta.env.VITE_APP_NAME || "Task Manager",
  apiUrl: import.meta.env.VITE_API_URL || "http://localhost/api", // used when PHP API is ready
 
};

export default appConfig;
