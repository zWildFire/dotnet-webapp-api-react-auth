import styles from "./MedicalAnalysesFilter.module.scss";
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://localhost:7018/api/medicalanalyses";

export function MedicalAnalysesFilter() {
  const [results, setResults] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch all results on mount
  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
      // Sort by id ascending
      const sorted = res.data.slice().sort((a, b) => a.id - b.id);
      setResults(sorted);
    })
      .catch(err => console.error(err));
  }, []);

   // Filter results based on search
  const filteredResults = results.filter(
    item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toString().includes(search)
  );

  return(
    <div className={styles["medical-analyses-filter-container"]}>
      <h2>Filter Medical Analyses</h2>
      <label>Search by Name or ID</label>
      <input
        type="text"
        placeholder="Medical Analysis"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className={styles["table-container"]}>
  <table className={styles["user-table"]}>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Price</th>
      </tr>
    </thead>
    <tbody>
      {filteredResults.map(result => (
        <tr key={result.id}>
          <td>{result.id}</td>
          <td>{result.name}</td>
          <td>{result.price}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  )
}

export default MedicalAnalysesFilter;