import styles from './UserFilter.module.scss';
import { useState, useEffect } from 'react';

const API_URL = "https://localhost:7018/api/users/all";

export function UserFilter() {
  const [allUsers, setAllUsers] = useState([]);
  const [query, setQuery] = useState("");

  // Extract token from localStorage
  const authUser = JSON.parse(localStorage.getItem("authUser"));
  const token = authUser?.token;

  // Simulated fetch
  useEffect(() => {
    fetch(`${API_URL}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setAllUsers(data))
      .catch((err) => console.error(err));
  }, [token]); 

  // Filter based on email query (case-insensitive)
  const filteredUsers = allUsers.filter((user) =>
    user.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles["user-filter-container"]}>
      <h2 className={styles["filter-user-title"]}>Filter Users</h2>
      <label className={styles["filter-label"]}>Search by Email:</label>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles["filter-input"]}
      />

      <div className={styles["table-container"]}>
        <table className={styles["user-table"]}>
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Locked</th>
              <th>Confirmed</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="4">No results</td>
              </tr>
            ) : (
              filteredUsers.map((user, idx) => (
                <tr key={idx}>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.isLockedOut ? "Yes" : "No"}</td>
                  <td>{user.emailConfirmed ? "Yes" : "No"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserFilter;