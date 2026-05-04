import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./SearchBar.module.scss";
import PropTypes from "prop-types";

export function SearchBar({ isSearchOpen, setIsSearchOpen, isClosing, setIsClosing }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredAnalyses, setFilteredAnalyses] = useState([]);
  const [analyses, setAnalyses] = useState([]);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Fetch the list of analyses from the API
  useEffect(() => {
    fetch("http://localhost:5193/api/MedicalAnalyses")
      .then((res) => res.json())
      .then((data) => setAnalyses(data))
      .catch((err) => console.error("Failed to load analyses", err));
  }, []);

  const handleSearchInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      const filtered = analyses.filter((analysis) =>
        analysis.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredAnalyses(filtered);
    } else {
      setFilteredAnalyses([]);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false); // Close the search bar after submitting
    }
  };

  const handleOutsideClick = useCallback(
    (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsClosing(true); // Trigger the closing animation
        setTimeout(() => {
          setIsSearchOpen(false); // Close the search bar after the animation
          setIsClosing(false); // Reset the closing state
        }, 300); // Match the duration of the animation
      }
    },
    [setIsSearchOpen, setIsClosing, searchRef]
  );

  useEffect(() => {
    if (isSearchOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    } else {
      document.removeEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isSearchOpen, handleOutsideClick]);

  return (
     (isSearchOpen || isClosing) && (
      <div
        ref={searchRef}
        className={`${styles["search-bar"]} ${
          isClosing ? styles["closing"] : ""
        }`}
      >
        <form onSubmit={handleSearch} className={styles["search-form"]}>
          <input
            type="text"
            placeholder="Search medical tests..."
            value={searchQuery}
            onChange={handleSearchInputChange}
            className={styles["search-input"]}
          />
          <button type="submit" className={styles["search-button"]}>
            <i className="ri-search-line"></i>
          </button>
        </form>

        {filteredAnalyses.length > 0 ? (
          <ul className={styles["suggestions-list"]}>
            {filteredAnalyses.map((analysis) => (
              <li
                key={analysis.id}
                onClick={() => {
                  navigate(`/Analyses?query=${encodeURIComponent(analysis.name)}`);
                  setSearchQuery("");
                  setFilteredAnalyses([]);
                  setIsSearchOpen(false);
                }}
              >
                {analysis.name}
              </li>
            ))}
          </ul>
        ) : (
          searchQuery.trim() && (
            <p className={styles["no-results"]}>No results found</p>
          )
        )}
      </div>
    )
  );
}

SearchBar.propTypes = {
  isSearchOpen: PropTypes.bool.isRequired,
  setIsSearchOpen: PropTypes.func.isRequired,
  isClosing: PropTypes.bool.isRequired,
  setIsClosing: PropTypes.func.isRequired,
};

export default SearchBar;