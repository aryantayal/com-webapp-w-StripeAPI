"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/types";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/lib/ToastContext";
import { formatPrice } from "@/lib/format";
import styles from "./product.module.css";

const BADGE_LABEL: Record<string, string> = {
  new: "New",
  bestseller: "Bestseller",
  limited: "Limited",
};

const ProductDetail = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    showToast(
      `${product.name}${quantity > 1 ? ` (x${quantity})` : ""} added to cart`,
      "success"
    );
  };

  return (
    <section className={styles.detail}>
      <div className={styles.media}>
        {product.badge && (
          <span
            className={`${styles.badge} ${styles[`badge_${product.badge}`]}`}
          >
            {BADGE_LABEL[product.badge]}
          </span>
        )}
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={720}
          height={720}
          className={styles.image}
          priority
        />
      </div>

      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h1 className={styles.name}>{product.name}</h1>
        <div className={styles.ratingRow}>
          <span className={styles.rating} aria-label={`${product.rating} out of 5 stars`}>
            <span aria-hidden="true">★</span>
            {product.rating.toFixed(1)}
          </span>
          <span className={styles.reviews}>
            {product.reviewCount.toLocaleString()} reviews
          </span>
        </div>

        <p className={styles.price}>{formatPrice(product.price)}</p>

        <p className={styles.longDescription}>{product.longDescription}</p>

        <ul className={styles.details}>
          {product.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <div className={styles.actions}>
          <div className={styles.qty} role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span aria-live="polite" className={styles.qtyValue}>
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              aria-label="Increase quantity"
              disabled={quantity >= 10}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={styles.addButton}
          >
            Add to cart · {formatPrice(product.price * quantity)}
          </button>
        </div>

        <dl className={styles.shipping}>
          <div>
            <dt>Shipping</dt>
            <dd>Free on orders over $150</dd>
          </div>
          <div>
            <dt>Returns</dt>
            <dd>30 days, free</dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default ProductDetail;
