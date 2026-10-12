import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
  } from "react";
  import type { Product } from "../types/product";
  
  export interface CartItem {
    productId: number;
    name: string;
    price: number;
    size: string;
    image: string;
    qty: number;
  }
  
  interface CartContextType {
    items: CartItem[];
    count: number;
    total: number;
    add: (product: Product, size: string, qty: number) => void;
    remove: (productId: number, size: string) => void;
    updateQty: (productId: number, size: string, qty: number) => void;
    clear: () => void;
  }
  
  const CartContext = createContext<CartContextType | null>(null);
  
  export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>(() => {
      try {
        const saved = localStorage.getItem("warborn-cart");
        return saved ? (JSON.parse(saved) as CartItem[]) : [];
      } catch {
        return [];
      }
    });
  
    useEffect(() => {
      localStorage.setItem("warborn-cart", JSON.stringify(items));
    }, [items]);
  
    const add: CartContextType["add"] = (product, size, qty) => {
      setItems((prev) => {
        const existing = prev.find(
          (i) => i.productId === product.id && i.size === size
        );
        if (existing) {
          return prev.map((i) =>
            i.productId === product.id && i.size === size
              ? { ...i, qty: i.qty + qty }
              : i
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            size,
            image: product.images[0],
            qty,
          },
        ];
      });
    };
  
    const remove: CartContextType["remove"] = (productId, size) => {
      setItems((prev) =>
        prev.filter((i) => !(i.productId === productId && i.size === size))
      );
    };
  
    const updateQty: CartContextType["updateQty"] = (productId, size, qty) => {
      if (qty < 1) return;
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size ? { ...i, qty } : i
        )
      );
    };
  
    const clear = () => setItems([]);
  
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  
    return (
      <CartContext.Provider
        value={{ items, count, total, add, remove, updateQty, clear }}
      >
        {children}
      </CartContext.Provider>
    );
  }
  
  export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
  }