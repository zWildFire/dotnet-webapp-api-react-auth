import styles from './UserMedicalHistory.module.scss';
import { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import { AuthContext } from '../context/AuthContext'; // adjust path as needed
import axios from 'axios';

const API_URL = 'https://localhost:7018/api';

export default function UserMedicalHistory({ onViewPdf }) {
  const { user } = useContext(AuthContext);
  const email = user?.email;
  const [patient, setPatient] = useState(null);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const fetchUserAndHistory = async () => {
      setLoading(true);
      try {
        // 1. Fetch user by email
        const userRes = await axios.get(`${API_URL}/users/by-email/${email}`);
        setPatient(userRes.data);

        // 2. Fetch medical history by userId
        const userId = userRes.data.id;
        const historyRes = await axios.get(`${API_URL}/medicalresults/user/${userId}`);
        setMedicalHistory(historyRes.data);

      } catch {
        setPatient(null);
        setMedicalHistory([]);
      } finally {
        setLoading(false);
      }
    };

    if (email) fetchUserAndHistory();
  }, [email]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found.</div>;

  return (
    <>
      <button
        className={styles["toggle-history-btn"]}
        onClick={() => setShowHistory((v) => !v)}
      >
        {showHistory ? "Close Medical History" : "Show Medical History"}
      </button>
      <div
        className={`${styles["user-medical-history-container"]} ${
          showHistory ? styles["show"] : ""
        }`}
      >
        <div className={styles["user-medical-history"]}>
          <h1>Medical History</h1>
          <div>
            <strong>Name:</strong> {patient.firstName} {patient.lastName}
          </div>
          <div>
            <strong>Email:</strong> {patient.email}
          </div>
          <div>
            <strong>Medical History:</strong>
            <ul>
              {medicalHistory && medicalHistory.length > 0 ? (
                medicalHistory.map((item) => (
                  <li key={item.id}>
                    <span role="img" aria-label="pdf">
                      📄 {item.fileName}
                    </span>

                    <div style={{ marginBottom: "0px" }}>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          onViewPdf(`https://localhost:7018/api/medicalresults/file/${item.id}`);
                        }}
                        style={{ marginRight: "1rem" }}
                      >
                        View
                      </a>
                      <a
                        href={`https://localhost:7018/api/medicalresults/file/${item.id}`}
                        download={item.fileName}
                      >
                        Download
                      </a>
                    </div>
                  </li>
                ))
              ) : (
                <li>No medical history found.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

UserMedicalHistory.propTypes = {
  onViewPdf: PropTypes.func.isRequired,
};


