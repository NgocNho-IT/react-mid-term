import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('nnit_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('nnit_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, variant, quantity) => {
    setCartItems(prev => {
      const isExist = prev.find(item => item.id === product.id && item.variantId === variant.id);
      if (isExist) {
        return prev.map(item => 
          (item.id === product.id && item.variantId === variant.id) 
          ? { ...item, quantity: item.quantity + parseInt(quantity) } 
          : item
        );
      }
      return [...prev, { 
        id: product.id, 
        variantId: variant.id,
        name: product.name,
        capacity: variant.capacity,
        price: variant.isSale ? variant.salePrice : variant.price,
        image: product.image,
        quantity: parseInt(quantity)
      }];
    });
  };

  const updateQuantity = (id, variantId, amount) => {
    setCartItems(prev => prev.map(item => 
      (item.id === id && item.variantId === variantId) 
      ? { ...item, quantity: Math.max(1, item.quantity + amount) } 
      : item
    ));
  };

  // Tên hàm phải là removeFromCart cho khớp với file Cart.js bên trên
  const removeFromCart = (id, variantId) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.variantId === variantId)));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};