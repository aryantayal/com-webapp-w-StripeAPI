"use client";

import Link from "next/link";
import { useEffect } from "react";
import styles from "./fallback.module.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error);
    }
  }, [error]);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.code}>500</div>
        <h1 className={styles.title}>Something went wrong.</h1>
        <p className={styles.body}>
          An unexpected error interrupted your session. You can try again, or
          head back home.
        </p>
        {error.digest && (
          <p className={styles.digest}>
            Reference: <code>{error.digest}</code>
          </p>
        )}
        <div className={styles.actions}>
          <button
            type="button"
            onClick={() => reset()}
            className={styles.primary}
          >
            Try again
          </button>
          <Link href="/" className={styles.secondary}>
            Back to home →
          </Link>
        </div>
      </div>
    </div>
  );
}
