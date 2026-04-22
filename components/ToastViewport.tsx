"use client";

import { useToast } from "@/lib/ToastContext";
import styles from "./ToastViewport.module.css";

const ICONS: Record<string, string> = {
  success: "✓",
  error: "!",
  info: "i",
};

const ToastViewport = () => {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      className={styles.viewport}
      aria-live="polite"
      aria-atomic="true"
      role="status"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${styles.toast} ${styles[toast.variant]}`}
        >
          <span className={styles.icon} aria-hidden="true">
            {ICONS[toast.variant]}
          </span>
          <span className={styles.message}>{toast.message}</span>
          <button
            type="button"
            className={styles.close}
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastViewport;
