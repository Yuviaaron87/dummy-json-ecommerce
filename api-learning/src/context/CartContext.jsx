import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
};
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart }}
    >
      {children}
    </CartContext.Provider>
    
  );
}

export default CartProvider;