import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../api/resetPassword"; // Backend API to reset the password
import styles from "./ResetPasswordBody.module.scss"; // CSS module for styling
import { toast } from "react-hot-toast";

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

export function ResetPasswordBody() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Validate password requirements
    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    try {
      const token = searchParams.get("token");
      if (!token) {
        setError("Invalid or missing token.");
        return;
      }

      await resetPassword(email, token, password, confirmPassword);
      toast.success("Password reset successfully! You can now log in.",
        {
          duration: 3000
        }
      );
      navigate("/Results"); // Redirect to home or login page
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
        <div>
          <form onSubmit={handleSubmit} className={styles["form-container"]}>
            <h2 className={styles["reset-title"]}>Reset Password</h2>
            <label className={styles["label-field"]}>Email:</label>
            <input
              type="email"
              placeholder="Email"
              className={styles["input-field"]}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label className={styles["label-field"]}>New Password:</label>
            <input
              type="password"
              placeholder="New Password"
              className={styles["input-field"]}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label className={styles["label-field"]}>Confirm Password:</label>
            <input
              type="password"
              placeholder="Confirm Password"
              className={styles["input-field"]}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button type="submit" className={styles["button-field"]}>Reset Password</button>
            {error && <p className={styles["error-message"]}>{error}</p>}
          </form>
        </div>
    </>
  );
}

export default ResetPasswordBody;