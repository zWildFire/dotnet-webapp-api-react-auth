import { useState, useEffect } from "react";
import styles from "./AboutUs.module.scss"
import "remixicon/fonts/remixicon.css";
import uniformForterez2 from "./../assets/uniformForteRez2.png";
import microscope1 from "./../assets/microscope1.webp";
import forterezLaboratory from "./../assets/forterezLaboratory.png";
import banner2big from "../assets/banner2big.png";
import banner2small from "../assets/banner2small.png";

export function AboutUs(){

  const imageSources = {
    desktop: [
      {
        src: banner2big,
      }
    ],
    mobile: [
      {
        src: banner2small,
      }
    ]
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth < 1110);

  useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth < 1110);
      }
  
      window.addEventListener("resize", handleResize);
      
      return () => window.removeEventListener("resize", handleResize);
  
    }, []);

    const images = isMobile ? imageSources.mobile : imageSources.desktop;

  return (
    <>
      <div className={styles["image-banner-container"]}>
        <img src={images[0].src} />
      </div>
      <div className={styles["line"]}></div>
      <div className={styles["about-us-body"]}>
        <div className={styles["image-text-container"]}>
          <img src={microscope1} />
          <h2>
            <i className="ri-microscope-line" />
            Advanced Technology
          </h2>
          <p>
            Our laboratory is equipped with the latest technology to 
            ensure accurate and reliable results. We use state-of-the-art 
            equipment and techniques to provide the best possible service 
            to our patients.
          </p>
        </div>
        <div className={styles["image-text-container"]}>
          <img src={uniformForterez2} />
          <h2>
            <i className="ri-dna-line" />
            Professionalism
          </h2>
          <p>
            Our team of highly trained professionals is dedicated to providing
            the best possible care to our patients. We adhere to the highest
            standards of professionalism and ethics in all our work.
          </p>
        </div>
        <div className={styles["image-text-container"]}>
          <img src={forterezLaboratory} />
          <h2>
            <i className="ri-hospital-line" />
            Modern Facilities
          </h2>
          <p>
            Our laboratory is designed to provide a comfortable and efficient
            environment for both our staff and patients. We have modern facilities
            that meet all health and safety regulations.
          </p>
        </div>
      </div>
    </>
  );
}

export default AboutUs