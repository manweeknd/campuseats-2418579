import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useAuth } from "../hooks/useAuth";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();

  // Save per user using a key ending in user.uid, or null for guests
  const cartKey = user?.uid ? `ce-cart-${user.uid}` : null;

  const [cart, setCart] = useLocalStorage(cartKey, []);

  const addToCart = useCallback(
    (item) => {
      if (!user?.uid) return;
      setCart((prevCart) => {
        const existing = prevCart.find((line) => line.item.id === item.id);
        if (existing) {
          return prevCart.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }
        return [...prevCart, { item, qty: 1 }];
      });
    },
    [user?.uid, setCart],
  );

  const changeQty = useCallback(
    (itemId, delta) => {
      if (!user?.uid) return;
      setCart((prevCart) =>
        prevCart
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [user?.uid, setCart],
  );

  const removeFromCart = useCallback(
    (itemId) => {
      if (!user?.uid) return;
      setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId));
    },
    [user?.uid, setCart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    const total = cart.reduce(
      (sum, line) => sum + Number(line.item.price) * line.qty,
      0,
    );
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    };
  }, [cart, addToCart, changeQty, removeFromCart, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
