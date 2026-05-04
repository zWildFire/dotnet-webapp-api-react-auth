import styles from './NavbarLoggedIn.module.scss';
import logo from './../assets/forterezlogobluethick.svg';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import "remixicon/fonts/remixicon.css";


export function NavbarLoggedIn() {

    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
      setUser(null); // This clears user from context and localStorage
      navigate("/"); // Redirect to home (or "/login" if you prefer)
      toast.success("You have successfully logged out.");
    };

  return (
    <div className={styles["navbar-container"]}>
      <div className={styles["navbar-left"]}>
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>
        {/* Show user email if available */}
        <div className={styles["navbar-user-email"]}>
          <span className={styles["navbar-user"]}>Current user:</span>
          {user && user.email && (
            <span className={styles["navbar-email"]}>{user.email}</span>
          )}
        </div>
      </div>

      <div className={styles["navbar-right"]}>
        <Link to="/">
          <button className={styles["navbar-button"]}>
            <i className="ri-home-4-line">
              <span>Home</span>
            </i>
          </button>
        </Link>
        <button className={styles["navbar-button"]} onClick={handleLogout}>
          <i className="ri-logout-box-line">
            <span>Logout</span>
          </i>
        </button>
      </div>
    </div>
  );

}

export default NavbarLoggedIn;
