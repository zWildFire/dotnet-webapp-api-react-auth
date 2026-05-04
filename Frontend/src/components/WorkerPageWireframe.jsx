import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./WorkerPageWireframe.module.scss";
import { toast } from "react-hot-toast";
import "remixicon/fonts/remixicon.css";

const API_URL = "https://localhost:7018/api";
export default function WorkerPageWireframe() {
  const [searchType, setSearchType] = useState("email");
  const [searchValue, setSearchValue] = useState("");
  const [user, setUser] = useState(null);
  const [pdfs, setPdfs] = useState([]);
  const [file, setFile] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

const fetchPdfs = async (userId) => {
  try {
    const history = await axios.get(`${API_URL}/medicalresults/user/${userId}`);
    setPdfs(history.data);
  } catch {
    setPdfs([]);
  }
};

  const searchUser = async () => {
  setHasSearched(true);
  try {
    const endpoint =
      searchType === "email"
        ? `${API_URL}/users/by-email/${searchValue}`
        : `${API_URL}/users/by-cnp/${searchValue}`;

    const res = await axios.get(endpoint);
    setUser(res.data);
    toast.success("User found.");

    // Always use res.data.id for userId
    const userId = res.data.id;
    fetchPdfs(userId);
  } catch {
    setUser(null);
    setPdfs([]);
    toast.error("User not found.");
  }
};

  const uploadPdf = async () => {
    if (!file || file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", user.id);

    await axios.post(`${API_URL}/medicalresults/upload`, formData);
    toast.success("Medical results uploaded.");
    fetchPdfs(user.id); // Only refresh PDFs, no extra toast
  };

    useEffect(() => {
  }, [hasSearched, user]);

  return (
    <div className={styles["worker-page"]}>
      <section className={styles["search-section"]}>
        <h2 className={styles["search-patient-title"]}>Search Patient</h2>
        <div className={styles["search-radio-group"]}>
          <label>
            <input
              type="radio"
              checked={searchType === "email"}
              onChange={() => setSearchType("email")}
            />
            Email
          </label>
          <label>
            <input
              type="radio"
              checked={searchType === "cnp"}
              onChange={() => setSearchType("cnp")}
            />
            CNP
          </label>
        </div>
        <div className={styles["search-input-group"]}>
          <label htmlFor="search-input">
            {searchType === "email" ? "Email:" : "CNP:"}
          </label>
          <input
            id="search-input"
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button onClick={searchUser}>Search</button>
        </div>
      </section>

      {hasSearched && user && (
        <section className={styles["user-info"]}>
          <div className={styles["user-info-animate"]}>
            <h3 className={styles["patient-info-title"]}>Patient Info</h3>
            <p>
              <strong>Name:</strong> {user.firstName} {user.lastName}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>CNP:</strong> {user.cnp}
            </p>
            <p>
              <strong>Date of Birth:</strong> {user.dateOfBirth}
            </p>

            <div className={styles["upload-section"]}>
              <h3 style={{ marginBottom: "0px" }}>Upload Medical Result:</h3>
              <label
                htmlFor="pdf-upload"
                className={styles["pdf-upload-label"]}
              >
                <i
                  className="ri-file-search-line"
                  style={{
                    marginRight: "10px",
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                ></i>
                Browse
                <input
                  type="file"
                  accept="application/pdf"
                  id="pdf-upload"
                  className={styles["pdf-upload-input"]}
                  onChange={(e) => setFile(e.target.files[0])}
                />
              </label>
              {file ? (
                <span className={styles["selected-file-name"]}>
                  {file.name}
                </span>
              ) : (
                <span
                  className={styles["selected-file-name"]}
                  style={{ fontStyle: "italic", color: "#888" }}
                >
                  No files selected
                </span>
              )}
              <button onClick={uploadPdf} className={styles["upload-button"]}>
                <i
                  className="ri-file-upload-line"
                  style={{
                    marginRight: "10px",
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                ></i>
                Upload PDF
              </button>
            </div>

            <div className={styles["pdf-history"]}>
              <h3>Medical Result History</h3>
              {pdfs.length === 0 && (
                <p style={{ fontStyle: "italic", color: "#888" }}>
                  No medical results found for this patient.
                </p>
              )}
              <ul>
                {pdfs.map((pdf) => (
                  <li key={pdf.id}>
                    <span>📄 {pdf.fileName}</span>
                    <div className={styles["pdf-actions"]}>
                      <a
                        href={`https://localhost:7018${pdf.filePath}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View
                      </a>
                      <a
                        href={`https://localhost:7018${pdf.filePath}`}
                        download
                      >
                        Download
                      </a>
                      <button
                        onClick={async () => {
                          await axios.delete(
                            `${API_URL}/medicalresults/${pdf.id}`
                          );
                          toast.success("PDF deleted successfully.");
                          fetchPdfs(user.id);
                        }}
                      >
                        ❌
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
