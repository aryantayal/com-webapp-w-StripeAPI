"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import ProductList from "@/components/ProductList";
import { categories } from "@/lib/products";
import { Product, Category } from "@/types";
import styles from "./shop.module.css";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

type FilterValue = Category | "all";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
};

function isCategory(value: string | null): value is FilterValue {
  return (
    value === "all" ||
    value === "apparel" ||
    value === "accessories" ||
    value === "home"
  );
}

const ShopBrowser = ({ products }: { products: Product[] }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const urlCategory = searchParams.get("category");
  const initialCategory: FilterValue = isCategory(urlCategory)
    ? urlCategory
    : "all";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterValue>(initialCategory);
  const [sort, setSort] = useState<SortOption>("featured");

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [category, pathname, router, searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (q.length > 0) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
      default:
        break;
    }

    return list;
  }, [products, query, category, sort]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>The collection</span>
        <h1 className={styles.title}>Shop everything.</h1>
        <p className={styles.subtitle}>
          {products.length} pieces, each chosen for how it wears in.
        </p>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.search}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={styles.searchIcon}
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Search products"
          />
        </div>

        <div className={styles.categoryGroup} role="tablist" aria-label="Category">
          {categories.map((c) => (
            <button
              key={c.value}
              type="button"
              role="tab"
              aria-selected={category === c.value}
              className={`${styles.categoryChip} ${
                category === c.value ? styles.categoryChipActive : ""
              }`}
              onClick={() => setCategory(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className={styles.sortWrap}>
          <label htmlFor="sort" className="visually-hidden">
            Sort by
          </label>
          <select
            id="sort"
            className={styles.sort}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => (
              <option key={opt} value={opt}>
                {SORT_LABELS[opt]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>

      <ProductList products={filtered} />
    </div>
  );
};

export default ShopBrowser;
