import styles from './SummaryCard.module.scss';
import PropTypes from 'prop-types';

const SummaryCard = ({ icon, label, value, color }) => {
  return (
    <div className={styles["summary-card"]} style={{ borderTopColor: color }}>
      <div className={styles["summary-icon"]}>{icon}</div>
      <div className={styles["summary-info"]}>
        <h4>{label}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
};

SummaryCard.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.node.isRequired,
  color: PropTypes.string.isRequired,
};

export default SummaryCard;
