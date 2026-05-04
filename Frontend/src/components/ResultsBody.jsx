import styles from "./ResultsBody.module.scss"
import { LoginSwitcher } from "./LoginSwitcher"

export function ResultsBody() {

  return (
    <>
      <div className={styles["title-box"]}>
        <h1>Analyses Results</h1>
        <p>HELPFUL INFORMATION</p>
      </div>
      <LoginSwitcher />
    </>
  );

}

export default ResultsBody