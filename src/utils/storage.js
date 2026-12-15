import appConfig from "../config/appConfig";

// Small helpers around localStorage (stores JSON)
export const getItem = (key, fallback = null) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const setItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const removeItem = (key) => {
  localStorage.removeItem(key);
};

// Fake network delay so loading states are visible
export const delay = (ms = appConfig.fakeDelay) =>
  new Promise((resolve) => setTimeout(resolve, ms));
