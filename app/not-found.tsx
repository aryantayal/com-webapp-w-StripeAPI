import Link from "next/link";
import styles from "./fallback.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>This page wandered off.</h1>
        <p className={styles.body}>
          The link you followed may be broken, or the page has been moved.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Back to home
          </Link>
          <Link href="/shop" className={styles.secondary}>
            Browse the collection →
          </Link>
        </div>
      </div>
    </div>
  );
}
