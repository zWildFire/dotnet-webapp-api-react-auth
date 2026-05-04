import { useState, useCallback } from "react";

const API_URL = "https://localhost:7018/api/UserManagement";

export function useUserRoleByCNP() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUserRoleByCNP = useCallback(async (cnp) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(`${API_URL}/users/role/by-cnp/${encodeURIComponent(cnp)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ CNP: cnp }),
      });
      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Failed to fetch user role by CNP");
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchUserRoleByCNP };
}