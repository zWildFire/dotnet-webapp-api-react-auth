import styles from "./MedicalAnalysesPrice.module.scss";
import {useState} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = "https://localhost:7018/api/medicalanalyses";

export function MedicalAnalysesPrice() {
  const [testId, setTestId] = useState("");
  const [test, setTest] = useState(null);
  const [newPrice, setNewPrice] = useState("");

  const handleSearch = async () => {
    setTest(null);
    try {
      const res = await axios.get(`${API_URL}/${testId}`);
      setTest(res.data);
      setNewPrice(res.data.price);
      toast.success("Test found.");
    } catch {
      toast.error("Test not found.");
    }
  };

  const handlePriceChange = async () => {
    try {
      await axios.put(`${API_URL}/${testId}/price`, newPrice, {
    headers: { 'Content-Type': 'application/json' }
  });
      setTest({ ...test, price: newPrice });
      toast.success("Price updated!");
    } catch {
      toast.error("Failed to update price.");
    }
  };

  return (
    <div className={styles["medical-analyses-price-container"]}>
      <h2>Adjust Price</h2>
      <label>Medical Test - ID</label>
      <input
        type="text"
        placeholder="ID"
        value={testId}
        onChange={(e) => setTestId(e.target.value)}
      />
      <button onClick={handleSearch} className={styles["search-test-button"]}>
        Search
      </button>
      <AnimatePresence mode="wait">
        {test && (
          <motion.div
            key="emailData"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles["test-details-container"]}>
              <p>
                Name: <span className={styles["test-color"]}>{test.name}</span>
              </p>
              <p>
                Current Price:{" "}
                <span className={styles["test-color"]}>{test.price}</span>
              </p>
              <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
              />
              <button
                onClick={handlePriceChange}
                className={styles["change-price-button"]}
              >
                Update Price
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

}

export default MedicalAnalysesPrice;