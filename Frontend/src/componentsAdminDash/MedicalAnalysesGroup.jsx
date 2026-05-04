import styles from "./MedicalAnalysesGroup.module.scss";
import MedicalAnalysesPrice from "./MedicalAnalysesPrice";
import MedicalAnalysesFilter from "./MedicalAnalysesFilter";

export function MedicalAnalysesGroup() {
  return (
    <div className={styles["medical-analyses-group-container"]}>
      <h2>Medical Analyses</h2>
      <MedicalAnalysesFilter />
      <MedicalAnalysesPrice />
    </div>
  );
}
