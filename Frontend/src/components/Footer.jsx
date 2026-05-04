import styles from "./Footer.module.scss"
import "remixicon/fonts/remixicon.css"
import logo from './../assets/forterezwhitelogo.svg';
import { Link } from 'react-router-dom'

export function Footer(){

  return (
    <>
      <div className={styles["footer-container"]}>
        <div className={styles["position-content"]}>
        <div className={styles["left-content-container"]}>
          <div className={styles["logo-title"]}>
            <img src={logo} alt="logo" />
          </div>
          <p>
            ForteRez Laboratory is one of the most trusted and widely used medical testing centers in the country.
             With a firm commitment to accuracy, efficiency, and patient care, 
             we offer comprehensive diagnostic services using state-of-the-art technologies.
          </p>
          <div className={styles["social-media"]}>
            <i className="ri-facebook-circle-line" />
            <i className="ri-instagram-line" />
            <i className="ri-linkedin-box-line" />
            <i className="ri-youtube-line" />
          </div>
        </div>
        <div className={styles["right-content-container"]}>
        <div className={styles["footer-list-links"]}>
          <h3>General Information</h3>
          <ul>
            <li>
              <Link to="/About">About Us</Link>
            </li>
            <li>
              <Link to="/Locations">Our Laboratories</Link>
            </li>
            <li>
              <Link to="/Contact">Contact</Link>
            </li>
            <li>
              <Link to="">Privacy Policy</Link>
            </li>
            <li>
              <Link to="">Terms & Conditions</Link>
            </li>
          </ul>
        </div>

        <div className={styles["footer-list-links"]}>
          <h3>For Patients</h3>
          <ul>
            <li>
              <Link to="/Results">Check Your Results</Link>
            </li>
            <li>
              <Link to="">How It Works</Link>
            </li>
            <li>
              <Link to="">FAQ</Link>
            </li>
          </ul>
        </div>

        <div className={styles["footer-list-links"]}>
          <h3>For Laboratories</h3>
          <ul>
            <li>
              <Link to="">Lab Portal Login</Link>
            </li>
            <li>
              <Link to="">Partner with Us</Link>
            </li>
          </ul>
        </div>

        <div className={styles["footer-list-links"]}>
          <h3>Services & Info</h3>
          <ul>
            <li>
              <Link to="">Types of Analyses</Link>
            </li>
            <li>
              <Link to="">Book an Appointment</Link>
            </li>
            <li>
              <Link to="">Health Tips & Articles</Link>
            </li>
          </ul>
        </div>
        </div>
        </div>
      </div>
    </>
  );

}

export default Footer