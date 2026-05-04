import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import styles from './ImageCarousel.module.scss';
import { useRef } from 'react'
import forterezEntrance2resized from "../assets/forterezEntrance2resized.png";
import vradultidesktop from "../assets/VR-adulti-desktop.jpg";
import vradultimobile from "../assets/VR-adulti-mobile.jpg";
import banner2big from "../assets/banner2big.png";
import banner2small from "../assets/banner2small.png";


export function ImageCarousel(){

  const isFirstRender = useRef(true);
  const shouldAnimate = !isFirstRender.current;

    // Preload all images on mount
  useEffect(() => {
    const allImages = [...imageSources.desktop, ...imageSources.mobile];
    allImages.forEach(img => {
      const preloadImg = new window.Image();
      preloadImg.src = img.src;
    });
  });

  // After first render, flip the flag
  useEffect(() => {
    isFirstRender.current = false;
  }, []);

  const imageSources = {
    desktop: [
      {
        src: banner2big,
        title: "Your Health, Our Forte",
        text: "At ForteRez, we believe precision and care go hand-in-hand. Our platform empowers medical professionals to deliver test results efficiently and securely.",
      },
      {
        src: forterezEntrance2resized,
        title: "Welcome to ForteRez",
        text: "A space built on trust, care, and innovation. Whether you're here for your medical results or to collaborate as a healthcare professional, ForteRez offers a seamless and welcoming experience.",
      },
      {
        src: vradultidesktop,
        title: "Redefining Healthcare Through VR",
        text: "Experience a new dimension in medical care. At ForteRez, we integrate virtual reality to offer immersive health education, anxiety-free lab result walkthroughs, and enhanced patient interaction.",
      },
    ],
    mobile: [
      {
        src: banner2small,
        title: "Your Health, Our Forte",
        text: "At ForteRez, we believe precision and care go hand-in-hand. Our platform empowers medical professionals to deliver test results efficiently and securely."
      },
      {
        src: forterezEntrance2resized,
        title: "Welcome to ForteRez",
        text: "A space built on trust, care, and innovation. ForteRez offers a seamless and welcoming experience to all it's patients.",
      },
      {
        src:  vradultimobile,
        title: "Redefining Healthcare Through VR",
        text: "Experience a new dimension. At ForteRez, we integrate virtual reality to offer immersive health education and anxiety-free lab result walkthroughs.",
      },
    ],
  };

  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1110);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1110);
    }

    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);

  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 7000);

    return () => clearInterval(interval);

  });

  const images = isMobile ? imageSources.mobile : imageSources.desktop;

  return (
    <>
      <div className={styles["slider-container"]}>
        <AnimatePresence>
          {images.map((img, i) =>
            i === index ? (
              <motion.div
                key={i}
                className={styles["slider-wrapper"]}
                {...(shouldAnimate && {
                  initial: { x: "100%" },
                  animate: { x: "0%" },
                  exit: { x: "-100%" },
                  transition: { duration: 1 },
                })}
              >
                <img
                  src={images[index].src}
                  alt="Slideshow"
                  className={styles["slider-image"]}
                />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
      </div>
      <div className={styles["text-motion-container"]}>
        <motion.p
            key={index}
            className={styles["text-container"]}
            {...(shouldAnimate && {
            initial: { opacity: 0 },  // Start with hidden text
            animate: { opacity: 1 },  // Fade in the text
            exit: { opacity: 0 },    // Fade out the text when leaving
            transition: {
              duration: 0.9,        // Fade-in duration
              ease: "easeInOut",    // Smooth transition
            }})}
          >
          <span className={styles["title-text"]}>{images[index].title}</span>
          <span className={styles["just-text"]}>{images[index].text}</span>
        </motion.p>
        </div>
    </>
  );

}

export default ImageCarousel