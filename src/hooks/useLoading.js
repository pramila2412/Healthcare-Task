import { useState, useEffect } from "react";

/**
 * Custom hook that simulates loading state for dashboard widgets.
 * @param {number} delay - Simulated loading delay in milliseconds
 * @returns {boolean} - Whether the component is still loading
 */
export function useLoading(delay = 1200) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return isLoading;
}
