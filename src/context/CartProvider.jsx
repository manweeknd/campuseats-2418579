import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useAuth } from "../hooks/useAuth";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();

  // Rule: Save per user using a key ending in user.uid, or null for guests
  const cartKey = user?.uid ? `ce-cart-${user.uid}` : null;
  const ordersKey = user?.uid ? `ce-orders-${user.uid}` : null;

  const [cart, setCart] = useLocalStorage(cartKey, []);
  const [orders, setOrders] = useLocalStorage(ordersKey, []);

  // Compute total quantity and total price
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);

  function addToCart(item) {
    if (!user?.uid) return; // Guests cannot add to cart / save items
    setCart((prevCart) => {
      const existing = prevCart.find((line) => line.item.id === item.id);
      if (existing) {
        return prevCart.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [...prevCart, { item, qty: 1 }];
    });
  }

  function changeQty(itemId, delta) {
    if (!user?.uid) return;
    setCart((prevCart) =>
      prevCart
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
        )
        .filter((line) => line.qty > 0),
    );
  }

  function removeFromCart(itemId) {
    if (!user?.uid) return;
    setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId));
  }

  function placeOrder(details) {
    if (!user?.uid) return;
    const newOrder = {
      ...details,
      items: cart,
      total,
      date: new Date().toISOString(),
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
