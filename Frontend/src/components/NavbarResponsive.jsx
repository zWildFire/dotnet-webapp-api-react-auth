import { Link } from 'react-router-dom'
import "remixicon/fonts/remixicon.css";
import styles from './NavbarResponsive.module.scss'
import { useState } from 'react'
import ResponsiveMenu from './ResponsiveMenu';
import { AnimatePresence } from "framer-motion";
import SearchBar from './SearchBar';

export function NavbarResponsive(){

  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // State to toggle the search bar

  const handleSearchToggle = () => {
    if (isSearchOpen) {
      setIsClosing(true); // Trigger the closing animation
      setTimeout(() => {
        setIsSearchOpen(false); // Close the search bar after the animation
        setIsClosing(false); // Reset the closing state
      }, 300); // Match the duration of the animation (300ms in this case)
    } else {
      setIsSearchOpen(true); // Open the search bar
    }
  };
  return (
    <>
      <div className={styles["nav-container"]}>
        <div className={styles["nav-items"]}>
          <Link onClick={handleSearchToggle}>
            <i className="ri-search-line"></i>
            <span>Search</span>
          </Link>
        </div>
        <SearchBar
          isSearchOpen={isSearchOpen || isClosing}
          setIsSearchOpen={setIsSearchOpen}
          isClosing={isClosing}
          setIsClosing={setIsClosing} // Pass the setIsClosing function
        />
        <div className={styles["nav-items"]}>
          <Link to="">
            <i className="ri-shopping-cart-line"></i>
            <span>Shop</span>
          </Link>
        </div>
        <div className={styles["nav-items"]}>
          <Link to="/Locations">
            <i className="ri-map-pin-line"></i>
            <span>Locations</span>
          </Link>
        </div>
        <div className={styles["nav-items"]}>
          <Link to="/Results">
            <i className="ri-hearts-line"></i>
            <span>Results</span>
          </Link>
        </div>
        <div className={styles["nav-items"]}>
          <button onClick={() => setIsOpen(!isOpen)}>
            <i className="ri-menu-fold-fill"></i>
            <span>Menu</span>
          </button>
          <ResponsiveMenu isOpen={isOpen} setIsOpen={setIsOpen} />
          <AnimatePresence>
            {isOpen && <ResponsiveMenu isOpen={isOpen} setIsOpen={setIsOpen} />}
          </AnimatePresence>
        </div>
      </div>
    </>
  );

}

export default NavbarResponsive