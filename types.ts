export type Category = "apparel" | "accessories" | "home";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  longDescription: string;
  category: Category;
  rating: number;
  reviewCount: number;
  badge?: "new" | "bestseller" | "limited";
  details: string[];
}

export interface ProductCardProps {
  product: Product;
}

export interface ProductListProps {
  products: Product[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartItemsQuantity: () => number;
  getCartSubtotal: () => number;
  getCartTotal: () => number;
  isHydrated: boolean;
}

export type ToastVariant = "success" | "error" | "info";

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

export interface ToastContextType {
  toasts: Toast[];
  showToast: (message: string, variant?: ToastVariant) => void;
  dismissToast: (id: string) => void;
}
