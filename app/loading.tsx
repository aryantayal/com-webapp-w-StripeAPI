import styles from "./fallback.module.css";

export default function Loading() {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} aria-label="Loading" role="status">
        <span className={styles.spinnerDot} />
        <span className={styles.spinnerDot} />
        <span className={styles.spinnerDot} />
      </div>
    </div>
  );
}
