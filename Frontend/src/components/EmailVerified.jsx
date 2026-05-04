import { motion } from 'framer-motion';
import styles from './EmailVerified.module.scss';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const API_URL = "https://localhost:7018";

export function EmailVerified() {

  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId");
  const token = searchParams.get("token");
  const [error, setError] = useState(null);

useEffect(() => {
  const verifyEmail = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/auth/verify-email?userId=${userId}&token=${encodeURIComponent(
          token
        )}`
      );
      const data = await response.json().catch(() => null);

      if (response.ok) {
        setError(data?.message || "Email verified successfully.");
      } else {
        setError(data?.message || "Email verification failed.");
      }
    } catch {
      setError("Error verifying email.");
    }
  };
  verifyEmail();
}, [userId, token]);

  const navigate = useNavigate();

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.25 }}
    >
      <div className={styles["email-verified-container"]}>
        <h1 className={styles["title"]}>{error}</h1>
        <div className={styles["button-group"]}>
          <button
            className={styles["action-button"]}
            onClick={() => navigate("/#")}
          >
            Home
          </button>
          <button
            className={styles["action-button"]}
            onClick={() => navigate("/Results")}
          >
            Login
          </button>
        </div>
      </div>
    </motion.div>
  );

}

export default EmailVerified;

