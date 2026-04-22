"use client";

import React, { useState } from "react";
import {
  useStripe,
  useElements,
  PaymentElement,
  AddressElement,
} from "@stripe/react-stripe-js";
import { formatPrice } from "@/lib/format";
import styles from "./CheckoutForm.module.css";

const CheckoutForm = ({ amount }: { amount: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState<string>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(undefined);

    if (!stripe || !elements) {
      setErrorMessage("Payment is not ready yet. Please wait a moment.");
      return;
    }

    setLoading(true);

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setErrorMessage(
        submitError.message ?? "Please check your details and try again."
      );
      setLoading(false);
      return;
    }

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/success?amount=${amount}`,
      },
    });

    if (error) {
      setErrorMessage(error.message ?? "Something went wrong. Please retry.");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Checkout form"
      className={styles.form}
    >
      <section className={styles.section}>
        <h3 className={styles.sectionTitle} id="shipping-info">
          Shipping address
        </h3>
        <AddressElement
          options={{ mode: "shipping" }}
          aria-labelledby="shipping-info"
        />
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle} id="payment-info">
          Payment
        </h3>
        <PaymentElement aria-labelledby="payment-info" />
      </section>

      <button
        type="submit"
        className={styles.payButton}
        disabled={!stripe || loading}
        aria-disabled={!stripe || loading}
      >
        {loading ? "Processing…" : `Pay ${formatPrice(amount)}`}
      </button>

      {errorMessage && (
        <div className={styles.errorMessage} role="alert">
          {errorMessage}
        </div>
      )}

      <p className={styles.secureNote}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        Payments processed securely by Stripe. We never store your card.
      </p>
    </form>
  );
};

export default CheckoutForm;
