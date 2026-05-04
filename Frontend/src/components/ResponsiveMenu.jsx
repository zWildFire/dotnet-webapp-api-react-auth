import { useRef, useEffect} from 'react'
import { Link } from 'react-router-dom'
import styles from './ResponsiveMenu.module.scss'
import "remixicon/fonts/remixicon.css"
import { motion } from "framer-motion"
import PropTypes from 'prop-types'

export function ResponsiveMenu({isOpen, setIsOpen}){

  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target))
        setTimeout(() => setIsOpen(false), 100);
    }

    document.addEventListener("mousedown", handleClickOutside);
    
    return () => document.removeEventListener("mousedown", handleClickOutside);

  }, [setIsOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className={styles["menu-container"]}>
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.2 }}
        >
          <ul>
            <li><Link to="/Analyses">Tests A&minus;Z</Link></li>
            <li><Link to="/About">About Us</Link></li>
            <li><Link to="/Contact">Contact</Link></li>
          </ul>
        </motion.div>
      </div>
    </>
  );

}

export default ResponsiveMenu

ResponsiveMenu.propTypes= {
  isOpen: PropTypes.bool.isRequired,
  setIsOpen: PropTypes.func.isRequired,
};