import { motion } from "framer-motion";
import WorkerPatientForm from "../components/WorkerPatientForm";
import WorkerPageWireframe from "../components/WorkerPageWireframe";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};


export function Worker(){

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
            justifyContent: "space-evenly",
            flexWrap: "wrap",
            alignItems: "flex-start"
          }}
        >
          <WorkerPageWireframe />
          <WorkerPatientForm />
        </div>
      </motion.div>
    </>
  );
}

export default Worker
