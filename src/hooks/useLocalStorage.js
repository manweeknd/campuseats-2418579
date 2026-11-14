import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (!key) return initialValue;
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Re-sync state when the key changes (e.g., User A logs out, or User B logs in)
  useEffect(() => {
    if (!key) {
      setValue(initialValue);
      return;
    }
    try {
      const saved = localStorage.getItem(key);
      setValue(saved !== null ? JSON.parse(saved) : initialValue);
    } catch {
      setValue(initialValue);
    }
  }, [key]);

  // Save to localStorage only when a valid user key exists (skips guests)
  useEffect(() => {
    if (!key) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}
