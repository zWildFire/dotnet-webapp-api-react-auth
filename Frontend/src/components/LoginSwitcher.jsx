// LoginSwitcher.jsx
import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from "./LoginSwitcher.module.scss"
import "remixicon/fonts/remixicon.css"
import { loginUser } from "../api/loginApi"
import { registerUser } from "../api/registerUserApi"
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { verifyEmail } from '../api/verifyEmailApi'; 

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

const loginConfigs = {
  user: {
    title: 'User Login',
    description: 'Welcome back! Please enter your user credentials.',
    icon: "ri-id-card-line",
  },
  register: {
    title: 'User Register',
    description: 'Create a new account by filling in the details below.',
    icon: "ri-user-add-line",
  },
  worker: {
    title: 'Worker Login',
    description: 'Authenticate as a staff member to access your dashboard.',
    icon: "ri-file-text-line"
  },
  admin: {
    title: 'Admin Login',
    description: 'Admins only – enter your administrator credentials.',
    icon: "ri-hospital-line"
  },
};

export function LoginSwitcher() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState(null);
  const [showResend, setShowResend] = useState(false);
  const { setUser } = useContext(AuthContext);

  const variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  // Clear error when loginType changes
  useEffect(() => {
    setError(null);
  }, [loginType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Clear previous errors
    setShowResend(false);

    // Validate password requirements
    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    // Registration logic
    if (loginType === "register") {
      if (password !== repeatPassword) {
        setError("Passwords do not match.");
        return;
      }

      try {
        await registerUser(email, password, "Patient"); 
        setError(
          "Please confirm your email address to complete the registration."
        );
      } catch (err) {
        setError(err.message); // Display the error message
      }
    } else {

      // Login logic
      try {
        const { token, roles } = await loginUser(email, password);
        console.log("Login successful:", { token, role: roles });

        setUser({ token, role: roles, email }); // <-- Update context
        localStorage.setItem(
          "authUser",
          JSON.stringify({ token, role: roles, email })
        );
        toast.success("Login Successful", {
          duration: 1000,
        });

        setTimeout(() => {
          if (roles === "Admin") {
            navigate("/Admin");
          } else if (roles === "LabTechnician") {
            navigate("/Worker");
          } else {
            navigate("/User");
          }
        }, 1200); // 1.2 seconds delay
      } catch (err) {
        setError(err.message); // Display the error message
        if (err.message.includes("verify your email")) {
          setShowResend(true); // Show resend option
        }
      }
    }
  };

  const handleResendEmail = async () => {
    try {
      await verifyEmail(email); // Call the endpoint
      toast.success("Verification email resent!");
    } catch {
      toast.error("Failed to resend email.");
    }
  };


  return (
    <div className={styles["login-switcher"]}>
      <div className={styles["button-group"]}>
        {Object.entries(loginConfigs).map(([key, { title, icon }]) => (
          <button
            key={key}
            className={`${styles["switch-btn"]} ${
              loginType === key ? "active" : ""
            }`}
            onClick={() => setLoginType(key)}
          >
            <i className={icon} />
            <p>{title}</p>
          </button>
        ))}
      </div>

      <div className={styles["contact-form"]}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={loginType}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.15 }}
            className={styles["login-content"]}
          >
            <h2>{loginConfigs[loginType].title}</h2>
            <p>{loginConfigs[loginType].description}</p>

            <form onSubmit={handleSubmit}>
              {/* <form onSubmit={handleSubmit}> */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {loginType !== "register" && (
                <button
                  type="button"
                  className={styles["forgot-password"]}
                  onClick={() => navigate("/ForgotPassword")}
                >
                  Forgot Password?
                </button>
              )}
              {loginType === "register" && (
                <input
                  type="password"
                  name="repeatPassword"
                  placeholder="Repeat Password"
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  required
                />
              )}
              <button type="submit" className={styles["submit-btn"]}>
                {loginType === "register" ? "Register" : "Login"}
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
                  {showResend && (
                    <button
                      type="button"
                      className={styles["resend-email-btn"]}
                      onClick={handleResendEmail}
                    >
                      Resend Verification Email
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default LoginSwitcher