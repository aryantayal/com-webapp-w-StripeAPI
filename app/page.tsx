import Link from "next/link";
import ProductList from "@/components/ProductList";
import Newsletter from "@/components/Newsletter";
import { products } from "@/lib/products";
import styles from "./page.module.css";

const features = [
  {
    title: "Made to last",
    body: "Natural fibers, deliberate construction, and suppliers we've vetted in person.",
  },
  {
    title: "Honest pricing",
    body: "No seasonal markdowns. One fair price set by what the goods cost to make.",
  },
  {
    title: "Free returns",
    body: "Thirty days, no questions. We'll even cover the label.",
  },
];

const stats = [
  { value: "18", label: "Studios we partner with" },
  { value: "9", label: "Countries we source from" },
  { value: "4.8★", label: "Average review score" },
];

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Spring collection · 2026</span>
          <h1 id="hero-title" className={styles.heroTitle}>
            Everyday essentials,<br />
            <em className={styles.heroEmphasis}>thoughtfully designed.</em>
          </h1>
          <p className={styles.heroSubtitle}>
            A small, considered collection of apparel and accessories — chosen
            for how they wear, age, and quietly improve a day.
          </p>
          <div className={styles.heroActions}>
            <Link href="/shop" className={styles.primaryButton}>
              Shop the collection
            </Link>
            <Link href="#featured" className={styles.secondaryButton}>
              Featured products →
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={`${styles.heroCard} ${styles.heroCardOne}`} />
          <div className={`${styles.heroCard} ${styles.heroCardTwo}`} />
          <div className={`${styles.heroCard} ${styles.heroCardThree}`} />
        </div>
      </section>

      <section className={styles.stats} aria-label="By the numbers">
        <div className={styles.statsInner}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="featured"
        className={styles.section}
        aria-labelledby="featured-title"
      >
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.sectionEyebrow}>Featured</span>
            <h2 id="featured-title" className={styles.sectionTitle}>
              Picks from the collection
            </h2>
          </div>
          <Link href="/shop" className={styles.sectionLink}>
            View all →
          </Link>
        </div>
        <ProductList products={featured} />
      </section>

      <section className={styles.features} aria-labelledby="features-title">
        <div className={styles.featuresInner}>
          <h2 id="features-title" className={styles.sectionTitle}>
            Why Nimbus.
          </h2>
          <div className={styles.featureGrid}>
            {features.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureNumber}>
                  {String(features.indexOf(f) + 1).padStart(2, "0")}
                </div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureBody}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
