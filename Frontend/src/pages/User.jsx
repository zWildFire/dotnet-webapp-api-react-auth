import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import PdfViewer from "../components/PdfViewer";
import UserMedicalHistory from "../components/UserMedicalHistory";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext"; // adjust path as needed

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const API_URL = "https://localhost:7018/api";

// const fileUrl = "http://localhost:5173/paulaMarks.pdf";

export function User(){
  const { user } = useContext(AuthContext);
  const email = user?.email;
  const [selectedPdf, setSelectedPdf] = useState(null);

   useEffect(() => {
    const fetchUserAndLatestResult = async () => {
      try {
        // 1. Fetch user by email
        const userRes = await axios.get(`${API_URL}/users/by-email/${email}`);

        const userId = userRes.data.id;

        const latestRes = await axios.get(`${API_URL}/medicalresults/latest`, {
          params: { userId }
        });
        if (latestRes.data && latestRes.data.filePath) {
          setSelectedPdf(`https://localhost:7018${latestRes.data.filePath}`);
        } else {
          setSelectedPdf(null);
        }
        } catch {
        setSelectedPdf(null);
      }
    };

    if (email) fetchUserAndLatestResult();
  }, [email]);

  return (
    <>
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{ duration: 0.25 }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
          }}
        >
          <UserMedicalHistory onViewPdf={setSelectedPdf} />
          {selectedPdf && <PdfViewer fileUrl={selectedPdf} />}
        </div>
      </motion.div>
    </>
  );
}

export default User
