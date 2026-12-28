import { useEffect, useState } from "react";

const getType = (value) => (Array.isArray(value) ? "array" : typeof value);

// Works like useState, but keeps the value in localStorage across refreshes
function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      const isUsable =
        saved !== null && getType(saved) === getType(defaultValue);
      return isUsable ? saved : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
