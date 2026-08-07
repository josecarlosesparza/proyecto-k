import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { CartItem } from "@/types/cart";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;

  addItem: (item: CartItem) => void;
  removeItem: (variantId: number) => void;
  updateQuantity: (
    variantId: number,
    quantity: number,
  ) => void;
  clearCart: () => void;
}

interface CartProviderProps {
  children: ReactNode;
}

const CART_STORAGE_KEY = "luxury_store_cart";

const CartContext =
  createContext<CartContextValue | null>(null);

const getStoredCart = (): CartItem[] => {
  try {
    const storedCart = localStorage.getItem(
      CART_STORAGE_KEY,
    );

    if (!storedCart) {
      return [];
    }

    const parsedCart = JSON.parse(storedCart);

    return Array.isArray(parsedCart)
      ? parsedCart
      : [];
  } catch (error) {
    console.error(
      "No fue posible leer el carrito:",
      error,
    );

    return [];
  }
};

export const CartProvider = ({
  children,
}: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>(
    getStoredCart,
  );

  useEffect(() => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(items),
    );
  }, [items]);

  const addItem = (item: CartItem) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (currentItem) =>
          currentItem.variant_id === item.variant_id,
      );

      if (!existingItem) {
        return [
          ...currentItems,
          {
            ...item,
            quantity: Math.min(
              Math.max(item.quantity, 1),
              item.stock,
            ),
          },
        ];
      }

      return currentItems.map((currentItem) => {
        if (
          currentItem.variant_id !== item.variant_id
        ) {
          return currentItem;
        }

        return {
          ...currentItem,
          quantity: Math.min(
            currentItem.quantity + item.quantity,
            currentItem.stock,
          ),
        };
      });
    });
  };

  const removeItem = (variantId: number) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.variant_id !== variantId,
      ),
    );
  };

  const updateQuantity = (
    variantId: number,
    quantity: number,
  ) => {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.variant_id !== variantId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.min(
            Math.max(quantity, 1),
            item.stock,
          ),
        };
      }),
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.quantity,
        0,
      ),
    [items],
  );

  const totalPrice = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.price * item.quantity,
        0,
      ),
    [items],
  );

  const value: CartContextValue = {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart debe utilizarse dentro de CartProvider.",
    );
  }

  return context;
};