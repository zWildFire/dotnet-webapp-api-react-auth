import styles from "./HomeBody.module.scss"
import "remixicon/fonts/remixicon.css";
import forterezIllustration from "./../assets/forterezIllustration.webp";
import forterezIllustration3 from "./../assets/forterezIllustration3.webp";
import forterezIllustration2 from "./../assets/forterezIllustration2.webp";

export function HomeBody(){

  const sideText = {
    firstGroup: [
      {
        miniTitle: "BE SAFE WITH US",
        bigTitle: "PROTECT YOUR HEALTH WITH PERIODIC CHECK-UPS",
        text: "Periodic health check-ups are essential because they help detect potential health issues before they become serious. Early detection can lead to more effective treatment, improving your chances of a healthier life. Regular check-ups matter because they allow doctors to identify risk factors and recommend lifestyle changes to help prevent diseases. Many illnesses, like hypertension and diabetes, develop silently, and routine tests help catch them before complications arise.",
      },
    ],

    secondGroup: [
      {
        miniTitle: "LIVE YOU BEST LIFE",
        bigTitle: "SMALL DAILY CHOICES, LIFELONG BENEFITS",
        text: "Your heart works hard for you every second — give it the care it deserves! Embrace a heart-healthy lifestyle by eating smart with fresh vegetables, lean proteins like salmon, and leafy greens. Stay active by moving your body for at least 30 minutes each day to strengthen your heart and boost your mood. Hydrate well, as water is essential to keep your body and heart functioning properly. Don’t forget to manage stress — take breaks, breathe deeply, and make time for things that bring you joy. Strong hearts are built with consistency. Start today — your future self will thank you.",
      },
    ],

    thirdGroup: [
      {
        miniTitle: "BIG DISCOUNTS",
        bigTitle: "FORTEREZ DISCOUNTS FOR YOU",
        text: "Keeping an eye on health has never been easier! We’re offering an exclusive 30% discount on blood tests for children and students, because early detection and prevention matter. Whether it’s a routine check-up or a specific health concern, this special offer ensures that young minds and growing bodies receive the care they deserve at a more affordable price. Take advantage of this opportunity to stay proactive and prioritize well-being without worrying about cost. Book an appointment today and give health the attention it needs!",
      },
    ],

  };

  return(
    <>
      <div className={styles["home-body-container"]}>
        {/*First image with text */}
        <div className={styles["image-text-container"]}>
          <img src={forterezIllustration}/>
          <div className={styles["text-container"]}>
            <h3>{sideText.firstGroup[0].miniTitle}</h3>
            <h2>{sideText.firstGroup[0].bigTitle}</h2>
            <p>{sideText.firstGroup[0].text}</p>
          </div>
        </div>
        {/*Second image with text */}
        <div className={styles["image-text-container"]}>
          <div className={styles["opposite-text-container"]}>
            <h3>{sideText.secondGroup[0].miniTitle}</h3>
            <h2>{sideText.secondGroup[0].bigTitle}</h2>
            <p>{sideText.secondGroup[0].text}</p>
          </div>
          <img src={forterezIllustration2}/>
        </div>
        {/*Third image with text */}
        <div className={styles["image-text-container"]}>
          <img src={forterezIllustration3}/>
          <div className={styles["text-container"]}>
            <h3>{sideText.thirdGroup[0].miniTitle}</h3>
            <h2>{sideText.thirdGroup[0].bigTitle}</h2>
            <p>{sideText.thirdGroup[0].text}</p>
          </div>
        </div>
      </div>
    </>
  )

}

export default HomeBody