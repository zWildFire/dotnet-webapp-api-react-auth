import { useState } from 'react';
import styles from './ForgotPasswordForm.module.scss';
import { AnimatePresence, motion } from 'framer-motion';

const API_URL = "https://localhost:7018/api/auth";


export function ForgotPasswordForm(){

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.');
      }

      setMessage(data.message || 'Password reset link sent. Please check your email.');
    } catch (err) {
      setError(err.message);
    }
  };


  return (
    <form onSubmit={handleSubmit} className={styles["form-container"]}>
      <h2 className={styles["reset-title"]}>Forgot Password</h2>

      <div>
        <label className={styles["label-field"]}>Email:</label>
        <input
          type="email"
          className={styles["input-field"]}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <button type="submit" className={styles["button-field"]}>
        Send Reset Link
      </button>
      <AnimatePresence>
        {message && (
          <motion.div
            key="error-message"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3, type: "spring" }}
          >
            <p className={styles["p-field"]}>{message}</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error-message"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3, type: "spring" }}
          >
            <p className={styles["p-field"]}>{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );

}

export default ForgotPasswordForm;