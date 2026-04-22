"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./SuccessPage.module.css";

const SuccessContent = () => {
  const searchParams = useSearchParams();
  const { clearCart, isHydrated } = useCart();

  const rawAmount = searchParams.get("amount");
  const redirectStatus = searchParams.get("redirect_status");
  const paymentIntent = searchParams.get("payment_intent");

  const parsedAmount = rawAmount ? Number(rawAmount) : NaN;
  const hasAmount = Number.isFinite(parsedAmount) && parsedAmount > 0;

  const succeeded =
    redirectStatus === null || redirectStatus === "succeeded";

  useEffect(() => {
    if (isHydrated && succeeded) {
      clearCart();
    }
  }, [isHydrated, succeeded, clearCart]);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconWrap} aria-hidden="true">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h1 className={styles.title}>Order confirmed.</h1>
        <p className={styles.subtitle}>
          Thanks for supporting a small, slow-growing brand. A confirmation is
          on its way to your inbox.
        </p>

        <dl className={styles.meta}>
          {hasAmount && (
            <div>
              <dt>Total charged</dt>
              <dd>{formatPrice(parsedAmount)}</dd>
            </div>
          )}
          {paymentIntent && (
            <div>
              <dt>Reference</dt>
              <dd className={styles.mono}>
                {paymentIntent.slice(0, 12)}…
              </dd>
            </div>
          )}
        </dl>

        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Back to home
          </Link>
          <Link href="/shop" className={styles.secondary}>
            Keep browsing →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function SuccessPage() {
  return (
    <Suspense
      fallback={<div className={styles.loading}>Preparing confirmation…</div>}
    >
      <SuccessContent />
    </Suspense>
  );
}
