import styles from './UserCreate.module.scss';
import { useState } from "react";
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from "framer-motion";
import { registerAdmin } from '../api/registerAdmin';

function validatePassword(password) {
  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one digit.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[^a-zA-Z0-9]/.test(password)) {
    return "Password must contain at least one special character.";
  }
  return null;
}

export function UserCreate() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const [role, setRole] = useState(""); 
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError(null); // Clear previous errors

      // Extract token from localStorage
      const authUser = JSON.parse(localStorage.getItem("authUser"));
      const token = authUser?.token;

      // Validate password requirements
      const passwordError = validatePassword(password);
      if (passwordError) {
        setError(passwordError);
        return;
      }
      // Registration logic
      if (password !== repeatPassword) {
        setError("Passwords do not match.");
        return;
      }

      try {
        toast.promise(registerAdmin(email, password, role, token), {
          loading: "Creating user...",
          success: "User created successfully! Verification email sent.",
          error: (err) => err?.message || "Could not create user.",
        });
      } catch (err) {
        setError(err.message); // Display the error message
      }
    }

      return (
        <div className={styles["user-create-container"]}>
          <h2 className={styles["create-user-title"]}>
            Create New User Account
          </h2>
          <form onSubmit={handleSubmit}>
            <div className={styles["create-user-inputs"]}>
              <label htmlFor="email">
                Email:
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <label htmlFor="password">
                Password:
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>
              <label htmlFor="repeatPassword">
                Repeat Password:
                <input
                  type="password"
                  name="repeatPassword"
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  required
                />
              </label>
            </div>
            {/* Radio buttons for role selection */}
            <div className={styles["role-radio-group"]}>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="Patient"
                  checked={role === "Patient"}
                  onChange={() => setRole("Patient")}
                />
                Patient
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="LabTechnician"
                  checked={role === "LabTechnician"}
                  onChange={() => setRole("LabTechnician")}
                />
                LabTechnician
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="Admin"
                  checked={role === "Admin"}
                  onChange={() => setRole("Admin")}
                />
                Admin
              </label>
            </div>
            <button type="submit" className={styles["submit-btn"]}>
              Create User
            </button>
          </form>
          <AnimatePresence>
            {error && (
              <motion.div
                key="error-message"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.3, type: "spring" }}
              >
                <div className={styles["error-container"]}>
                  <p className={styles["error-message"]}>{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
}

export default UserCreate;