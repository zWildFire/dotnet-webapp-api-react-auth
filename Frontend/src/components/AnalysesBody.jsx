import { useState, useEffect, useRef } from "react";
import styles from "./AnalysesBody.module.scss";
import React from "react";
import { useLocation } from "react-router-dom";

export function AnalysesBody() {

  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query");

  // State to store the list of analyses
  const [analysesList, setAnalysesList] = useState([]);
  // State to store the search query
  const [searchQuery, setSearchQuery] = useState(query || ""); // Initialize with query if present
  // State to store the sort order (ascending or descending)
  const [sortOrder, setSortOrder] = useState("asc");

  // Refs for each letter section to enable smooth scrolling
  const sectionRefs = useRef(
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").reduce((acc, letter) => {
      acc[letter] = React.createRef();
      return acc;
    }, {})
  );

  // Fetch the list of analyses from the API when the component mounts
  useEffect(() => {
    fetch("http://localhost:5193/api/MedicalAnalyses")
      .then((res) => res.json())
      .then((data) => setAnalysesList(data))
      .catch((err) => console.error("Failed to load analyses", err));
  }, []);

  // Add an event listener to scroll to the top of the page when "Esc" is pressed
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Filter and sort the analyses list based on the search query and sort order
  const filtered = analysesList
    .filter((a) => a.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  // Group the filtered analyses by the first letter of their name
  const grouped = filtered.reduce((acc, analysis) => {
    const letter = analysis.name[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(analysis);
    return acc;
  }, {});

  // Set the default sort order to ascending when the component mounts
  useEffect(() => {
    setSortOrder("asc");
  }, []);

  // Initialize refs for each letter in the grouped object
  useEffect(() => {
    Object.keys(grouped).forEach((letter) => {
      if (!sectionRefs.current[letter]) {
        sectionRefs.current[letter] = React.createRef();
      }
    });
  }, [grouped]);

  // Scroll smoothly to the section corresponding to the given letter
  const scrollToLetter = (letter) => {
    const ref = sectionRefs.current[letter];
    if (ref && ref.current) {
      const offset = 100; // Adjust this value as needed
      const elementPosition =
        ref.current.getBoundingClientRect().top + window.scrollY;
      const adjustedPosition = elementPosition - offset;

      window.scrollTo({
        top: adjustedPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={styles["analyses-container"]}>
      {/* Title */}
      <h1 className={styles["title"]}>Medical Analyses</h1>

      {/* Search and Sort Controls */}
      <div className={styles["controls"]}>
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles["search-input"]}
        />

        {/* Sort Dropdown */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className={styles["sort-select"]}
        >
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>
      </div>

      {/* Alphabet Index */}
      <div className={styles["letter-index"]}>
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
          <button
            key={letter}
            className={`${styles["index-letter"]} ${
              grouped[letter] ? "active" : "disabled"
            }`}
            onClick={() => grouped[letter] && scrollToLetter(letter)}
            disabled={!grouped[letter]}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Display grouped analyses or a "No results" message */}
      {Object.keys(grouped).length === 0 ? (
        <p className={styles["no-results"]}>No results found.</p>
      ) : (
        <div className={styles["grouped-analyses"]}>
          {Object.keys(grouped)
            .sort()
            .map((letter) => (
              <div
                key={letter}
                ref={sectionRefs.current[letter]}
                className={styles["letter-group"]}
              >
                {/* Letter Title */}
                <h2 className={styles["letter-title"]}>{letter}</h2>
                {/* List of Analyses */}
                <ul className={styles["analyses-list"]}>
                  {grouped[letter].map((a, index) => (
                    <li key={index} className={styles["analysis-item"]}>
                      <span className={styles["analysis-name"]}>{a.name}</span>
                      <span className={styles["analysis-price"]}>
                        Preț: {a.price?.toFixed(2)} LEI
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default AnalysesBody;