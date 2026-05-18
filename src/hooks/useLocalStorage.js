import { useState, useEffect } from 'react';

/**
 * Custom hook to manage state in localStorage
 * @param {string} key - The localStorage key
 * @param {any} initialValue - The initial value if no entry exists
 */
export function useLocalStorage(key, initialValue) {
  // Retrieve initial value from localStorage if exists
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Sync back to localStorage whenever storedValue changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
