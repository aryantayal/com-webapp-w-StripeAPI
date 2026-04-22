"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import { useCart } from "@/lib/CartContext";
import Logo from "./Logo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
];

const Navbar = () => {
  const { getCartItemsQuantity, isHydrated } = useCart();
  const pathname = usePathname();
  const count = isHydrated ? getCartItemsQuantity() : 0;

  return (
    <header className={styles.header}>
      <nav
        className={styles.navbar}
        role="navigation"
        aria-label="Main navigation"
      >
        <Link href="/" className={styles.brand} aria-label="Nimbus — home">
          <Logo className={styles.brandMark} />
          <span className={styles.brandName}>Nimbus</span>
        </Link>

        <ul className={styles.navLinks}>
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${
                    isActive ? styles.navLinkActive : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link href="/cart" className={styles.cartLink} aria-label="Open cart">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.35 2.7A1 1 0 0 0 6.54 17H19" />
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="18" cy="20" r="1.4" />
          </svg>
          <span className={styles.cartLabel}>Cart</span>
          {count > 0 && (
            <span
              className={styles.cartBadge}
              aria-label={`${count} items in cart`}
            >
              {count}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
