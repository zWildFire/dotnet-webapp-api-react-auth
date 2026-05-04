import { ImageCarousel } from "./../components/ImageCarousel"
import { HomeBody } from "./../components/HomeBody"
import { motion } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};


export function Home(){

  return (
    <>
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{ duration: 0.25 }}
      >
        <ImageCarousel  />
        <HomeBody />
      </motion.div>
    </>
  );
}

export default Home
