import { motion } from "framer-motion";
import { ForgotPasswordForm } from "../components/ForgotPasswordForm";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

export function ForgotPassword(){

  return (
    <>
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{ duration: 0.25 }}
      >
        <ForgotPasswordForm />
      </motion.div>
    </>
  );
}

export default ForgotPassword