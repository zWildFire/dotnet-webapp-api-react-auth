import { Link } from 'react-router-dom'
import { useState } from 'react'
import styles from './Navbar.module.scss'
import forterezlogobluethick from './../assets/forterezlogobluethick.svg';
import "remixicon/fonts/remixicon.css";
import SearchBar from './SearchBar';


export function Navbar(){
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleSearchToggle = () => {
    if (isSearchOpen) {
      setIsClosing(true); // Trigger the closing animation
      setTimeout(() => {
        setIsSearchOpen(false); // Close the search bar after the animation
        setIsClosing(false); // Reset the closing state
      }, 300); // Match the duration of the animation
    } else {
      setIsSearchOpen(true); // Open the search bar
    }
  };

  return (
    <>
      <div className={styles["nav-container"]}>
        <div className={styles["left-side-nav"]}> 
          <Link to="/">
            <img src={forterezlogobluethick} alt="logo" />
          </Link>
          <ul>
            <li>
              <Link to="/Analyses">
                <i className="ri-book-marked-line"></i>
                <span>Tests A&minus;Z</span>
              </Link>
            </li>
            <li>
              <Link to="/Locations">
                <i className="ri-map-pin-line"></i>
                <span>Locations</span>
              </Link>
            </li>
            <li>
              <Link to="/About">
                <i className="ri-information-2-line"></i>
                <span>About us</span>
              </Link>
            </li>
            <li>
              <Link to="/Contact">
                <i className="ri-phone-fill"></i>
                <span>Contact</span>
              </Link>
            </li>
          </ul>
        </div>
        <div className={styles["right-side-nav"]}>
          <span
            className={styles["search-icon"]}
          >
            <i className="ri-search-line" onClick={handleSearchToggle}></i>
          </span>
          <SearchBar
            isSearchOpen={isSearchOpen || isClosing}
            setIsSearchOpen={setIsSearchOpen}
            isClosing={isClosing}
            setIsClosing={setIsClosing}
          />

          <Link to="/Results">
            <button className={styles["results-button"]}>
              <i className="ri-hearts-line">
                <span className={styles["results-text"]}>Analyses Results</span>
              </i>
            </button>
          </Link>
          <Link to="">
            <button className={styles["shop-button"]}>
              <i className="ri-shopping-cart-line">
                <span className={styles["shop-text"]}>Shop Online</span>
              </i>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar