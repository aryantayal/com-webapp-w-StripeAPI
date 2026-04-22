"use client";

import Link from "next/link";
import Image from "next/image";
import { ProductCardProps } from "@/types";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/lib/ToastContext";
import { formatPrice } from "@/lib/format";
import styles from "./ProductCard.module.css";

const BADGE_LABEL: Record<string, string> = {
  new: "New",
  bestseller: "Bestseller",
  limited: "Limited",
};

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast(`${product.name} added to cart`, "success");
  };

  return (
    <article className={styles.card}>
      <Link
        href={`/products/${product.slug}`}
        className={styles.imageLink}
        aria-label={`View ${product.name}`}
      >
        <div className={styles.imageContainer}>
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
            width={400}
            height={400}
            className={styles.image}
          />
        </div>
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.rating} aria-label={`${product.rating} out of 5 stars`}>
            <span aria-hidden="true">★</span>
            {product.rating.toFixed(1)}
            <span className={styles.reviewCount}>({product.reviewCount})</span>
          </span>
        </div>
        <h3 className={styles.title}>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.footer}>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <button
            type="button"
            className={styles.button}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
