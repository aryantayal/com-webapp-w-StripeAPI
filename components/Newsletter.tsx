"use client";

import { FormEvent, useState } from "react";
import { useToast } from "@/lib/ToastContext";
import styles from "./Newsletter.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      showToast("You're on the list. Welcome to Nimbus.", "success");
      setEmail("");
      setSubmitting(false);
    }, 600);
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-title">
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 id="newsletter-title" className={styles.title}>
            Notes from the studio.
          </h2>
          <p className={styles.subtitle}>
            New drops, material stories, and the occasional reading list — no
            more than twice a month.
          </p>
        </div>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label htmlFor="newsletter-email" className="visually-hidden">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
          />
          <button
            type="submit"
            className={styles.button}
            disabled={submitting}
          >
            {submitting ? "…" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
