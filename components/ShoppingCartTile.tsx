"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./ShoppingCartTile.module.css";

type Props = {
  editable?: boolean;
};

const ShoppingCartTile = ({ editable = true }: Props) => {
  const { items, removeFromCart, updateQuantity } = useCart();

  return (
    <ul className={styles.list} aria-label="Cart items">
      {items.map((item) => {
        const lineTotal = item.price * item.quantity;
        return (
          <li className={styles.item} key={item.id}>
            <Link
              href={`/products/${item.slug}`}
              className={styles.imageLink}
              aria-label={`View ${item.name}`}
            >
              <Image
                src={item.imageUrl}
                alt={item.name}
                width={120}
                height={120}
                className={styles.image}
              />
            </Link>
            <div className={styles.content}>
              <div className={styles.headRow}>
                <div>
                  <h3 className={styles.title}>
                    <Link href={`/products/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p className={styles.category}>{item.category}</p>
                </div>
                <p className={styles.lineTotal}>{formatPrice(lineTotal)}</p>
              </div>

              <div className={styles.meta}>
                <p className={styles.unitPrice}>
                  {formatPrice(item.price)} each
                </p>
              </div>

              {editable ? (
                <div className={styles.actions}>
                  <div
                    className={styles.qty}
                    role="group"
                    aria-label={`Quantity of ${item.name}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span aria-live="polite" className={styles.qtyValue}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className={styles.remove}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <p className={styles.quantityReadOnly}>Qty {item.quantity}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ShoppingCartTile;
