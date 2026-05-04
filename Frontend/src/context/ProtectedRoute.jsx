import { Navigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react"; // Import useContext to access context
import { AuthContext } from "./AuthContext"; // Custom hook to access authentication context
import PropTypes from "prop-types";
import axios from "axios"; // Import axios for API requests

const API_URL = "https://localhost:7018"; 

export default function ProtectedRoute({ children, requiredRole }) {
  const { user } = useContext(AuthContext); 
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
  const authUser = JSON.parse(localStorage.getItem("authUser"));
  console.log("authUser from localStorage:", authUser);

  const token = authUser?.token;
  if (!token) {
    console.log("No token found, not authorized.");
    setIsAuthorized(false);
    return;
  }

  axios
    .get(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
      const userRole = res.data.role;
      console.log(
        "User role:",
        userRole,
        typeof userRole,
        "required:",
        requiredRole,
        typeof requiredRole
      );
      let hasRole = false;
      if (Array.isArray(requiredRole)) {
        hasRole = requiredRole
          .map((r) => r.trim().toLowerCase())
          .includes(userRole.trim().toLowerCase());
      } else {
        hasRole =
          userRole.trim().toLowerCase() === requiredRole.trim().toLowerCase();
      }
      console.log(`Comparison result: ${hasRole}`);
      setIsAuthorized(hasRole);
    });
}, [requiredRole]);


  if (!user || !user.token) {
    return <Navigate to="/Results" replace />; // Redirect to login
  }

  if (isAuthorized === null) return <div>Loading...</div>;
  return isAuthorized ? children : <Navigate to="/Results" />;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  requiredRole: PropTypes.arrayOf(PropTypes.string)
}; 



