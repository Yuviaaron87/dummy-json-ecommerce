import { createContext, useState, useEffect, useRef } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  // Load initial state from localStorage if available
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("buykart_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("buykart_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("buykart_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [toast, setToast] = useState(null);

  // Ref to track active toast timer and prevent race conditions
  const toastTimerRef = useRef(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("buykart_cart", JSON.stringify(cartItems));
    } catch (e) {
      console.error("Failed to sync cart to localStorage:", e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem("buykart_wishlist", JSON.stringify(wishlist));
    } catch (e) {
      console.error("Failed to sync wishlist to localStorage:", e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem("buykart_orders", JSON.stringify(orders));
    } catch (e) {
      console.error("Failed to sync orders to localStorage:", e);
    }
  }, [orders]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const hideToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const showToastNotification = (message, type = "success") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);

    setToast({ message, type, id: Date.now() });

    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id
      );
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prevItems, { ...product, quantity }];
    });
    showToastNotification(`Added "${product.title}" to cart! 🛍️`, "success");
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => {
      const item = prevItems.find((i) => i.id === id);
      if (item) {
        showToastNotification(`Removed "${item.title}" from cart`, "info");
      }
      return prevItems.filter((item) => item.id !== id);
    });
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const placeOrder = (newOrder) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    showToastNotification("Order placed successfully! 🎉", "success");
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToastNotification(`Removed from wishlist`, "info");
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToastNotification(
          `Added "${product.title}" to wishlist ❤️`,
          "success"
        );
        return [...prev, product];
      }
    });
  };

  const isWishlisted = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  // Calculate totals safely
  const totalCartCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );
  const cartSubtotal = Number(
    cartItems
      .reduce((acc, item) => acc + item.price * item.quantity, 0)
      .toFixed(2)
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        orders,
        placeOrder,
        wishlist,
        toggleWishlist,
        isWishlisted,
        totalCartCount,
        cartSubtotal,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        toast,
        setToast,
        hideToast,
        showToastNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;