"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import ShoppingCartTile from "@/components/ShoppingCartTile";
import { useCart, CART_CONSTANTS } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./checkout.module.css";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

const Checkout = () => {
  const {
    items,
    getCartTotal,
    getCartSubtotal,
    isHydrated,
  } = useCart();
  const router = useRouter();

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [chargeAmount, setChargeAmount] = useState(0);

  useEffect(() => {
    if (!isHydrated) return;
    if (items.length === 0) {
      router.replace("/cart");
      return;
    }

    const amount = getCartTotal();
    if (amount <= 0) return;
    setChargeAmount(amount);

    let cancelled = false;
    const controller = new AbortController();

    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Payment init failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (data?.clientSecret) setClientSecret(data.clientSecret);
        else setLoadError("Could not initialize payment.");
      })
      .catch((err) => {
        if (cancelled || err.name === "AbortError") return;
        setLoadError(
          "We couldn't reach our payment provider. Please try again."
        );
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
    // We intentionally lock the charge amount at mount/hydration.
    // If the user edits the cart after, they'll need to return to /cart.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated]);

  const subtotal = getCartSubtotal();
  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= CART_CONSTANTS.SHIPPING_THRESHOLD_CENTS
      ? 0
      : CART_CONSTANTS.SHIPPING_FLAT_CENTS;
  const tax = Math.round(subtotal * CART_CONSTANTS.TAX_RATE);
  const currentTotal = subtotal + shipping + tax;

  const cartChanged = chargeAmount > 0 && chargeAmount !== currentTotal;

  const options = useMemo(
    () =>
      clientSecret
        ? {
            clientSecret,
            appearance: {
              theme: "stripe" as const,
              variables: {
                colorPrimary: "#0f766e",
                colorText: "#0c0a09",
                colorBackground: "#ffffff",
                fontFamily: "Inter, system-ui, sans-serif",
                borderRadius: "10px",
              },
            },
          }
        : undefined,
    [clientSecret]
  );

  if (!isHydrated) {
    return (
      <div className={styles.page}>
        <div className={styles.skeleton} aria-hidden="true" />
      </div>
    );
  }

  if (!stripePromise) {
    return (
      <div className={styles.page}>
        <div className={styles.setupMessage}>
          <h1>Payments aren&rsquo;t configured.</h1>
          <p>
            Set <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> and{" "}
            <code>STRIPE_SECRET_KEY</code> in <code>.env.local</code> to enable
            checkout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Checkout</h1>
        <Link href="/cart" className={styles.backLink}>
          ← Back to cart
        </Link>
      </header>

      <div className={styles.layout}>
        <section className={styles.formColumn} aria-label="Payment details">
          {loadError ? (
            <div className={styles.errorBox}>
              {loadError}
              <button
                type="button"
                onClick={() => window.location.reload()}
                className={styles.retry}
              >
                Retry
              </button>
            </div>
          ) : cartChanged ? (
            <div className={styles.warnBox}>
              Your cart changed. <Link href="/cart">Return to cart</Link> to
              refresh the total.
            </div>
          ) : clientSecret && options ? (
            <Elements stripe={stripePromise} options={options}>
              <CheckoutForm amount={chargeAmount} />
            </Elements>
          ) : (
            <div className={styles.loadingBox}>Preparing secure checkout…</div>
          )}
        </section>

        <aside className={styles.summary} aria-labelledby="summary-title">
          <h2 id="summary-title" className={styles.summaryTitle}>
            Order summary
          </h2>
          <ShoppingCartTile editable={false} />
          <dl className={styles.rows}>
            <div className={styles.row}>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className={styles.row}>
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
            </div>
            <div className={styles.row}>
              <dt>Estimated tax</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className={`${styles.row} ${styles.totalRow}`}>
              <dt>Total</dt>
              <dd>{formatPrice(currentTotal)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
