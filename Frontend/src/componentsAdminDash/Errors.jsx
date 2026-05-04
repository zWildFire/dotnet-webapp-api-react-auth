import styles from "./Errors.module.scss";
import { useState, useEffect } from "react";
import ErrorsChart from "./ErrorsChart";

const statusDescriptions = {
  200: "OK",
  201: "Created",
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  409: "Conflict",
  500: "Internal Server Error",
  502: "Bad Gateway",
  503: "Service Unavailable",
  // Add more as needed
};

const API_URL = "https://localhost:7018";

export function Errors() {
  const [data, setData] = useState([]);

  const getStatusClass = (statusCode) => {
    if (statusCode >= 500) return "status-error";
    if (statusCode >= 400) return "status-warning";
    if (statusCode >= 200 && statusCode < 300) return "status-success";
    return "status-unknown";
  };

  const formatDate = (isoString) => {
    // 1) force UTC parsing by ensuring a Z-suffix:
    const zIso =
      isoString.endsWith("Z") || /[+-]\d{2}:\d{2}$/.test(isoString)
        ? isoString
        : isoString + "Z";

    const date = new Date(zIso);

    // 2) explicitly format into Europe/Bucharest
    return date.toLocaleString("en-GB", {
      timeZone: "Europe/Bucharest",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  useEffect(() => {
    fetch(`${API_URL}/api/metrics/error-counts`)
      .then((res) => res.json())
      .then((data) => {
        // data is an array of { statusCode, count, lastOccurred }
        setData(data);
      });
  }, []);

  return (
    <div className={styles["error-container"]}>
      <h2 className={styles["error-title"]}>Errors Log</h2>
      <div className={styles["error-summary"]}>
        <table>
          <thead>
            <tr>
              <th>Status Code</th>
              <th>Description</th>
              <th>Count</th>
              <th>Last Occurred</th>
            </tr>
          </thead>
          <tbody>
            {data.map(({ statusCode, count, lastOccurred }) => (
              <tr
                key={statusCode}
                className={styles[getStatusClass(statusCode)]}
              >
                <td>{statusCode}</td>
                <td>{statusDescriptions[statusCode] || "Unknown"}</td>
                <td>{count}</td>
                <td>{formatDate(lastOccurred)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ErrorsChart errorStats={data} />
    </div>
  );
}

export default Errors;
