"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ShoppingCartTile from "@/components/ShoppingCartTile";
import { useCart, CART_CONSTANTS } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./cart.module.css";

const CartPage = () => {
  const {
    items,
    getCartItemsQuantity,
    getCartSubtotal,
    getCartTotal,
    isHydrated,
  } = useCart();
  const router = useRouter();

  if (!isHydrated) {
    return (
      <div className={styles.page}>
        <div className={styles.skeleton} aria-hidden="true" />
      </div>
    );
  }

  const itemCount = getCartItemsQuantity();
  const subtotal = getCartSubtotal();
  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= CART_CONSTANTS.SHIPPING_THRESHOLD_CENTS
      ? 0
      : CART_CONSTANTS.SHIPPING_FLAT_CENTS;
  const tax = Math.round(subtotal * CART_CONSTANTS.TAX_RATE);
  const total = getCartTotal();

  const amountAwayFromFreeShipping = Math.max(
    0,
    CART_CONSTANTS.SHIPPING_THRESHOLD_CENTS - subtotal
  );

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.empty}>
          <h1 className={styles.emptyTitle}>Your cart is empty.</h1>
          <p className={styles.emptyBody}>
            Looking for something? Start with the collection.
          </p>
          <Link href="/shop" className={styles.emptyButton}>
            Shop the collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Your cart</h1>
        <p className={styles.subtitle}>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </p>
      </header>

      <div className={styles.layout}>
        <div className={styles.items}>
          <ShoppingCartTile />
        </div>

        <aside className={styles.summary} aria-labelledby="summary-title">
          <h2 id="summary-title" className={styles.summaryTitle}>
            Order summary
          </h2>

          {amountAwayFromFreeShipping > 0 && (
            <div className={styles.shippingNotice}>
              Add <strong>{formatPrice(amountAwayFromFreeShipping)}</strong> to
              unlock free shipping.
            </div>
          )}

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
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className={styles.checkoutButton}
            onClick={() => router.push("/checkout")}
          >
            Checkout · {formatPrice(total)}
          </button>

          <Link href="/shop" className={styles.continueLink}>
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;
