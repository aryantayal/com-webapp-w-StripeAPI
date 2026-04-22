import Link from "next/link";
import styles from "./Footer.module.css";
import Logo from "./Logo";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.brandSection}>
          <div className={styles.brand}>
            <Logo className={styles.brandMark} />
            <span className={styles.brandName}>Nimbus</span>
          </div>
          <p className={styles.tagline}>
            Everyday essentials, thoughtfully designed. A small catalog chosen
            for quality, craft, and character.
          </p>
        </div>

        <div className={styles.section}>
          <h3 className={styles.heading}>Shop</h3>
          <ul className={styles.list}>
            <li>
              <Link href="/shop">All products</Link>
            </li>
            <li>
              <Link href="/shop?category=apparel">Apparel</Link>
            </li>
            <li>
              <Link href="/shop?category=accessories">Accessories</Link>
            </li>
            <li>
              <Link href="/cart">Cart</Link>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3 className={styles.heading}>Company</h3>
          <ul className={styles.list}>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Materials</a>
            </li>
            <li>
              <a href="#">Journal</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3 className={styles.heading}>Support</h3>
          <ul className={styles.list}>
            <li>hello@nimbus.store</li>
            <li>Mon–Fri, 9–5 PT</li>
            <li>
              <a href="#">Shipping & returns</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.meta}>
        <div className={styles.metaInner}>
          <p>© {year} Nimbus. All rights reserved.</p>
          <p>
            Built with Next.js and{" "}
            <a
              href="https://stripe.com"
              target="_blank"
              rel="noreferrer noopener"
            >
              Stripe
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
