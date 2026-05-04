import { motion } from "framer-motion";
import { ResetPasswordBody } from "../components/ResetPasswordBody";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

export function ResetPassword() {

  return (
    <>
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{ duration: 0.25 }}
      >
        <ResetPasswordBody />
      </motion.div>
    </>
  );
}

export default ResetPassword;