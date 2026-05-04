import SummaryCard from "./SummaryCard";
import { useState, useEffect } from "react";
import styles from "./Metrics.module.scss";
import { FaFileMedical, FaUserPlus } from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";
import { MdFileUpload } from "react-icons/md";
import CountUp from "react-countup";

const API_URL = "https://localhost:7018";

const AdminDashboard = () => {
  const [uploadsToday, setUploadsToday] = useState(0);
  const [newUsersToday, setNewUsersToday] = useState(0);
  const [totalResultsUploaded, setTotalResultsUploaded] = useState(0);
  const [totalAccountsCreated, setTotalAccountsCreated] = useState(0);

  useEffect(() => {
    // Upload count
    fetch(`${API_URL}/api/metrics/upload-count`)
      .then((res) => res.json())
      .then((data) => {
        setUploadsToday(data.today);
        setTotalResultsUploaded(data.total);
      });

    // Account count
    fetch(`${API_URL}/api/metrics/account-count`)
      .then((res) => res.json())
      .then((data) => {
        setNewUsersToday(data.today);
        setTotalAccountsCreated(data.total);
      });
  }, []);

  return (
    <div className={styles["metrics-container"]}>
      <h2 className={styles["metrics-title"]}>Activity Summary</h2>
      <div className={styles["summary-grid"]}>
        <SummaryCard
          icon={<FaFileMedical style={{fontSize: "26px"}}/>}
          label="Test Results Uploaded Today"
          value={<CountUp Up start={0} end={uploadsToday} duration={2} />}
          color="#4caf50"
          
        />
        <SummaryCard
          icon={<FaUserPlus style={{fontSize: "28px"}}/>}
          label="New Users Today"
          value={<CountUp start={0} end={newUsersToday} duration={2} />}
          color="#2196f3"
        />
        <SummaryCard
          icon={<MdFileUpload style={{fontSize: "30px"}}/>}
          label="Total Results Uploaded"
          value={<CountUp start={0} end={totalResultsUploaded} duration={2} />}
          color="#ff9800"
        />
        <SummaryCard
          icon={<MdAccountCircle style={{fontSize: "30px"}}/>}
          label="Total Accounts Created"
          value={<CountUp start={0} end={totalAccountsCreated} duration={2} />}
          color="#7434eb"
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
