import { motion } from "framer-motion";
import UserManagement from "../componentsAdminDash/UserManagement";
import Metrics from "../componentsAdminDash/Metrics";
import Errors from "../componentsAdminDash/Errors";
import { MedicalAnalysesGroup } from "../componentsAdminDash/MedicalAnalysesGroup";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};


export function Admin(){

  return (
    <>
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{ duration: 0.25 }}
      >
        <Metrics />
        <UserManagement />
        <MedicalAnalysesGroup />
        <Errors />
      </motion.div>
    </>
  );
}

export default Admin
