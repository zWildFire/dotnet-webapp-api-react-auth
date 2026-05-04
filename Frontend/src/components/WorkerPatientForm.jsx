import { useState } from "react";
import styles from "./WorkerPatientForm.module.scss";
import toast from "react-hot-toast";

const API_URL = "https://localhost:7018/api";

const WorkerPatientForm = () => {
  const [hasSearched, setHasSearched] = useState(false);
  const [userObject, setUserObject] = useState(null);
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [details, setDetails] = useState({
    firstName: "",
    lastName: "",
    cnp: "",
    dateOfBirth: "",
  });
  
  // function validateCNP(cnp) {
  //   if (!/^[0-9]{13}$/.test(cnp)) return false;

  //   const hash = [2, 7, 9, 1, 4, 6, 3, 5, 8, 2, 7, 9];
  //   const checkDigit = parseInt(cnp[12], 10);
  //   let sum = 0;

  //   for (let i = 0; i < 12; i++) {
  //     sum += parseInt(cnp[i], 10) * hash[i];
  //   }

  //   let remainder = sum % 11;
  //   if (remainder === 10) remainder = 1;

  //   return remainder === checkDigit;
  // }

  function validateCNP(cnp) {
    // Must be exactly 13 digits
    if (!/^\d{13}$/.test(cnp)) {
      return "CNP must be exactly 13 digits.";
    }

    return null; // valid
  }


  const searchUser = async () => {
    setHasSearched(true);
    const res = await fetch(`${API_URL}/users/by-email-only/${email}`);
    if (res.ok) {
      const data = await res.json();
      toast.success("User found.");
      setUserId(data.id);
      setUserObject(data);
      setDetails({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        cnp: data.cnp || "",
        dateOfBirth: convertToInputDateFormat(data.dateOfBirth) || "",
      });
    } else {
      toast.error("User not found.");
      setUserId("");
      setDetails({
        firstName: "",
        lastName: "",
        cnp: "",
        dateOfBirth: "",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // CNP validation
    const cnpError = validateCNP(details.cnp);
    if (cnpError) {
      toast.error(cnpError);
      return;
    }

    const isUpdate = !!(userObject && userObject.firstName);

    const url = `${API_URL}/userdetails`;
    const method = isUpdate ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...details,
        userId,
      }),
    });

    if (res.ok) {
      toast.success(isUpdate ? "User details updated." : "User details saved.");
    } else {
      // Try to read the error message from the backend
      let errorMsg = "Error saving user details.";
      try {
        const text = await res.text();
        if (text) errorMsg = text;
      } catch {
        // Intentionally ignored
      }
      toast.error(errorMsg);
    }
  };

  function convertToInputDateFormat(dateStr) {
    // Expects "dd/MM/yyyy"
    if (!dateStr) return "";
    const [day, month, year] = dateStr.split("/");
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return (
    <div className={styles["worker-form"]}>
      <h2>Assign Patient Details</h2>
      <label htmlFor="email" className={styles["email-label"]}>
        Search User by Email:
      </label>
      <div className={styles["search-section"]}>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={searchUser}>Search</button>
      </div>

      {hasSearched && userId && (
        <div className={styles["user-info-animate"]}>
        <form onSubmit={handleSubmit}>
          <h3 className={styles["patient-info-title"]}>Patient Info</h3>
          <div className={styles["input-row"]}>
            <strong className={styles["placeholder-text"]}>First Name:</strong>
            <input
              type="text"
              className={styles["input-field"]}
              value={details.firstName}
              onChange={(e) =>
                setDetails({ ...details, firstName: e.target.value })
              }
              required
            />
          </div>
          <div className={styles["input-row"]}>
            <strong className={styles["placeholder-text"]}>Last Name:</strong>
            <input
              type="text"
              className={styles["input-field"]}
              value={details.lastName}
              onChange={(e) =>
                setDetails({ ...details, lastName: e.target.value })
              }
              required
            />
          </div>
          <div className={styles["input-row"]}>
            <strong className={styles["placeholder-text"]}>CNP:</strong>
            <input
              type="text"
              className={styles["input-field"]}
              value={details.cnp}
              onChange={(e) => setDetails({ ...details, cnp: e.target.value })}
              required
            />
          </div>
          <div className={styles["input-row"]}>
            <strong className={styles["placeholder-text"]}>Date of Birth:</strong>
            <input
              type="date"
              className={styles["input-field"]}
              value={details.dateOfBirth}
              onChange={(e) =>
                setDetails({ ...details, dateOfBirth: e.target.value })
              }
              required
            />
          </div>
          <button type="submit">
            <i className="ri-save-line" style={{fontWeight: "500", marginRight: "10px", fontSize: "1.2rem"}}></i>
            Save
          </button>
        </form>
        </div>
      )}
    </div>
  );
};

export default WorkerPatientForm;
