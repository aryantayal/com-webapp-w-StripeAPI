import { ProductListProps } from "@/types";
import ProductCard from "./ProductCard";
import styles from "./ProductList.module.css";

const ProductList = ({ products }: ProductListProps) => {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No products match your search.</p>
      </div>
    );
  }

  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
