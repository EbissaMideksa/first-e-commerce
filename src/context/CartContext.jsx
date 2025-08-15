import React, { createContext, useContext, useState, useEffect } from 'react';

// Create context
const CartContext = createContext();

// Helper to get current username
const getUsername = () => localStorage.getItem('currentUser') || 'guest';

// Provider component
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState({});

  // Load cart from localStorage on mount
  useEffect(() => {
    const username = getUsername();
    const savedCart = localStorage.getItem(`cartItems_${username}`);
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    const username = getUsername();
    localStorage.setItem(`cartItems_${username}`, JSON.stringify(cartItems));
  }, [cartItems]);

  // Add to cart (increments if exists)
  const addToCart = (product, quantity = 1) => {
    setCartItems(prevCart => {
      const existingQty = prevCart[product.id]?.quantity || 0;
      return {
        ...prevCart,
        [product.id]: {
          ...prevCart[product.id],
          name: product.name,
          quantity: existingQty + quantity,
        },
      };
    });
  };

  // Update quantity (set new quantity or remove if 0)
  const updateCartItemQuantity = (productId, newQuantity) => {
    setCartItems(prevCart => {
      if (newQuantity <= 0) {
        const { [productId]: _, ...rest } = prevCart; // remove item
        return rest;
      }
      return {
        ...prevCart,
        [productId]: {
          ...prevCart[productId],
          quantity: newQuantity,
        },
      };
    });
  };

  // Remove item
  const removeFromCart = (productId) => {
    setCartItems(prevCart => {
      const { [productId]: _, ...rest } = prevCart;
      return rest;
    });
  };

  // Calculate total quantity
  const totalCartQuantity = Object.values(cartItems).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
        totalCartQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to use the cart context easily
export const useCart = () => useContext(CartContext);
