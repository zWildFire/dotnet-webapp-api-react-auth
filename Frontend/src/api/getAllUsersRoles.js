import { useState, useCallback } from "react";

const API_URL = "https://localhost:7018/api/UserManagement";

export function useAllUsersWithRoles() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAllUsersWithRoles = useCallback(async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(`${API_URL}/users/all-with-roles`);
      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Failed to fetch users with roles");
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchAllUsersWithRoles };
}