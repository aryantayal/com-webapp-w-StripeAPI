import type { Metadata } from "next";
import ShopBrowser from "./ShopBrowser";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse the full Nimbus collection — apparel, accessories, and more.",
};

export default function ShopPage() {
  return <ShopBrowser products={products} />;
}
