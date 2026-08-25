import { useState, useEffect, useCallback } from "react";

/**
 * Reusable hook for executing async service calls with state management.
 * @param {Function} fetchFunction Async service function to invoke.
 * @param {Array} deps Dependencies array to trigger refetch.
 */
export const useFetch = (fetchFunction, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      console.error("useFetch Error:", err);
      const msg = err.response?.data?.detail || err.message || "Failed to load data.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;
